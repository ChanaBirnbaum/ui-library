import React, { forwardRef } from 'react'
import Box from '@mui/material/Box'
import { TimePicker } from '@mui/x-date-pickers/TimePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment'
import type { Moment } from 'moment'
// Registers the 'he' locale in moment's registry — required by the
// `adapterLocale="he"` below. This is a side-effect-only import with no
// bindings, so do NOT add `"sideEffects": false` to package.json: webpack
// would be free to drop this line and the picker would fall back to English.
// If that flag is ever wanted, register the locale explicitly first.
import 'moment/locale/he'
import { heLocaleText } from '../../utils/pickerLocale'
import type { IpsTimePickerProps } from './IpsTimePicker.types'
import { PickerClockIcon, usePickerField } from '../internal/pickerField'

// The field follows Figma "Date Picker Input" (as IpsDatePicker), with a clock icon; styles in ../internal/pickerField.

export const IpsTimePicker = forwardRef<HTMLDivElement, IpsTimePickerProps>(
  (
    {
       
      mask: _mask, // legacy — no-op in v7+
      sx,
      className,
      error,
      helperText,
      slotProps,
      onChange,
      label,
      readOnly,
      ...props
    },
    ref
  ) => {
    const rootClassName = ['ips-time-picker', className].filter(Boolean).join(' ')

    // PickerValue (Moment | Date | ...) → Moment | null
    const field = usePickerField<Moment>({ props, slotProps: slotProps as any, label, error, helperText, readOnly, onChange })

    return (
      <Box ref={ref} className={rootClassName} sx={sx}>
        {field.labelElement}
        <LocalizationProvider dateAdapter={AdapterMoment} adapterLocale="he" localeText={heLocaleText}>
          <TimePicker
            {...(props as any)}
            readOnly={readOnly}
            onChange={field.handleChange as any}
            slots={{ openPickerIcon: PickerClockIcon, ...(props as any).slots }}
            slotProps={field.slotProps as any}
          />
        </LocalizationProvider>
      </Box>
    )
  }
)

IpsTimePicker.displayName = 'IpsTimePicker'
