import type { Components, Theme } from '@mui/material/styles'
import { ipsScrollbarSx, ipsGlobalScrollbarStyles } from '../../utils/scrollbarSx'

/**
 * The IPS scrollbar (see `ipsScrollbarSx`):
 * - globally, on every scrolling element of the page, through CssBaseline
 *   (rendered by IpsThemeProvider);
 * - on MUI's own scroll surfaces too, so they keep it in apps that use the
 *   theme without CssBaseline. Menus and autocomplete lists get it in
 *   fields.ts, next to their other overrides.
 */
export function scrollbarOverrides(): Components<Theme> {
  return {
    MuiCssBaseline: { styleOverrides: (theme) => ipsGlobalScrollbarStyles(theme) },
    MuiPopover: { styleOverrides: { paper: ({ theme }) => ipsScrollbarSx(theme) } },
    MuiDialog: { styleOverrides: { paper: ({ theme }) => ipsScrollbarSx(theme) } },
    MuiDialogContent: { styleOverrides: { root: ({ theme }) => ipsScrollbarSx(theme) } },
    MuiDrawer: { styleOverrides: { paper: ({ theme }) => ipsScrollbarSx(theme) } },
    MuiTableContainer: { styleOverrides: { root: ({ theme }) => ipsScrollbarSx(theme) } },
  }
}
