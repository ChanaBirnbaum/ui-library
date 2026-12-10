import React, { useRef, useState, useEffect } from 'react'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import { CheckIcon, CloseIcon } from './icons'

const TOOLBAR_HEIGHT_PX = 40
const TOOLBAR_GAP_PX = 8

interface Point { x: number; y: number }
interface Rect  { x: number; y: number; w: number; h: number }

interface ScreenCropOverlayProps {
  onCrop: (file: File) => void
  onCancel: () => void
}

/**
 * Full-screen snipping overlay — like Win+Shift+S.
 * Uses html2canvas to capture the current page only (no getDisplayMedia / no multi-screen picker).
 * User drags to select an area → the captured image stays in place, framed, with two small icon buttons
 * beside it: ✓ "שמור" returns it as a PNG File, ✕ "בטל" closes. Dragging again replaces it; Enter saves, Esc cancels.
 */
export function ScreenCropOverlay({ onCrop, onCancel }: ScreenCropOverlayProps) {
  const startRef = useRef<Point | null>(null)
  const [rect, setRect] = useState<Rect | null>(null)
  const [preview, setPreview] = useState<{ file: File; url: string; rect: Rect } | null>(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  // The preview's object URL lives as long as the preview
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview.url) }, [preview])

  const confirm = () => {
    if (preview) onCrop(preview.file)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel()
      // Enter on a focused button presses that button (e.g. ✕), not save
      else if (e.key === 'Enter' && preview && !(e.target as HTMLElement).closest?.('button')) { e.preventDefault(); confirm() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  // Dragging while a capture is shown starts a new one (the old one is dropped)
  const handleMouseDown = (e: React.MouseEvent) => {
    if (preview) setPreview(null)
    startRef.current = { x: e.clientX, y: e.clientY }
    setRect({ x: e.clientX, y: e.clientY, w: 0, h: 0 })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!startRef.current) return
    setRect({
      x: Math.min(e.clientX, startRef.current.x),
      y: Math.min(e.clientY, startRef.current.y),
      w: Math.abs(e.clientX - startRef.current.x),
      h: Math.abs(e.clientY - startRef.current.y),
    })
  }

  const overlayRef = useRef<HTMLDivElement>(null)

  const handleMouseUp = async () => {
    if (!startRef.current || !rect || rect.w < 4 || rect.h < 4) {
      startRef.current = null
      return
    }
    // Capture the rect values before clearing state
    const capturedRect = { ...rect }
    startRef.current = null

    // Hide overlay so it doesn't appear in the screenshot
    if (overlayRef.current) overlayRef.current.style.display = 'none'

    const scale  = window.devicePixelRatio || 1
    // Account for page scroll — clientX/Y are viewport coords, html2canvas captures full page
    const scrollX = window.scrollX
    const scrollY = window.scrollY

    const h2c = await import('html2canvas')
    const canvas = await h2c.default(document.body, {
      useCORS:    true,
      allowTaint: true,
      scale,
      logging:    false,
      // Capture only the viewport area the user can see
      x:      scrollX,
      y:      scrollY,
      width:  window.innerWidth,
      height: window.innerHeight,
    })

    // Restore overlay visibility
    if (overlayRef.current) overlayRef.current.style.display = ''

    const cropCanvas = document.createElement('canvas')
    cropCanvas.width  = capturedRect.w * scale
    cropCanvas.height = capturedRect.h * scale
    cropCanvas.getContext('2d')!.drawImage(
      canvas,
      capturedRect.x * scale,
      capturedRect.y * scale,
      capturedRect.w * scale,
      capturedRect.h * scale,
      0, 0,
      capturedRect.w * scale,
      capturedRect.h * scale,
    )

    cropCanvas.toBlob(blob => {
      if (!blob) return
      const file = new File([blob], `screenshot-${Date.now()}.png`, { type: 'image/png' })
      setPreview({ file, url: URL.createObjectURL(blob), rect: capturedRect })
    }, 'image/png')
  }

  return (
    <div
      ref={overlayRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      style={{
        position: 'fixed', inset: 0, zIndex: 99999,
        cursor: preview ? 'default' : 'crosshair', userSelect: 'none',
        backgroundColor: 'rgba(0,0,0,0.25)',
      }}
    >
      {/* Confirmation: the capture in place, framed, with ✓ save / ✕ cancel beside it */}
      {preview && (() => {
        const r = preview.rect
        const below = r.y + r.h + TOOLBAR_GAP_PX + TOOLBAR_HEIGHT_PX <= window.innerHeight
        return (
          <>
            <Box
              component="img"
              src={preview.url}
              alt="האזור שצולם"
              sx={{
                position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, display: 'block',
                outline: '2px solid #1565C0', boxShadow: '0 4px 16px rgba(0,0,0,0.35)',
              }}
            />
            <Box
              role="toolbar"
              aria-label="צילום המסך"
              onMouseDown={e => e.stopPropagation()}
              onMouseUp={e => e.stopPropagation()}
              sx={{
                position: 'absolute',
                // Under the capture, aligned to its right edge; above it when there is no room below
                top: below ? r.y + r.h + TOOLBAR_GAP_PX : Math.max(TOOLBAR_GAP_PX, r.y - TOOLBAR_GAP_PX - TOOLBAR_HEIGHT_PX),
                right: Math.max(TOOLBAR_GAP_PX, window.innerWidth - (r.x + r.w)),
                height: TOOLBAR_HEIGHT_PX, boxSizing: 'border-box',
                display: 'flex', alignItems: 'center', gap: 0.5, px: 0.5,
                borderRadius: '20px', bgcolor: 'background.paper', boxShadow: 4, cursor: 'default',
              }}
            >
              <Tooltip title="שמור" placement="bottom">
                <IconButton size="small" aria-label="שמור" autoFocus onClick={confirm} sx={{ color: 'primary.main' }}>
                  <CheckIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="בטל" placement="bottom">
                <IconButton size="small" aria-label="בטל" onClick={onCancel} sx={{ color: 'text.primary' }}>
                  <CloseIcon />
                </IconButton>
              </Tooltip>
            </Box>
          </>
        )
      })()}

      {/* Selection rectangle */}
      {!preview && rect && rect.w > 2 && rect.h > 2 && (
        <div style={{
          position:        'absolute',
          left:            rect.x,
          top:             rect.y,
          width:           rect.w,
          height:          rect.h,
          border:          '2px solid #1565C0',
          backgroundColor: 'rgba(255,255,255,0.15)',
          boxSizing:       'border-box',
        }} />
      )}

      {/* Instruction / cancel bar */}
      {!preview && <div style={{
        position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: 12, alignItems: 'center',
        background: 'rgba(0,0,0,0.7)', borderRadius: 8, padding: '10px 20px',
        pointerEvents: 'none',
      }}>
        <span style={{ color: '#fff', fontSize: 14 }}>
          {rect && rect.w > 2 ? 'שחרר כדי לצלם' : 'גרור לבחירת אזור במסך'}
        </span>
        <button
          onMouseDown={e => e.stopPropagation()}
          onClick={onCancel}
          style={{
            background: 'transparent', color: '#fff', border: '1px solid #fff',
            borderRadius: 6, padding: '4px 14px', cursor: 'pointer', fontSize: 14,
            pointerEvents: 'auto',
          }}
        >
          ביטול
        </button>
      </div>}
    </div>
  )
}
