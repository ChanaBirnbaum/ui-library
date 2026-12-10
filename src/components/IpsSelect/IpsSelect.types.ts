import React from 'react';
import type { SelectProps } from '@mui/material/Select';
import type { SelectFieldSize } from '../internal/selectField';

export interface IpsSelectOption {
  label: string;
  value: string | number;
  /**
   * Optional group heading. Options with the same group are shown together under it
   * (native: <optgroup>, menu: a list subheader), in order of first appearance;
   * options without a group come first.
   */
  group?: string;
}

/**
 * Figma "Filterable Dropdown" sizes:
 * default - forms: label above, 48px tall, 288px wide.
 * small   - forms: as default, 140px wide.
 * toolbar - a filter in an inner screen's toolbar, by the search: 40px tall, 240px wide, 14px text,
 *           the label inside the field before the value ("סוג: בחירה").
 * Every size is capped to its container; fullWidth fills it.
 */
export type IpsSelectSize = SelectFieldSize;

export type IpsSelectProps = Omit<SelectProps, 'children' | 'size'> & {
  /** Field size (Figma). Default: 'default' */
  size?: IpsSelectSize;
  /** Stretch the field to its container instead of the size's width */
  fullWidth?: boolean;
  /** Array of available options */
  options: IpsSelectOption[];
  /** Controlled value */
  value?: string | number | string[] | number[];
  /** Change callback */
  onChange?: (value: string | number | string[] | number[]) => void;
  /** Field label */
  label?: string;
  /** Read-only: shows value, no edit */
  readOnly?: boolean;
  /** Placeholder text (empty state) */
  placeholder?: string;
  /** Error visual state */
  error?: boolean;
  /** Helper/error text below */
  helperText?: string;
  /** Multi-select mode */
  multiple?: boolean;
  /** CSS class on root FormControl */
  className?: string;
};
