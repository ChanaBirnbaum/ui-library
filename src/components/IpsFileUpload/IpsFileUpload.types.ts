import type React from 'react'
import type { SxProps, Theme } from '@mui/material'

// ─── Upload result returned after successful SharePoint upload ────────────────

export interface UploadResult {
  name: string
  path: string
}

// ─── Main component props ─────────────────────────────────────────────────────

export interface IpsFileUploadProps {
  /** Current environment (dev/staging/prod) — used to build SharePoint URL */
  sviva: string
  /** SharePoint site name — used as upload target */
  system: string
  /** Extra metadata uploaded alongside each file */
  uploadParams?: Record<string, string>
  /** Unique container ID for Dynamsoft DWT (scan feature) */
  containerId?: string
  /** Show "Use Camera" button */
  camera?: boolean
  /** Show "Screenshot" button — captures screen region (like Win+Shift+S) */
  screenshot?: boolean
  /** Show "Scan Document" button (Dynamsoft DWT or camera fallback) */
  scan?: boolean
  /** Async validation before save — return true to proceed, false to block */
  onBeforeSave?: () => Promise<boolean>
  /** Called with uploaded file names + SharePoint paths on success */
  onSaveSuccess?: (result: UploadResult[]) => void
  /** Called when upload fails */
  onSaveError?: (error: unknown) => void
  /** CSS class on outer container */
  className?: string
  /** Override upload method/endpoint */
  uploadMethod?: string
  /** Max file size in MB — default: 10 */
  maxFileSizeMB?: number
  /** Accepted MIME types or extensions e.g. ["image/*", ".pdf"] */
  accept?: string[]
  /** Allow multiple file selection — default: true */
  multiple?: boolean
  /** Disable all upload interactions */
  disabled?: boolean
  /** MUI sx override on outer Box */
  sx?: SxProps<Theme>
  /**
   * A short line between the drop text and the drop zone buttons (e.g. "או" / "or").
   * Not shown by default
   */
  separatorLabel?: string
  /**
   * The gray line under "לחץ כאן כדי להעלות קבצים" (Figma: "PDF, JPEG or PNG Less than 5MB").
   * Default: built from `accept` and `maxFileSizeMB`, e.g. "PDF, JPEG או PNG, עד 10MB". null hides it
   */
  hint?: React.ReactNode
  /**
   * The order of the actions bar under the drop zone (DOM order, so also the keyboard order).
   * 'save-first' (default): save, then clear all. 'clear-first': clear all, then save
   */
  actionsOrder?: FileUploadActionsOrder
}

export type FileUploadActionsOrder = 'save-first' | 'clear-first'

// ─── Single file row ──────────────────────────────────────────────────────────

/**
 * A file's state in the list (Figma "Files Upload-Added File"):
 * ready - added and valid (green check), uploading - being saved (spinner), error - too big or failed to upload (red)
 */
export type FileStatus = 'ready' | 'uploading' | 'error'

export interface IpsFileItemProps {
  file: File
  /** Default: 'error' when hasError, otherwise 'ready' */
  status?: FileStatus
  hasError?: boolean
  errorMessage?: string
  onDelete: (file: File) => void
}

// ─── Drop zone sub-component ──────────────────────────────────────────────────

export interface IpsDropZoneProps {
  onFilesAdded: (files: File[]) => void
  /** The gray line under the title. Default: built from accept and maxFileSizeMB; null hides it */
  hint?: React.ReactNode
  maxFileSizeMB?: number
  /** A short line between the drop text and the buttons. Not shown by default */
  separatorLabel?: string
  camera?: boolean
  screenshot?: boolean
  scan?: boolean
  accept?: string[]
  multiple?: boolean
  disabled?: boolean
  isDragOver?: boolean
}

// ─── Internal file wrapper ────────────────────────────────────────────────────

export interface FileWithMeta {
  file: File
  status: FileStatus
  hasError: boolean
  errorMessage?: string
}
