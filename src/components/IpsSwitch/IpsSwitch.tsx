import React, { forwardRef } from 'react';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import type { SxProps, Theme } from '@mui/material/styles';
import type { IpsSwitchProps } from './IpsSwitch.types';

/**
 * Figma "Toggle" (node 0:12570): label and toggle 6px apart; the label is 16px regular,
 * #00033D (text.primary) when on and #8E929F (gray-1) when off. 6px has no spacing token.
 */
const labelSx: SxProps<Theme> = (theme) => {
  const t = theme.custom?.tokens;
  return {
    margin: 0,
    gap: '6px',
    // Responsive: never wider than its container; a long label wraps instead of overflowing.
    maxWidth: '100%',
    '& .MuiSwitch-root': { marginInline: 0, flexShrink: 0 },
    '& .MuiFormControlLabel-label': {
      fontSize: t?.['font-size'].md ?? '1rem',
      fontWeight: 400,
      lineHeight: 1.5,
      minWidth: 0,
      overflowWrap: 'anywhere',
      color: t?.palette.neutral['gray-1'] ?? theme.palette.text.secondary,
    },
    '&:has(.Mui-checked) .MuiFormControlLabel-label': { color: theme.palette.text.primary },
    '& .MuiFormControlLabel-label.Mui-disabled': { color: theme.palette.text.disabled },
  };
};

export const IpsSwitch = forwardRef<HTMLInputElement, IpsSwitchProps>(
  (props, ref) => {
    const { label, labelPlacement = 'end', className, sx, ...switchProps } = props;
    const rootClass = ['ips-switch', className].filter(Boolean).join(' ');
    // Size and colours come from the theme (switch.* design tokens).
    const mergedSx = sx as any

    if (label !== undefined) {
      return (
        <FormControlLabel
          className={rootClass}
          sx={labelSx}
          control={<Switch {...switchProps} sx={mergedSx} slotProps={{ input: { ref } as any }} />}
          label={label}
          labelPlacement={labelPlacement}
        />
      );
    }

    return <Switch className={rootClass} sx={mergedSx} slotProps={{ input: { ref } as any }} {...switchProps} />;
  }
);

IpsSwitch.displayName = 'IpsSwitch';

export default IpsSwitch;
