import type { Components, Theme } from '@mui/material/styles'
import { px, type IpsTokens } from '../tokens'

/** Figma page "Field" (text-field base) and "Dropdown" (the open list). */
export function fieldOverrides(t: IpsTokens): Components<Theme> {
  const f = t.field
  const c = f.color
  const padding = `${f['padding-y']} ${f['padding-x']}`
  // Inner focus ring drawn under the 1px outline: border + ring wide.
  const focusRing = `inset 0 0 0 ${px(f['border-width']) + px(f['focus-ring-width'])}px ${c['focus-ring']}`
  const menu = t.menu

  return {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: c.bg,
          color: c.text,
          borderRadius: f.radius,
          fontSize: f['font-size'],
          lineHeight: f['line-height'],
          '&:hover:not(.Mui-disabled):not(.Mui-error):not(.Mui-focused) .MuiOutlinedInput-notchedOutline': {
            borderColor: c['border-hover'],
          },
          '&.Mui-focused:not(.Mui-error)': { boxShadow: focusRing },
          '&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline': {
            borderColor: c['border-focus'],
            borderWidth: f['border-width'],
          },
          '&.Mui-error .MuiOutlinedInput-notchedOutline': { borderColor: c['border-error'] },
          '&.Mui-disabled': { backgroundColor: c['bg-disabled'] },
          '&.Mui-disabled .MuiOutlinedInput-notchedOutline': { borderColor: c['border-disabled'] },
          '&.Mui-disabled .MuiOutlinedInput-input': { color: c['text-disabled'], WebkitTextFillColor: c['text-disabled'] },
        },
        input: {
          padding,
          // MUI fixes the input at 1.4375em; Figma's line is font-size × line-height (16 × 1.5 = 24px → 48px field)
          height: `${f['line-height']}em`,
        },
        adornedStart: { paddingInlineStart: f['padding-x'] },
        adornedEnd: { paddingInlineEnd: f['padding-x'] },
        inputAdornedStart: { paddingInlineStart: 0 },
        inputAdornedEnd: { paddingInlineEnd: 0 },
        multiline: { padding },
        inputMultiline: { padding: 0, height: 'auto' },
        notchedOutline: {
          borderColor: c.border,
          borderWidth: f['border-width'],
        },
      },
    },

    MuiTextField: {
      styleOverrides: {
        // The design width is preferred, not a floor: cap it to the container, and let an explicit
        // fullWidth win (Emotion folds FormControl's fullWidth and these overrides into one class).
        root: {
          width: f.width,
          maxWidth: '100%',
          '&.MuiFormControl-fullWidth': { width: '100%' },
        },
      },
    },

    // Autocomplete adds its own paddings on top of the input's: reset them so it is as tall as a text field.
    MuiAutocomplete: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            padding: 0,
            '& .MuiAutocomplete-input': { padding },
          },
        },
        paper: { borderRadius: menu.radius, boxShadow: menu.shadow, backgroundColor: menu.bg },
        option: { minHeight: menu['item-min-height'] },
      },
    },

    MuiFormLabel: {
      styleOverrides: {
        asterisk: { color: t.theme.error.main },
        root: {
          color: t.theme.text.secondary,
          '&.Mui-error': { color: t.theme.error.main },
        },
      },
    },

    MuiFormHelperText: {
      styleOverrides: {
        root: {
          color: f.helper.color,
          fontSize: f.helper['font-size'],
          lineHeight: f.helper['line-height'],
          '&.Mui-error': { color: c['border-error'] },
        },
      },
    },

    MuiMenu: {
      styleOverrides: {
        paper: { backgroundColor: menu.bg, boxShadow: menu.shadow, borderRadius: menu.radius },
      },
    },

    MuiMenuItem: {
      styleOverrides: {
        root: {
          minHeight: menu['item-min-height'],
          '&:hover': { backgroundColor: t.theme.action.hover },
          '&.Mui-selected': {
            backgroundColor: t.theme.action.selected,
            '&:hover': { backgroundColor: t.theme.action.selected },
          },
        },
      },
    },
  }
}
