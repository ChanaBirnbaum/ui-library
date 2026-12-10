import type { Components, Theme } from '@mui/material/styles'
import type { IpsTokens } from '../tokens'
import { ipsScrollbarSx } from '../../utils/scrollbarSx'

/**
 * Figma Design System › "Input" component (all six states), light mode, mapped onto existing tokens.
 * field.color.* in @ips/design-tokens 1.0.0 points some states at other colours; once it matches the
 * design, delete this and read field.color alone. The design has no dark variant, so dark mode keeps
 * the field tokens.
 */
function figmaInputLight(t: IpsTokens) {
  const gray = t.palette.neutral
  return {
    color: {
      border: gray['gray-1'],
      'border-hover': t.theme.text.primary,
      'bg-disabled': gray['gray-3'],
    },
    label: gray['gray-1'],
    placeholder: gray['gray-1'],
    icon: t.field.color.text,
    'icon-disabled': gray['gray-1'],
  }
}

/** Figma "Focused": a 2px blue outline and no outer ring. */
const FOCUS_BORDER_WIDTH = '2px'

/** Figma page "Field" (text-field base) and "Dropdown" (the open list). */
export function fieldOverrides(t: IpsTokens, mode: 'light' | 'dark' = 'light'): Components<Theme> {
  const f = t.field
  const figma = mode === 'light' ? figmaInputLight(t) : undefined
  const c = { ...f.color, ...figma?.color }
  const labelColor = figma?.label ?? t.theme.text.secondary
  const padding = `${f['padding-y']} ${f['padding-x']}`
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
          '&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline': {
            borderColor: c['border-focus'],
            borderWidth: FOCUS_BORDER_WIDTH,
          },
          '&.Mui-error .MuiOutlinedInput-notchedOutline': { borderColor: c['border-error'] },
          '&.Mui-disabled': { backgroundColor: c['bg-disabled'] },
          '&.Mui-disabled .MuiOutlinedInput-notchedOutline': { borderColor: c['border-disabled'] },
          '&.Mui-disabled .MuiOutlinedInput-input': { color: c['text-disabled'], WebkitTextFillColor: c['text-disabled'] },
          ...(figma && {
            '& .MuiOutlinedInput-input::placeholder': { color: figma.placeholder, opacity: 1 },
            // Plain glyphs in adornments (the search icon); IconButtons keep their own colour.
            '& .MuiInputAdornment-root': { color: figma.icon },
            '&.Mui-disabled .MuiInputAdornment-root': { color: figma['icon-disabled'] },
          }),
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
          // Figma: helper text lines up with the field edge; the error row sits right under the field.
          '& .MuiFormHelperText-root': { marginInline: 0 },
          '& .MuiFormHelperText-root.Mui-error': { marginTop: 0 },
          // Figma Design System › TextArea: the answer text is Body/B14 (14px, 1.25 line), the counter gray.
          '&.ips-textarea .MuiOutlinedInput-root': { fontSize: t['font-size'].base, lineHeight: 1.25 },
          '& .ips-textarea-counter': { color: labelColor },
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
        listbox: ({ theme }) => ipsScrollbarSx(theme),
      },
    },

    MuiFormLabel: {
      styleOverrides: {
        asterisk: { color: t.theme.error.main },
        root: {
          color: t.theme.text.secondary,
          '&.Mui-error': { color: t.theme.error.main },
          // The label above IpsTextField / IpsTextArea / IpsDatePicker / IpsChipSelect (FIELD_LABEL_CLASS).
          '&.ips-field-label': { color: labelColor },
          '&.ips-field-label .MuiFormLabel-asterisk': { color: c['border-error'] },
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
        paper: ({ theme }) => ({
          backgroundColor: menu.bg,
          boxShadow: menu.shadow,
          borderRadius: menu.radius,
          ...ipsScrollbarSx(theme),
        }),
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
