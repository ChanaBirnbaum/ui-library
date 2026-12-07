import React from 'react';
import type { AutocompleteProps } from '@mui/material/Autocomplete';
import type { SelectFieldSize } from '../internal/selectField';

export interface IpsAutocompleteProps<
  T,
  Multiple extends boolean | undefined = undefined,
  DisableClearable extends boolean | undefined = undefined,
  FreeSolo extends boolean | undefined = undefined,
> extends Omit<AutocompleteProps<T, Multiple, DisableClearable, FreeSolo>, 'renderInput' | 'size'> {
  /**
   * Field size, as IpsSelect (Figma "Filterable Dropdown"): 'default' 288px and 'small' 140px for forms
   * (label above, 48px tall); 'toolbar' 240px × 40px with the label inside the field. Default: 'default'.
   * Replaces MUI's dense size: the old size="small" (dense) is now the 140px form size.
   */
  size?: SelectFieldSize;
  /** Show checkboxes in options when multiple=true */
  showCheckboxes?: boolean;
  /** CSS class on root element */
  className?: string;
  /** Custom renderInput implementation (defaults to IpsTextField) */
  renderInput?: (params: any) => React.ReactNode;
  /** Input label text */
  label?: React.ReactNode;
  /** Placeholder text for the input field */
  placeholder?: string;
  /**
   * How many tag chips stay visible in multiple mode before the rest collapse
   * behind a "+" toggle that lists them in a tooltip and expands them on click.
   * Defaults to 3; set to 0 to always show every chip.
   */
  maxVisibleChips?: number;
  /**
   * Cap for the option list height. Defaults to 320px (~9 dense rows), and is
   * further clamped to the room left around the field so the list never
   * overflows the viewport or the popup it opens from.
   */
  maxListHeight?: number | string;
  /** Tooltip on the overflow toggle while the chips are expanded */
  collapseChipsTooltip?: string;
  /** Tooltip suffix when more hidden chips exist than the tooltip lists */
  moreItemsTooltipLabel?: (count: number) => string;
  /**
   * Stretch the field to its container. Defaults to false, i.e. the 288px
   * design width - which is a cap and not a floor, so the field still shrinks
   * on its own inside anything narrower than that.
   */
  fullWidth?: boolean;
}
