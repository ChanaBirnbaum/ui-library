import { useState, useCallback } from 'react'
import type { IpsFileUploadProps, FileWithMeta, FileStatus, UploadResult } from './IpsFileUpload.types'

export const UPLOAD_FAILED_MESSAGE = 'ההעלאה נכשלה'
import { buildUploadUrl } from '../../utils/uploadUtils'

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useFileUpload(props: IpsFileUploadProps) {
  const {
    sviva,
    system,
    uploadParams = {},
    uploadMethod,
    maxFileSizeMB = 10,
    onBeforeSave,
    onSaveSuccess,
    onSaveError,
  } = props

  const [files, setFiles]     = useState<FileWithMeta[]>([])
  const [loading, setLoading] = useState(false)

  // ─── addFiles ───────────────────────────────────────────────────────────────
  // Validates size immediately on add. Accumulates — does not replace existing.

  const addFiles = useCallback((newFiles: File[]) => {
    const maxBytes = maxFileSizeMB * 1024 * 1024

    const withMeta: FileWithMeta[] = newFiles.map((file) => {
      if (file.size > maxBytes) {
        return {
          file,
          status: 'error' as const,
          hasError: true,
          errorMessage: `הקובץ חורג מהגודל המותר (${maxFileSizeMB} MB)`,
        }
      }
      return { file, status: 'ready' as const, hasError: false }
    })

    setFiles((prev) => [...prev, ...withMeta])
  }, [maxFileSizeMB])

  // ─── removeFile ─────────────────────────────────────────────────────────────

  const removeFile = useCallback((target: File) => {
    setFiles((prev) => prev.filter(({ file }) => file !== target))
  }, [])

  // ─── clearAll ───────────────────────────────────────────────────────────────

  const clearAll = useCallback(() => {
    setFiles([])
  }, [])

  const setStatus = useCallback((target: File, status: FileStatus, errorMessage?: string) => {
    setFiles((prev) => prev.map((item) => (item.file === target
      // hasError stays the size check only: an upload failure turns the row red but still allows another try
      ? { ...item, status, errorMessage: status === 'error' ? errorMessage : item.hasError ? item.errorMessage : undefined }
      : item)))
  }, [])

  // ─── saveFiles ──────────────────────────────────────────────────────────────

  const saveFiles = useCallback(async () => {
    // 1. Pre-save validation
    if (onBeforeSave) {
      const isValid = await onBeforeSave()
      if (!isValid) return
    }

    setLoading(true)
    const results: UploadResult[] = []

    let current: File | null = null
    try {
      for (const { file } of files) {
        // Each file shows a spinner while it is sent, then its check again; the list clears when all are saved
        current = file
        setStatus(file, 'uploading')
        // 2. Build FormData
        const formData = new FormData()
        formData.append('file', file)
        Object.entries(uploadParams).forEach(([k, v]) => formData.append(k, v))

        // 3. POST to SharePoint endpoint
        const response = await fetch(buildUploadUrl(sviva, system, uploadMethod), {
          method: 'POST',
          body: formData,
        })

        if (!response.ok) {
          throw new Error(`Upload failed for ${file.name}: ${response.statusText}`)
        }

        const data = await response.json() as { path: string }
        results.push({ name: file.name, path: data.path })
        setStatus(file, 'ready')
      }
      current = null

      // 4. Success
      onSaveSuccess?.(results)
      clearAll()
    } catch (error) {
      // The file that failed turns red; the rest stay in the list, as before, for another try
      if (current) setStatus(current, 'error', UPLOAD_FAILED_MESSAGE)
      onSaveError?.(error)
    } finally {
      setLoading(false)
    }
  }, [files, uploadParams, sviva, system, uploadMethod, onBeforeSave, onSaveSuccess, onSaveError, clearAll, setStatus])

  // ─── Derived state ───────────────────────────────────────────────────────────

  const canSave = files.length > 0 && !files.some((f) => f.hasError) && !loading

  return {
    files,
    addFiles,
    removeFile,
    clearAll,
    saveFiles,
    loading,
    canSave,
  }
}
