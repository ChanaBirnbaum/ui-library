import React, { useId, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Alert from '@mui/material/Alert'
import Snackbar from '@mui/material/Snackbar'
import { useTheme } from '@mui/material/styles'
import { CameraDialog } from './CameraDialog'
import { ScanDialog } from './ScanDialog'
import { ScreenCropOverlay } from './ScreenCropOverlay'

import { CameraIcon, CloudUploadIcon, ScanIcon, ScreenshotIcon } from './icons'
import type { IpsDropZoneProps } from './IpsFileUpload.types'

export const DROP_ZONE_TITLE = 'לחץ כאן כדי להעלות קבצים'

const TYPE_NAMES: Record<string, string> = {
  'application/pdf': 'PDF',
  '.pdf': 'PDF',
  'image/jpeg': 'JPEG',
  '.jpg': 'JPEG',
  '.jpeg': 'JPEG',
  'image/png': 'PNG',
  '.png': 'PNG',
  'image/*': 'תמונות',
}

/** "PDF, JPEG או PNG, עד 10MB" from accept and the size limit (Figma: "PDF, JPEG or PNG Less than 5MB"). */
export function buildDropZoneHint(accept: string[] | undefined, maxFileSizeMB: number): string {
  const names = Array.from(new Set((accept ?? []).map((a) => TYPE_NAMES[a.toLowerCase()] ?? a.replace(/^\./, '').replace(/^.*\//, '').toUpperCase())))
  const size = `עד ${maxFileSizeMB}MB`
  if (names.length === 0) return `קבצים ${size}`
  const types = names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} או ${names[names.length - 1]}`
  return `${types}, ${size}`
}

export function IpsDropZone({
  onFilesAdded,
  camera     = false,
  screenshot = true,
  scan       = false,
  accept,
  multiple   = true,
  disabled   = false,
  containerId,
  separatorLabel,
  hint,
  maxFileSizeMB = 10,
}: IpsDropZoneProps & { containerId?: string; screenshot?: boolean }) {
  const theme        = useTheme()
  const t            = theme.custom?.tokens
  const hintId       = useId()
  const resolvedHint = hint === undefined ? buildDropZoneHint(accept, maxFileSizeMB) : hint
  const hasExtraButtons = camera || screenshot || scan
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraRef    = useRef<HTMLInputElement>(null)
  const scanFallbackRef = useRef<HTMLInputElement>(null)

  const [isDragOver, setIsDragOver]         = useState(false)
  const [snackbar,   setSnackbar]           = useState<string | null>(null)
  const [screenshotError, setScreenshotError] = useState<string | null>(null)
  const [cameraOpen, setCameraOpen]         = useState(false)
  const [scanOpen,   setScanOpen]           = useState(false)
  const [screenshotOpen, setScreenshotOpen]     = useState(false)

  const acceptStr = accept?.join(',')

  // ─── Drag events ────────────────────────────────────────────────────────────

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    if (!disabled) setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    if (disabled) return
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) onFilesAdded(files)
  }

  // ─── File input ──────────────────────────────────────────────────────────────

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    if (files.length > 0) onFilesAdded(files)
    e.target.value = ''
  }

  // ─── Screenshot → crop overlay ──────────────────────────────────────────────

  const handleScreenshot = () => setScreenshotOpen(true)

  const openFilePicker = () => fileInputRef.current?.click()

  // ─── Scan ────────────────────────────────────────────────────────────────────

  const handleScan = () => {
    const DWT = (window as any).Dynamsoft
    if (typeof DWT !== 'undefined') {
      try {
        const dwt = DWT.DWObject ?? DWT.WebTwainEnv?.GetWebTwain(containerId)
        if (dwt) {
          dwt.AcquireImage(
            {},
            () => {
              // Convert scanned image to File
              dwt.ConvertToBlob(
                [0],
                (blob: Blob) => {
                  const file = new File([blob], `scan-${Date.now()}.png`, { type: 'image/png' })
                  onFilesAdded([file])
                  dwt.RemoveAllImages()
                },
                () => setSnackbar('שגיאה בהמרת הסריקה')
              )
            },
            () => { /* scan cancelled — no action */ }
          )
        }
      } catch {
        setSnackbar('שגיאה בטעינת הסורק')
      }
    } else {
      // Fallback: camera capture
      setSnackbar('סורק לא זוהה — מצלמה תשמש כחלופה')
      setTimeout(() => scanFallbackRef.current?.click(), 300)
    }
  }

  // ─── Render ──────────────────────────────────────────────────────────────────

  return (
    <>
      {/* Hidden file inputs */}
      <input
        ref={fileInputRef}
        type="file"
        multiple={multiple}
        accept={acceptStr}
        style={{ display: 'none' }}
        onChange={handleFileInput}
      />
      {camera && (
        <input
          ref={cameraRef}
          type="file"
          accept="image/*"
          capture="environment"
          style={{ display: 'none' }}
          onChange={handleFileInput}
        />
      )}
      <input
        ref={scanFallbackRef}
        type="file"
        accept="image/*"
        capture="environment"
        style={{ display: 'none' }}
        onChange={handleFileInput}
      />

      {/*
        Drop zone - Figma Design System › "Files Upload-Upload Area" (node 0:12662): 1px dashed gray-1 border,
        8px corners, 32px / 8px padding, 16px gaps; an 80px cloud, a 16px title and a 14px gray hint, centred.
        Hover (and dragging files over it): a 1.5px border and a bold title. A click anywhere opens the file
        picker; the camera / screenshot / scan buttons under the text keep their own actions.
      */}
      <Box
        className={`ips-drop-zone${isDragOver ? ' ips-drop-zone--drag-over' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={(e) => {
          if (disabled) return
          if ((e.target as HTMLElement).closest('.ips-drop-zone-buttons, .MuiAlert-root')) return
          openFilePicker()
        }}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
          width: '100%',
          minWidth: 0,
          boxSizing: 'border-box',
          px: 1,
          py: 4,
          border: `1px dashed ${t?.palette.neutral['gray-1'] ?? theme.palette.text.secondary}`,
          borderRadius: t?.radius.base ?? '8px',
          bgcolor: 'background.paper',
          textAlign: 'center',
          color: 'text.primary',
          cursor: disabled ? 'default' : 'pointer',
          opacity: disabled ? 0.5 : 1,
          pointerEvents: disabled ? 'none' : 'auto',
          // Figma hover: 1.5px border (padding 0.5px less, so the content does not move) and a bold title
          '&:hover, &.ips-drop-zone--drag-over': {
            borderWidth: '1.5px',
            padding: 'calc(32px - 0.5px) calc(8px - 0.5px)',
            '& .ips-drop-zone-hint': { fontWeight: 700 },
          },
          '& .ips-drop-zone-trigger:focus-visible': {
            outline: `2px solid ${t?.palette.primary.light ?? theme.palette.primary.main}`,
            outlineOffset: 4,
            borderRadius: '4px',
          },
        }}
      >
        <CloudUploadIcon />

        <Box
          className="ips-drop-zone-trigger"
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-disabled={disabled || undefined}
          aria-labelledby={`${hintId}-title`}
          aria-describedby={resolvedHint ? hintId : undefined}
          onKeyDown={(e) => {
            if (disabled) return
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              openFilePicker()
            }
          }}
          sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, maxWidth: '100%', overflowWrap: 'anywhere' }}
        >
          <Typography
            component="span"
            id={`${hintId}-title`}
            className="ips-drop-zone-hint"
            sx={{ fontSize: t?.['font-size'].md ?? '1rem', lineHeight: 1.25, color: 'text.primary' }}
          >
            {DROP_ZONE_TITLE}
          </Typography>
          {resolvedHint && (
            <Typography
              component="span"
              id={hintId}
              className="ips-drop-zone-subhint"
              sx={{ fontSize: t?.['font-size'].base ?? '0.875rem', lineHeight: 1.25, color: t?.palette.neutral['gray-1'] ?? 'text.secondary' }}
            >
              {resolvedHint}
            </Typography>
          )}
        </Box>

        {separatorLabel && (
          <Typography className="ips-drop-zone-separator" variant="body2" color="text.secondary">
            {separatorLabel}
          </Typography>
        )}

        {screenshotError && (
          <Alert severity="error" sx={{ textAlign: 'right' }} onClose={() => setScreenshotError(null)}>
            {screenshotError}
          </Alert>
        )}

        {hasExtraButtons && (
          // Link buttons (Figma "Button" › Link: label and 24px icon, 6px apart, no frame), 24px apart,
          // wrapping on narrow widths. In the text colour, like the rest of the upload area.
          <Box
            className="ips-drop-zone-buttons"
            sx={{
              display: 'flex',
              columnGap: 3,
              rowGap: 1,
              flexWrap: 'wrap',
              justifyContent: 'center',
              '& .MuiButton-root': { color: 'text.primary' },
              '& .MuiButton-root:hover': { color: t?.palette.primary.light ?? theme.palette.primary.main },
            }}
          >
            {/* Camera - opens CameraDialog with live preview */}
            {camera && (
              <Button variant="text" startIcon={<CameraIcon />} onClick={() => setCameraOpen(true)}>
                מצלמה
              </Button>
            )}

            {/* Screenshot */}
            {screenshot && (
              <Button variant="text" startIcon={<ScreenshotIcon />} onClick={handleScreenshot}>
                צילום מסך
              </Button>
            )}

            {/* Scan - opens ScanDialog (Dynamsoft Web TWAIN) */}
            {scan && (
              <Button variant="text" startIcon={<ScanIcon />} onClick={() => setScanOpen(true)}>
                סריקה
              </Button>
            )}
          </Box>
        )}
      </Box>

      {/* Snackbar for scan fallback message */}
      <Snackbar
        open={Boolean(snackbar)}
        autoHideDuration={4000}
        onClose={() => setSnackbar(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        message={snackbar}
      />

      {/* Camera dialog — getUserMedia live preview */}
      <CameraDialog
        open={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onCapture={file => { onFilesAdded([file]); setCameraOpen(false) }}
      />

      {/* Scan dialog — Dynamsoft Web TWAIN */}
      {scan && (
        <ScanDialog
          open={scanOpen}
          onClose={() => setScanOpen(false)}
          onScan={file => { onFilesAdded([file]); setScanOpen(false) }}
          containerId={containerId}
        />
      )}

      {/* Screen crop overlay — html2canvas based, current page only */}
      {screenshotOpen && (
        <ScreenCropOverlay
          onCrop={file => { onFilesAdded([file]); setScreenshotOpen(false) }}
          onCancel={() => setScreenshotOpen(false)}
        />
      )}
    </>
  )
}

IpsDropZone.displayName = 'IpsDropZone'
