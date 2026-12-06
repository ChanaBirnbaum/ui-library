import React from 'react';
import { TextFieldProps } from '@mui/material/TextField';

export type IpsTextAreaProps = TextFieldProps & {
  /** number of visible rows (minRows) */
  rows?: number;
  /** maximum allowed characters; shows a counter when provided */
  maxLength?: number;
  className?: string;
  /** doubles the width (584px: two 288px fields and their 8px gap) */
  wide?: boolean;
};

export default IpsTextAreaProps;
