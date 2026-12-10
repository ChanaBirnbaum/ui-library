import React from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import MuiTable from '@mui/material/Table'
import TableHead from '@mui/material/TableHead'
import TableBody from '@mui/material/TableBody'
import MuiTableRow from '@mui/material/TableRow'
import MuiTableCell from '@mui/material/TableCell'
import type { Theme } from '@mui/material/styles'
import type { ExpandedRowProps } from '../IpsDataTable.types'
import { tokensOf } from '../../../theme/tokens'
import { headerBg } from './TableHeader'

/** Figma's nested-table header and title rows are 44px tall (no token). */
const NESTED_HEADER_HEIGHT = 44

/**
 * Figma "Body Open": the nested table sits in a white card (gray-2 border,
 * 8px radius) on the open row's light-blue background, with its title as the
 * card's first row and a light column-header row under it.
 *
 * Figma → token (no exact token for either light blue):
 * - #F6F9FC → palette.secondary.25 / table.color.header-bg (#f7fafc)
 * - #E0EBFF → palette.secondary.75 (#e0edfb), same as the main header
 */
export function ExpandedRow({
  subData,
  subColumns,
  customContent,
  title,
  indent = 0,
}: ExpandedRowProps) {
  const hasTable = !!subData && !!subColumns && subColumns.length > 0

  return (
    <Box
      sx={(theme) => ({
        // Figma: 16px top/bottom, 48px on the sides.
        py: 2,
        px: 6,
        paddingInlineStart: theme.spacing(6 + indent * 3),
        bgcolor: tokensOf(theme).palette.secondary['25'],
      })}
    >
      <Box
        sx={(theme: Theme) => {
          const t = tokensOf(theme)
          return {
            bgcolor: theme.palette.background.paper,
            border: `${t.table['border-width']} solid ${t.table.color.border}`,
            borderRadius: t.radius.base,
            overflow: 'hidden',
          }
        }}
      >
        {title && (
          <Box
            sx={(theme) => ({
              display: 'flex',
              alignItems: 'center',
              minHeight: NESTED_HEADER_HEIGHT,
              px: 4,
              bgcolor: headerBg(theme),
            })}
          >
            <Typography
              component="div"
              sx={(theme) => {
                const t = tokensOf(theme)
                return {
                  color: t.table.color.text,
                  fontSize: t['font-size'].md,
                  fontWeight: t['font-weight'].semibold,
                  lineHeight: t.table['body-line-height'],
                }
              }}
            >
              {title}
            </Typography>
          </Box>
        )}

        {customContent}

        {hasTable && (
          <MuiTable>
            <TableHead>
              <MuiTableRow>
                {subColumns!.map((col) => (
                  <MuiTableCell
                    key={col.id}
                    align={col.align ?? 'left'}
                    sx={(theme) => {
                      const t = tokensOf(theme)
                      return {
                        height: NESTED_HEADER_HEIGHT,
                        py: 1,
                        width: col.width,
                        color: t.table.color.text,
                        fontWeight: t.table['header-font-weight'],
                        backgroundColor: t.table.color['header-bg'],
                        borderBottom: 'none',
                      }
                    }}
                  >
                    {col.header}
                  </MuiTableCell>
                ))}
              </MuiTableRow>
            </TableHead>
            <TableBody>
              {subData!.map((item, rowIdx) => (
                <MuiTableRow
                  key={rowIdx}
                  sx={(theme) => {
                    const t = tokensOf(theme)
                    return {
                      '&:hover': { backgroundColor: t.table.color['row-hover-bg'] },
                      '& td': {
                        borderBottom: `${t.table['border-width']} solid ${t.table.color.border}`,
                      },
                      '&:last-child td': { borderBottom: 0 },
                    }
                  }}
                >
                  {subColumns!.map((col) => {
                    const key = col.accessorKey ?? col.id
                    const raw = (item as Record<string, unknown>)[key]
                    const cellContent = col.renderCell
                      ? col.renderCell(raw, item)
                      : raw != null
                      ? String(raw)
                      : '—'

                    return (
                      <MuiTableCell
                        key={col.id}
                        align={col.align ?? 'left'}
                      >
                        {cellContent}
                      </MuiTableCell>
                    )
                  })}
                </MuiTableRow>
              ))}
              {subData!.length === 0 && (
                <MuiTableRow>
                  <MuiTableCell
                    colSpan={subColumns!.length}
                    align="center"
                    sx={{ color: 'text.disabled', borderBottom: 0 }}
                  >
                    אין נתונים
                  </MuiTableCell>
                </MuiTableRow>
              )}
            </TableBody>
          </MuiTable>
        )}
      </Box>
    </Box>
  )
}
