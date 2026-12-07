import React, { useId, useState } from 'react'
import FormLabel from '@mui/material/FormLabel'
import type { SxProps, Theme } from '@mui/material/styles'
import { AlertCircleIcon } from './AlertCircleIcon'
import { FIELD_LABEL_CLASS, FIELD_LABEL_SX } from './fieldLabel'

/**
 * The field shared by IpsDatePicker, IpsDateTimePicker and IpsTimePicker.
 *
 * Figma Design System › "Date Picker Input" (node 0:12341), the same field as "Input":
 * 288px wide (capped to the container, fullWidth fills it), 48px tall, 8px corners, 16px side padding,
 * a 24px icon 8px from the text, 16px text and a gray placeholder (DD/MM/YYYY) while empty.
 * Borders: default gray-1, hover text.primary, focused 2px primary, error field.color.border-error,
 * disabled gray-2 on a gray-3 background. The label sits above the field (FIELD_LABEL_*), and error help
 * text carries the alert icon, as in IpsTextField.
 *
 * MUI X v8 renders its own PickersTextField (MuiPickersOutlinedInput-*), which the theme's
 * MuiOutlinedInput / MuiTextField overrides never reach, so these styles are applied per picker.
 */

export const EMPTY_FIELD_CLASS = 'ips-picker-field--empty'

const iconProps = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  style: { flexShrink: 0 },
}

/** Figma "Date Picker Input" calendar icon (24px outline), coloured by its button. */
export const PickerCalendarIcon = () => (
  <svg {...iconProps}>
    <path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" />
    <path d="M16 3v4" />
    <path d="M8 3v4" />
    <path d="M4 11h16" />
    <path d="M8 15h2v2H8z" />
  </svg>
)

/** Clock icon for the time picker, drawn to match the calendar (no Figma design yet). */
export const PickerClockIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 3" />
  </svg>
)

export const pickerFieldSx: SxProps<Theme> = (theme) => {
  const p = theme.palette
  const t = theme.custom?.tokens
  const gray = t?.palette.neutral
  const field = t?.field
  const border = gray?.['gray-1'] ?? p.grey[400]
  const placeholder = gray?.['gray-1'] ?? p.text.secondary
  const focus = t?.palette.primary.light ?? p.primary.main
  const errorColor = field?.color['border-error'] ?? p.error.main
  const disabledBorder = gray?.['gray-2'] ?? p.grey[300]
  const disabledBg = gray?.['gray-3'] ?? p.grey[100]
  return {
    width: field?.width ?? '288px',
    maxWidth: '100%',
    minWidth: 0,
    '&.MuiFormControl-fullWidth': { width: '100%' },
    '& .MuiPickersOutlinedInput-root': {
      backgroundColor: p.background.paper,
      color: p.text.primary,
      borderRadius: field?.radius ?? '8px',
      paddingInline: field?.['padding-x'] ?? '16px',
      fontSize: field?.['font-size'] ?? '1rem',
      '& .MuiPickersOutlinedInput-notchedOutline': { borderColor: border, borderWidth: 1 },
      '&:hover:not(.Mui-disabled):not(.Mui-error):not(.Mui-focused) .MuiPickersOutlinedInput-notchedOutline': {
        borderColor: p.text.primary,
      },
      '&.Mui-focused:not(.Mui-error) .MuiPickersOutlinedInput-notchedOutline': {
        borderColor: focus,
        borderWidth: '2px',
      },
      '&.Mui-error .MuiPickersOutlinedInput-notchedOutline': { borderColor: errorColor },
      '&.Mui-disabled': { backgroundColor: disabledBg, color: p.text.disabled },
      '&.Mui-disabled .MuiPickersOutlinedInput-notchedOutline': { borderColor: disabledBorder },
      // The picker button: 24px icon, 8px from the text, no extra padding (keeps the field 48px tall)
      '& .MuiInputAdornment-root': { marginInlineStart: field?.gap ?? '8px', height: 'auto', maxHeight: 'none' },
      '& .MuiInputAdornment-root .MuiIconButton-root': { padding: 0, margin: 0, color: p.text.primary },
      '&.Mui-disabled .MuiInputAdornment-root .MuiIconButton-root': { color: placeholder },
    },
    // 12px + a 24px line (16 × 1.5) + 12px = 48px, as IpsTextField
    '& .MuiPickersSectionList-root': {
      padding: `${field?.['padding-y'] ?? '12px'} 0`,
      lineHeight: field?.['line-height'] ?? 1.5,
      minWidth: 0,
      overflow: 'hidden',
    },
    // Figma shows the empty field's placeholder in gray-1 (MUI X would fade the text colour to 42%)
    [`&.${EMPTY_FIELD_CLASS} .MuiPickersSectionList-root`]: { color: placeholder, opacity: 1 },
    [`&.${EMPTY_FIELD_CLASS} .Mui-disabled .MuiPickersSectionList-root`]: { color: p.text.disabled },
    // Help text lines up with the field edge, right under it; in error it carries the alert icon
    '& .MuiFormHelperText-root': { marginInline: 0 },
    '& .MuiFormHelperText-root.Mui-error': { marginTop: 0, color: errorColor },
  }
}

interface UsePickerFieldArgs<V> {
  /** The rest props passed on to the MUI picker (value / defaultValue / required are read here) */
  props: Record<string, any>
  slotProps?: Record<string, any>
  label?: React.ReactNode
  error?: boolean
  helperText?: React.ReactNode
  readOnly?: boolean
  onChange?: (value: V | null) => void
}

/**
 * Wires a MUI X picker to the shared field: the label above it, the Figma styles, the empty-placeholder
 * class, the error help text with its icon and a compact picker button.
 */
export function usePickerField<V>({ props, slotProps, label, error, helperText, readOnly, onChange }: UsePickerFieldArgs<V>) {
  const generatedId = useId()
  const userTextField = slotProps?.textField ?? {}
  const inputId: string = userTextField.id ?? generatedId
  const required = Boolean(userTextField.required ?? props.required)

  // Emptiness colours the placeholder: controlled - from value; otherwise from the last change
  const controlled = props.value !== undefined
  const [uncontrolledEmpty, setUncontrolledEmpty] = useState(props.defaultValue == null)
  const isEmpty = controlled ? props.value == null : uncontrolledEmpty

  const resolvedHelperText =
    error && helperText ? (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
        <AlertCircleIcon />
        {helperText}
      </span>
    ) : (
      helperText
    )

  const mergedSlotProps = {
    ...slotProps,
    textField: {
      ...userTextField,
      id: inputId,
      className: [userTextField.className, isEmpty && EMPTY_FIELD_CLASS].filter(Boolean).join(' ') || undefined,
      sx: [pickerFieldSx, ...(Array.isArray(userTextField.sx) ? userTextField.sx : [userTextField.sx])],
      ...(error !== undefined ? { error } : {}),
      ...(helperText !== undefined ? { helperText: resolvedHelperText } : {}),
      ...(readOnly ? { readOnly: true } : {}),
    },
    // Medium icon button (40px) would make the field taller than IpsTextField
    openPickerButton: {
      size: 'small',
      ...slotProps?.openPickerButton,
    },
  }

  const handleChange = (value: unknown) => {
    if (!controlled) setUncontrolledEmpty(value == null)
    onChange?.(value as V | null)
  }

  // Label above the field, same as IpsTextField
  const labelElement =
    label != null ? (
      <FormLabel htmlFor={inputId} required={required} className={FIELD_LABEL_CLASS} sx={FIELD_LABEL_SX}>
        {label}
      </FormLabel>
    ) : null

  return { slotProps: mergedSlotProps, handleChange, labelElement }
}
