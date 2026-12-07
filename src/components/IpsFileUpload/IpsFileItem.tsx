import React, { useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import CircularProgress from '@mui/material/CircularProgress'
import { useTheme } from '@mui/material/styles'
import ImageIcon from '@mui/icons-material/Image'
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf'
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile'
import CloseIcon from '@mui/icons-material/Close'
import { AlertCircleIcon } from '../internal/AlertCircleIcon'
import { CheckCircleIcon, EyeIcon, TrashIcon } from './icons'

import type { IpsFileItemProps } from './IpsFileUpload.types'

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function getFileIcon(file: File) {
  if (file.type.startsWith('image/'))      return <ImageIcon fontSize="small" color="primary" />
  if (file.type === 'application/pdf')     return <PictureAsPdfIcon fontSize="small" color="error" />
  return <InsertDriveFileIcon fontSize="small" color="action" />
}

type PreviewType = 'image' | 'pdf' | 'none'

function getPreviewType(file: File): PreviewType {
  if (file.type.startsWith('image/'))  return 'image'
  if (file.type === 'application/pdf') return 'pdf'
  return 'none'
}

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Figma Design System › "Files Upload-Added File" (node 0:12643): a 40px row, 1px gray-1 border, 4px corners,
 * 8px / 16px padding, 8px gaps, 16px text. Status icon at the start (spinner / green check / red alert),
 * preview and delete at the end (24px, 4px apart). Failed: red text and border on a light red background.
 * Kept from before (not in Figma): the file-type icon, the size and the error message under the name.
 */
export function IpsFileItem({ file, status, hasError = false, errorMessage, onDelete }: IpsFileItemProps) {
  const theme = useTheme()
  const t = theme.custom?.tokens
  const resolvedStatus = status ?? (hasError ? 'error' : 'ready')
  const isError = resolvedStatus === 'error'
  const errorColor = t?.field.color['border-error'] ?? theme.palette.error.main
  const errorBg = t?.palette.feedback['red-subtle'] ?? theme.palette.error.light
  const successColor = t?.palette.feedback['green-base'] ?? theme.palette.success.main
  const borderColor = t?.palette.neutral['gray-1'] ?? theme.palette.divider
  const statusLabel = resolvedStatus === 'uploading' ? 'מעלה' : isError ? 'שגיאה' : 'מוכן להעלאה'
  const [previewUrl,  setPreviewUrl]  = useState<string | null>(null)
  const [previewType, setPreviewType] = useState<PreviewType>('none')

  // ─── Preview ──────────────────────────────────────────────────────────────

  const handlePreview = () => {
    const type = getPreviewType(file)
    const url  = URL.createObjectURL(file)

    if (type === 'none') {
      // Open in new tab for unsupported types
      window.open(url, '_blank')
      // Revoke after short delay (browser needs time to open)
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      return
    }

    setPreviewUrl(url)
    setPreviewType(type)
  }

  const handleClosePreview = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(null)
    setPreviewType('none')
  }

  // ─── Render ───────────────────────────────────────────────────────────────

  return (
    <>
      <Box
        className={`ips-file-item ips-file-item--${resolvedStatus}`}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          minHeight: 40,
          boxSizing: 'border-box',
          px: 2,
          py: 1,
          borderRadius: t?.radius.sm ?? '4px',
          border: `1px solid ${isError ? errorColor : borderColor}`,
          bgcolor: isError ? errorBg : 'background.paper',
          minWidth: 0,
        }}
      >
        {/* Status: spinner while uploading, green check when ready, red alert on error */}
        <Box
          className="ips-file-item-status"
          role="img"
          aria-label={statusLabel}
          sx={{ flexShrink: 0, width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: isError ? errorColor : resolvedStatus === 'ready' ? successColor : 'text.primary' }}
        >
          {resolvedStatus === 'uploading' && <CircularProgress size={20} thickness={3} color="inherit" />}
          {resolvedStatus === 'ready' && <CheckCircleIcon />}
          {isError && <AlertCircleIcon />}
        </Box>

        {/* File type icon */}
        <Box sx={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>
          {getFileIcon(file)}
        </Box>

        {/* Name + error */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            noWrap
            title={file.name}
            sx={{ fontSize: t?.['font-size'].md ?? '1rem', lineHeight: 1.25, color: isError ? errorColor : 'text.primary' }}
          >
            {file.name}
          </Typography>
          {isError && errorMessage && (
            <Typography sx={{ fontSize: t?.['font-size'].base ?? '0.875rem', lineHeight: 1.25, color: errorColor, overflowWrap: 'anywhere' }}>
              {errorMessage}
            </Typography>
          )}
        </Box>

        {/* File size */}
        <Typography
          variant="caption"
          sx={{ flexShrink: 0, whiteSpace: 'nowrap', color: isError ? errorColor : t?.palette.neutral['gray-1'] ?? 'text.secondary' }}
        >
          {formatSize(file.size)}
        </Typography>

        {/* Preview and delete: 24px icons, 4px apart */}
        <Box sx={{ display: 'flex', gap: 0.5, flexShrink: 0, color: isError ? errorColor : 'text.primary' }}>
          <Tooltip title="תצוגה מקדימה" placement="top">
            <IconButton size="small" onClick={handlePreview} aria-label="תצוגה מקדימה" sx={{ p: 0, color: 'inherit' }}>
              <EyeIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="מחק" placement="top">
            <span style={{ display: 'inline-flex' }}>
            <IconButton
              size="small"
              onClick={() => onDelete(file)}
              aria-label="מחק קובץ"
              disabled={resolvedStatus === 'uploading'}
              sx={{ p: 0, color: 'inherit' }}
            >
              <TrashIcon />
            </IconButton>
            </span>
          </Tooltip>
        </Box>
      </Box>

      {/* Preview Dialog */}
      <Dialog
        open={Boolean(previewUrl)}
        onClose={handleClosePreview}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="subtitle1" noWrap sx={{ maxWidth: '80%' }}>
            {file.name}
          </Typography>
          <IconButton size="small" onClick={handleClosePreview} aria-label="סגור">
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers sx={{ p: 0 }}>
          {previewType === 'image' && previewUrl && (
            <Box sx={{ textAlign: 'center', p: 2 }}>
              <img
                src={previewUrl}
                alt={file.name}
                style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain' }}
              />
            </Box>
          )}
          {previewType === 'pdf' && previewUrl && (
            <iframe
              src={previewUrl}
              title={file.name}
              width="100%"
              height="500px"
              style={{ border: 'none', display: 'block' }}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

IpsFileItem.displayName = 'IpsFileItem'
