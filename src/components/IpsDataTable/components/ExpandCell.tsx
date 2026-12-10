import React from 'react'
import IconButton from '@mui/material/IconButton'
import type { Row, RowData } from '@tanstack/react-table'
import { ChevronDownIcon } from '../../internal/selectField'
import { tokensOf } from '../../../theme/tokens'

export interface ExpandCellProps<T extends RowData> {
  row: Row<T>
}

/**
 * Figma "Row Controls / .Expand Cell Item": a 24px chevron at the end of the
 * row, pointing down while closed and up once the nested table is open.
 */
export function ExpandCell<T extends RowData>({ row }: ExpandCellProps<T>) {
  const isExpanded = row.getIsExpanded()
  return (
    <IconButton
      onClick={(e) => { e.stopPropagation(); row.toggleExpanded() }}
      aria-label={isExpanded ? 'Collapse row' : 'Expand row'}
      aria-expanded={isExpanded}
      sx={(theme) => ({
        p: 0,
        color: tokensOf(theme).table.color.text,
        '& svg': {
          display: 'block',
          transform: isExpanded ? 'rotate(180deg)' : 'none',
          transition: 'transform 0.2s ease',
        },
      })}
    >
      <ChevronDownIcon />
    </IconButton>
  )
}
