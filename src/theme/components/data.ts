import type { Components, Theme } from '@mui/material/styles'
import type { IpsTokens } from '../tokens'

/**
 * Figma page "Table" (colours, borders, header), plus card and chip radii.
 * Row heights and paddings stay with IpsTable / IpsDataTable's own size prop (sm / md / lg):
 * table.row-height and table.cell-padding-* are ready for when those sizes move to tokens.
 */
export function dataOverrides(t: IpsTokens): Components<Theme> {
  const tb = t.table
  return {
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: `${tb['border-width']} solid ${tb.color.border}`,
          color: tb.color.text,
        },
        head: {
          backgroundColor: tb.color['header-bg'],
          fontWeight: tb['header-font-weight'],
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&.MuiTableRow-hover:hover': { backgroundColor: tb.color['row-hover-bg'] },
          '&.Mui-selected, &.Mui-selected:hover': { backgroundColor: t.theme.action.selected },
        },
      },
    },
    MuiCard: { styleOverrides: { root: { borderRadius: t.radius.card } } },
    MuiChip: { styleOverrides: { root: { borderRadius: t.radius.chip } } },
  }
}
