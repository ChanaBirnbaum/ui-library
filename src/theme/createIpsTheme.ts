import { createTheme } from '@mui/material/styles'
import type { Theme } from '@mui/material/styles'
import type { IpsThemeCustom } from './theme.augmentation'
import { tokensFor, px, type IpsTokens } from './tokens'
import { buttonOverrides } from './components/buttons'
import { fieldOverrides } from './components/fields'
import { selectionOverrides } from './components/selection'
import { navigationOverrides } from './components/navigation'
import { dataOverrides } from './components/data'
import { scrollbarOverrides } from './components/scrollbars'

/**
 * Creates the IPS MUI v7 theme for one colour mode.
 *
 * Every value comes from @ips/design-tokens: the palette from theme.*, typography from typography.*,
 * spacing and radius from spacing.* / radius.*, and each control's look from its component tokens
 * (button.*, field.*, checkbox.* …, see src/theme/components/). To change a colour, size or radius,
 * change the token (`pnpm tokens set …` in the design-tokens package), not this file.
 */
export function createIpsTheme(mode: 'light' | 'dark'): Theme {
  const t = tokensFor(mode)
  const th = t.theme

  const custom: IpsThemeCustom = {
    spacing: {
      base: px(t.spacing.base),
      scale: { 0: px(t.spacing['0']), 1: px(t.spacing['1']), 2: px(t.spacing['2']), 3: px(t.spacing['3']), 4: px(t.spacing['4']), 6: px(t.spacing['6']), 8: px(t.spacing['8']) },
    },
    radius: {
      base: px(t.radius.base),
      button: px(t.radius.button),
      input: px(t.radius.input),
      card: px(t.radius.card),
      chip: px(t.radius.chip),
      sm: px(t.radius.sm),
      lg: px(t.radius.lg),
    },
    charts: {
      mono: Object.values(t.chart.mono),
      categorical: Object.values(t.chart.categorical),
    },
    tokens: t,
  }

  return createTheme({
    palette: {
      mode,
      primary: paletteColor(th.primary),
      secondary: paletteColor(th.secondary),
      error: { main: th.error.main },
      warning: { main: th.warning.main },
      success: { main: th.success.main },
      info: { main: th.info.main },
      text: { ...th.text },
      background: { ...th.background },
      divider: th.divider,
      grey: { ...th.grey },
      action: {
        hover: th.action.hover,
        selected: th.action.selected,
        focus: th.action.focus,
        disabled: th.action.disabled,
        disabledBackground: th.action['disabled-background'],
      },
    },

    /** spacing-base = 8: theme.spacing(1) === 8px */
    spacing: px(t.spacing.base),
    shape: { borderRadius: px(t.radius.base) },

    typography: {
      // One family for everything (Rubik, then Heebo/Inter): variants carry none of their own, and MUI
      // stamps this onto the parts that do not inherit (Chip labels above all). Hosts load the font files.
      fontFamily: t['font-family'].base,
      fontSize: px(t['font-size'].base),
      display: variant(t, 'display'),
      h1: variant(t, 'h1'),
      h2: variant(t, 'h2'),
      h3: variant(t, 'h3'),
      h4: variant(t, 'h4'),
      subtitle1: variant(t, 'subtitle1'),
      subtitle2: variant(t, 'subtitle2'),
      body1: variant(t, 'body-lg'),
      body2: variant(t, 'body'),
      label: variant(t, 'label'),
      button: { ...variant(t, 'button'), textTransform: 'none' },
      caption: variant(t, 'caption'),
      overline: { ...variant(t, 'overline'), textTransform: 'none' },
    },

    custom,

    components: {
      ...buttonOverrides(t),
      ...fieldOverrides(t, mode),
      ...selectionOverrides(t),
      ...navigationOverrides(t),
      ...dataOverrides(t),
      ...scrollbarOverrides(),
    },
  })
}

function paletteColor(c: { main: string; light: string; dark: string; 'contrast-text': string }) {
  return { main: c.main, light: c.light, dark: c.dark, contrastText: c['contrast-text'] }
}

/** typography.<name> without its font family (the theme's family applies). */
function variant(t: IpsTokens, name: keyof IpsTokens['typography']) {
  const { fontFamily: _family, ...rest } = t.typography[name] as { fontFamily: string; fontSize: string; fontWeight: number; lineHeight: number; letterSpacing: string }
  return rest
}
