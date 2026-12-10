import React from 'react';
import { CheckboxProps } from '@mui/material/Checkbox';

export type IpsCheckBoxProps = CheckboxProps & {
  label?: React.ReactNode;
  /**
   * Placement of the label relative to the checkbox
   */
  labelPlacement?: 'end' | 'start' | 'top' | 'bottom';
  /**
   * 'default': a checkbox with an optional label beside it.
   * 'card': Figma "Text card with Checkbox". A bordered card with the checkbox in its top corner,
   * `label` as a bold blue title and `description` under it. The whole card toggles the checkbox.
   * The card fills its container's width; with this variant `sx` styles the card itself.
   */
  variant?: 'default' | 'card';
  /** Body text under the title. Used only with variant="card". */
  description?: React.ReactNode;
  className?: string;
};

export default IpsCheckBoxProps;
