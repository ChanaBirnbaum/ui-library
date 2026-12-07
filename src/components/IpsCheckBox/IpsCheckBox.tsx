import React, { forwardRef } from 'react';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';
import type { IpsCheckBoxProps } from './IpsCheckBox.types';

/** Figma "Checkbox_Text" (node 0:12683): 8px gap, label 16px regular in text.primary. */
const labelSx: SxProps<Theme> = (theme) => ({
  margin: 0,
  gap: theme.spacing(1),
  // Responsive: never wider than its container; a long label wraps instead of overflowing.
  maxWidth: '100%',
  '& .MuiCheckbox-root': { padding: 0, flexShrink: 0 },
  '& .MuiFormControlLabel-label': {
    fontSize: theme.custom?.tokens?.['font-size'].md ?? '1rem',
    fontWeight: 400,
    lineHeight: 1.5,
    color: theme.palette.text.primary,
    minWidth: 0,
    overflowWrap: 'anywhere',
  },
  '& .MuiFormControlLabel-label.Mui-disabled': { color: theme.palette.text.disabled },
});

/**
 * Figma "Text card with Checkbox" (node 0:12686): 1px primary border, 8px corners,
 * 16px padding; centred bold blue title and regular body text, 16px / 1.25, 4px apart.
 * Figma draws it 288px wide; here it fills the width its container gives it (size it with the
 * container or `sx`), so a row of cards can grow, shrink and wrap with the layout.
 * Hover background is #F6F9FC in Figma; the nearest token is palette.secondary-25 (#F7FAFC).
 */
const cardSx: SxProps<Theme> = (theme) => {
  const t = theme.custom?.tokens;
  const primary = t?.palette.primary.light ?? theme.palette.primary.main;
  return {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    width: '100%',
    minWidth: 0,
    boxSizing: 'border-box',
    padding: theme.spacing(2),
    border: `1px solid ${primary}`,
    borderRadius: t?.radius.base ?? '8px',
    backgroundColor: theme.palette.background.paper,
    cursor: 'pointer',
    transition: theme.transitions.create('background-color'),
    '&:hover': { backgroundColor: t?.palette.secondary['25'] ?? '#f6f9fc' },
    '&:has(.Mui-focusVisible)': { outline: `2px solid ${primary}`, outlineOffset: 2 },
    '& .MuiCheckbox-root': { padding: 0, alignSelf: 'flex-start', '&:hover': { backgroundColor: 'transparent' } },
    '&[aria-disabled="true"]': { cursor: 'default', opacity: 0.5, '&:hover': { backgroundColor: theme.palette.background.paper } },
    '& .ips-checkbox-card__text': {
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(0.5),
      textAlign: 'center',
      fontSize: t?.['font-size'].md ?? '1rem',
      lineHeight: 1.25,
      overflowWrap: 'anywhere',
    },
    '& .ips-checkbox-card__title': { fontWeight: 700, color: primary },
    '& .ips-checkbox-card__description': { fontWeight: 400, color: theme.palette.text.primary },
  };
};

export const IpsCheckBox = forwardRef<HTMLInputElement, IpsCheckBoxProps>(
  (props, ref) => {
    const { label, labelPlacement = 'end', variant = 'default', description, className, sx, ...checkboxProps } = props;
    const rootClass = ['ips-checkbox', variant === 'card' && 'ips-checkbox--card', className].filter(Boolean).join(' ');

    if (variant === 'card') {
      return (
        <Box component="label" className={rootClass} sx={[cardSx, ...(Array.isArray(sx) ? sx : [sx])] as SxProps<Theme>} aria-disabled={checkboxProps.disabled || undefined}>
          <Checkbox {...checkboxProps} disableRipple slotProps={{ input: { ref } as any }} />
          <span className="ips-checkbox-card__text">
            {label !== undefined && <span className="ips-checkbox-card__title">{label}</span>}
            {description !== undefined && <span className="ips-checkbox-card__description">{description}</span>}
          </span>
        </Box>
      );
    }

    // When a label is provided, the FormControlLabel is the root element.
    if (label !== undefined) {
      return (
        <FormControlLabel
          className={rootClass}
          sx={labelSx}
          control={<Checkbox {...checkboxProps} sx={sx} slotProps={{ input: { ref } as any }} />}
          label={label}
          labelPlacement={labelPlacement}
        />
      );
    }

    // Otherwise the Checkbox itself is the root element.
    return <Checkbox className={rootClass} sx={sx} slotProps={{ input: { ref } as any }} {...checkboxProps} />;
  }
);

IpsCheckBox.displayName = 'IpsCheckBox';

export default IpsCheckBox;
