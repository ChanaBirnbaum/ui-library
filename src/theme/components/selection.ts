import React from 'react'
import type { Components, Theme } from '@mui/material/styles'
import { px, type IpsTokens } from '../tokens'
import { IpsCheckboxIcon, IpsCheckboxCheckedIcon, IpsCheckboxIndeterminateIcon, IpsRadioIcon, IpsRadioCheckedIcon } from './icons'

/** Figma pages "Checkbox", "Radio Button" and "Toggle". */
export function selectionOverrides(t: IpsTokens): Components<Theme> {
  const cb = t.checkbox
  const rd = t.radio
  const sw = t.switch
  const travel = px(sw.width) - px(sw.thumb) - 2 * px(sw.padding)

  return {
    MuiCheckbox: {
      defaultProps: {
        icon: React.createElement(IpsCheckboxIcon),
        checkedIcon: React.createElement(IpsCheckboxCheckedIcon),
        indeterminateIcon: React.createElement(IpsCheckboxIndeterminateIcon),
      },
      styleOverrides: {
        root: {
          color: cb.color.border,
          '--ips-ui-checkbox-check': cb.color.check,
          '& .MuiSvgIcon-root': { fontSize: cb.size },
          '&:hover': { backgroundColor: t.theme.action.hover },
          '&.Mui-checked, &.MuiCheckbox-indeterminate': { color: cb.color['checked-bg'] },
          '&.Mui-disabled': { color: cb.color.disabled },
        },
      },
    },

    MuiRadio: {
      defaultProps: {
        icon: React.createElement(IpsRadioIcon),
        checkedIcon: React.createElement(IpsRadioCheckedIcon),
      },
      styleOverrides: {
        root: {
          color: rd.color.ring,
          '& .MuiSvgIcon-root': { fontSize: rd.size },
          '&:hover': { backgroundColor: t.theme.action.hover },
          '&.Mui-checked': { color: rd.color.dot },
          '&.Mui-disabled': { color: rd.color.disabled },
        },
      },
    },

    MuiSwitch: {
      styleOverrides: {
        root: {
          width: sw.width,
          height: sw.height,
          padding: 0,
          // MUI's switch carries 12px padding that doubled as the label gap; keep a gap without it
          marginInline: t.spacing['2'],
          '& .MuiSwitch-switchBase': {
            padding: sw.padding,
            margin: 0,
            transitionDuration: '200ms',
            '&.Mui-checked': {
              transform: `translateX(${travel}px)`,
              color: sw.color.thumb,
              '& + .MuiSwitch-track': { opacity: 1, backgroundColor: sw.color['track-checked'] },
            },
            '&.Mui-disabled': { opacity: sw['disabled-opacity'] },
            '&.Mui-disabled + .MuiSwitch-track': { opacity: sw['disabled-opacity'] },
          },
          '& .MuiSwitch-thumb': {
            width: sw.thumb,
            height: sw.thumb,
            backgroundColor: sw.color.thumb,
            boxShadow: 'none',
          },
          '& .MuiSwitch-track': {
            borderRadius: sw.radius,
            backgroundColor: sw.color.track,
            opacity: 1,
          },
        },
      },
    },

    // Figma Design System › Toggle with a label: 6px from the switch, gray while off, dark when on.
    MuiFormControlLabel: {
      styleOverrides: {
        root: {
          '&.ips-switch': {
            marginInline: 0,
            gap: '6px',
            '& .MuiSwitch-root': { marginInline: 0 },
            '& .MuiFormControlLabel-label:not(.Mui-disabled)': { color: t.palette.neutral['gray-1'] },
            '&:has(.Mui-checked) .MuiFormControlLabel-label:not(.Mui-disabled)': { color: t.theme.text.primary },
          },
        },
      },
    },
  }
}
