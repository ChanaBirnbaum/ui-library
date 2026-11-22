import type { Components, Theme } from '@mui/material/styles'
import type { IpsTokens } from '../tokens'

/** Figma page "Button" (Primary / Secondary / Text × small, medium, large) and "Icon button". */
export function buttonOverrides(t: IpsTokens): Components<Theme> {
  const b = t.button
  const ring = (color: string, width: string) => `inset 0 0 0 ${width} ${color}`
  const size = (s: IpsTokens['button']['medium']) => ({
    minHeight: s.height,
    padding: `${s['padding-y']} ${s['padding-x']}`,
    fontWeight: s['font-weight'],
  })
  // Outlined buttons draw a border inside the same box: take it off the padding so heights match Figma.
  const outlinedSize = (s: IpsTokens['button']['medium']) => ({
    padding: `calc(${s['padding-y']} - ${b['border-width']}) calc(${s['padding-x']} - ${b['border-width']})`,
  })
  const iconOnly = (s: IpsTokens['button']['medium']) => ({ minWidth: s.height, padding: s['icon-only-padding'] })

  return {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: b.radius,
          textTransform: 'none',
          fontSize: b['font-size'],
          lineHeight: b['line-height'],
          gap: b.gap,
          boxShadow: 'none',
          '& .MuiButton-startIcon, & .MuiButton-endIcon': { margin: 0 },
          '& .MuiButton-startIcon > *:nth-of-type(1), & .MuiButton-endIcon > *:nth-of-type(1)': { fontSize: b['icon-size'] },
          // Icon-only buttons (no text child): square, Figma icon-only padding
          '&.ips-button--icon-only.MuiButton-sizeSmall': iconOnly(b.small),
          '&.ips-button--icon-only.MuiButton-sizeMedium': iconOnly(b.medium),
          '&.ips-button--icon-only.MuiButton-sizeLarge': iconOnly(b.large),
        },
        sizeSmall: size(b.small),
        sizeMedium: size(b.medium),
        sizeLarge: size(b.large),

        // ---- Primary (contained) ----
        contained: {
          '&.Mui-disabled': { backgroundColor: b.primary['bg-disabled'], color: b.primary.color },
        },
        containedPrimary: {
          backgroundColor: b.primary.bg,
          color: b.primary.color,
          '&:hover': { backgroundColor: b.primary['bg-hover'], boxShadow: 'none' },
          '&:active': { backgroundColor: b.primary['bg-pressed'] },
          '&.Mui-focusVisible': { boxShadow: ring(b.primary['focus-ring'], b['focus-ring-width']) },
        },
        containedSecondary: {
          backgroundColor: b.primary.bg,
          color: b.primary.color,
          '&:hover': { backgroundColor: b.primary['bg-hover'], boxShadow: 'none' },
          '&:active': { backgroundColor: b.primary['bg-pressed'] },
          '&.Mui-focusVisible': { boxShadow: ring(b.primary['focus-ring'], b['focus-ring-width']) },
        },
        containedError: {
          backgroundColor: b.danger.bg,
          color: b.primary.color,
          '&:hover': { backgroundColor: b.danger['bg-hover'], boxShadow: 'none' },
          '&:active': { backgroundColor: b.danger['bg-pressed'] },
        },

        // ---- Secondary (outlined) ----
        outlined: {
          borderWidth: b['border-width'],
          '&.MuiButton-sizeSmall': outlinedSize(b.small),
          '&.MuiButton-sizeMedium': outlinedSize(b.medium),
          '&.MuiButton-sizeLarge': outlinedSize(b.large),
          '&.Mui-disabled': { borderColor: b.secondary['border-disabled'], color: b.secondary['color-disabled'] },
        },
        outlinedPrimary: outlinedColors(b),
        outlinedSecondary: outlinedColors(b),
        outlinedError: {
          borderColor: b.danger.color,
          color: b.danger.color,
          '&:hover': { borderColor: b.danger['color-hover'], color: b.danger['color-hover'], backgroundColor: 'transparent' },
          '&:active': { borderColor: b.danger['color-pressed'], color: b.danger['color-pressed'] },
        },

        // ---- Text ----
        text: {
          minHeight: b.text.height,
          padding: `0 ${b.text['padding-x']}`,
          '&.Mui-disabled': { color: b.text['color-disabled'] },
        },
        textPrimary: textColors(b),
        textSecondary: textColors(b),
        textError: {
          color: b.danger.color,
          '&:hover': { color: b.danger['color-hover'], backgroundColor: 'transparent' },
          '&:active': { color: b.danger['color-pressed'] },
        },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: t['icon-button'].radius,
          color: t['icon-button'].ghost.icon,
          '&:hover': { backgroundColor: t['icon-button'].ghost['bg-hover'] },
          '&:active': { backgroundColor: t['icon-button'].ghost['bg-pressed'] },
          '&.Mui-focusVisible': { boxShadow: ring(t['icon-button'].ghost['focus-ring'], t['icon-button']['focus-ring-width']) },
          '&.Mui-disabled': { color: t['icon-button'].ghost['icon-disabled'] },
        },
        // colour="primary" etc. keep MUI's palette colour for the glyph
        colorPrimary: { color: t.theme.primary.main },
        colorError: { color: t.theme.error.main },
      },
    },
  }

  function outlinedColors(bt: IpsTokens['button']) {
    return {
      borderColor: bt.secondary.border,
      color: bt.secondary.color,
      '&:hover': { borderColor: bt.secondary['border-hover'], color: bt.secondary['color-hover'], backgroundColor: 'transparent' },
      '&:active': { borderColor: bt.secondary['border-pressed'], color: bt.secondary['color-pressed'] },
      '&.Mui-focusVisible': { borderColor: bt.secondary['focus-ring'], boxShadow: ring(bt.secondary['focus-ring'], bt['border-width']) },
    }
  }
  function textColors(bt: IpsTokens['button']) {
    return {
      color: bt.text.color,
      '&:hover': { color: bt.text['color-hover'], backgroundColor: 'transparent' },
      '&:active': { color: bt.text['color-pressed'] },
      '&.Mui-focusVisible': { boxShadow: ring(bt.text['focus-ring'], bt['border-width']) },
    }
  }
}
