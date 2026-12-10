import React, { forwardRef } from 'react'
import Box from '@mui/material/Box'
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
// Hebrew month and weekday names in the calendar
import { he } from 'date-fns/locale'
import { heLocaleText } from '../../utils/pickerLocale'
import type { IpsDateTimePickerProps } from './IpsDateTimePicker.types'
import { PickerCalendarIcon, usePickerField } from '../internal/pickerField'

// The field follows Figma "Date Picker Input" (as IpsDatePicker); its styles live in ../internal/pickerField.

export const IpsDateTimePicker = forwardRef<HTMLDivElement, IpsDateTimePickerProps>(
  (
    {
      format = 'dd/MM/yyyy HH:mm',
      rtl = false,
      error,
      helperText,
      slotProps,
      sx,
      className,
      readOnly,
      onChange,
      label,
      ...props
    },
    ref
  ) => {
    const rootClassName = ['ips-date-time-picker', className].filter(Boolean).join(' ')
    // @date-io/moment augments global PickerValue to Moment; the hook keeps our public API (Date | null) => void
    const field = usePickerField<Date>({ props, slotProps: slotProps as any, label, error, helperText, readOnly, onChange })

    return (
      <Box ref={ref} className={rootClassName} dir={rtl ? 'rtl' : undefined} sx={sx}>
        {field.labelElement}
        <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={he} localeText={heLocaleText}>
          <DateTimePicker
            format={format}
            {...(props as any)}
            readOnly={readOnly}
            onChange={field.handleChange as any}
            slots={{ openPickerIcon: PickerCalendarIcon, ...(props as any).slots }}
            slotProps={field.slotProps as any}
          />
        </LocalizationProvider>
      </Box>
    )
  }
)

IpsDateTimePicker.displayName = 'IpsDateTimePicker'
