import type { Components, Theme } from '@mui/material/styles'
import { px, type IpsTokens } from '../tokens'

/**
 * Figma Design System › "Button": the sizes. button.small/medium/large in @ips/design-tokens 1.0.0 are
 * 32/48/56 high; Figma is 32/40/48 ("M 40 default on desktop, L 48 forms and touch"). Values come from
 * the token scales where one matches; Figma's 20px paddings, heights and icon sizes have no token, and
 * its 15px medium label is rounded to font-size.md (16px). Once button.* matches, read it instead.
 */
function figmaButtonSizes(t: IpsTokens) {
  const sp = t.spacing
  const fw = t['font-weight']
  return {
    small: {
      height: px(t.button.small.height), py: sp['1'], px: '20px', pxText: sp['4'], radius: t.radius.input,
      fontSize: t['font-size'].base, icon: '20px', weightContained: fw.medium,
    },
    medium: {
      height: 40, py: sp['2'], px: '20px', pxText: sp['4'], radius: t.button.radius,
      fontSize: t['font-size'].md, icon: '20px', weightContained: fw.semibold,
    },
    large: {
      height: 48, py: sp['3'], px: sp['6'], pxText: '20px', radius: t.button.radius,
      fontSize: t['font-size'].md, icon: '24px', weightContained: fw.semibold,
    },
  }
}
type FigmaButtonSize = ReturnType<typeof figmaButtonSizes>['small']

/** Figma page "Button" (Primary / Secondary / Text × small, medium, large) and "Icon button". */
export function buttonOverrides(t: IpsTokens): Components<Theme> {
  const b = t.button
  const fw = t['font-weight']
  const sizes = figmaButtonSizes(t)
  const ring = (color: string, width: string) => `inset 0 0 0 ${width} ${color}`
  const iconSlot = '& .MuiButton-startIcon > *:nth-of-type(1), & .MuiButton-endIcon > *:nth-of-type(1)'
  // With an icon, the padding on the text's side shrinks (Figma: e.g. small 20px by the icon, 16px by the text).
  const padding = (s: FigmaButtonSize, border = '0px') => ({
    padding: `${s.py} calc(${s.px} - ${border})`,
    '&:not(.MuiButton-text):has(> .MuiButton-startIcon)': { paddingInlineEnd: `calc(${s.pxText} - ${border})` },
    '&:not(.MuiButton-text):has(> .MuiButton-endIcon)': { paddingInlineStart: `calc(${s.pxText} - ${border})` },
  })
  const size = (s: FigmaButtonSize) => ({
    minHeight: s.height,
    ...padding(s),
    borderRadius: s.radius,
    fontSize: s.fontSize,
    fontWeight: fw.regular,
    [iconSlot]: { fontSize: s.icon },
    '&.MuiButton-contained': { fontWeight: s.weightContained },
  })
  // Outlined buttons draw a border inside the same box: take it off the padding so widths match Figma.
  const outlinedSize = (s: FigmaButtonSize) => padding(s, b['border-width'])
  // Icon-only: a square as tall as the button, the icon centred (Figma "Icon" column).
  const iconOnly = (s: FigmaButtonSize) => ({ minWidth: s.height, padding: 0 })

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
          [iconSlot]: { fontSize: b['icon-size'] },
          // Figma gaps between label and icon: Primary 4px, Secondary 8px, Link 6px.
          '&.MuiButton-contained': { gap: t.spacing['1'] },
          '&.MuiButton-outlined': { gap: t.spacing['2'] },
          // Link Button: one size, hugging its label. A compound selector, because MUI applies the
          // size overrides (sizeSmall …) after the variant ones and they would otherwise win.
          '&.MuiButton-text': {
            minHeight: b.text.height,
            padding: `0 ${b.text['padding-x']}`,
            gap: '6px',
            fontSize: t['font-size'].md,
            [iconSlot]: { fontSize: '24px' },
          },
          // Icon-only buttons (no text child): square, the icon 20px at every size
          '&.ips-button--icon-only': { [iconSlot]: { fontSize: '20px' } },
          '&.ips-button--icon-only.MuiButton-sizeSmall': iconOnly(sizes.small),
          '&.ips-button--icon-only.MuiButton-sizeMedium': iconOnly(sizes.medium),
          '&.ips-button--icon-only.MuiButton-sizeLarge': iconOnly(sizes.large),
        },
        sizeSmall: size(sizes.small),
        sizeMedium: size(sizes.medium),
        sizeLarge: size(sizes.large),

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
          '&.MuiButton-sizeSmall': outlinedSize(sizes.small),
          '&.MuiButton-sizeMedium': outlinedSize(sizes.medium),
          '&.MuiButton-sizeLarge': outlinedSize(sizes.large),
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
