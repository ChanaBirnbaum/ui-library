import { useTheme, type Theme } from '@mui/material/styles'
import { values, type IpsValues } from '@ips/design-tokens/values'
import type {} from './theme.augmentation'

/**
 * Resolved @ips/design-tokens values for one colour mode.
 * `tokens.button.primary.bg`, `tokens.field.height`, `tokens.theme.text.primary` …
 * Edit the values in the design-tokens package (`pnpm tokens …`), never here.
 */
export type IpsTokens = IpsValues

export const tokensFor = (mode: 'light' | 'dark'): IpsTokens => values[mode]

/**
 * The tokens of a theme. Works with any MUI theme: one made by createIpsTheme carries them,
 * any other (a host's own createTheme) falls back to the tokens of its palette mode.
 */
export const tokensOf = (theme: Theme): IpsTokens => theme.custom?.tokens ?? tokensFor(theme.palette.mode)

/** The tokens of the active theme, for components that style themselves (sx / styled). */
export function useIpsTokens(): IpsTokens {
  return tokensOf(useTheme())
}

/** '1.5rem' | '24px' | 24 -> 24 (MUI wants numbers for spacing/shape). */
export function px(value: string | number): number {
  if (typeof value === 'number') return value
  const n = parseFloat(value)
  return value.trim().endsWith('rem') ? n * 16 : n
}
