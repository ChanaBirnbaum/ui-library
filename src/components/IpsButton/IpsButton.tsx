import React, { forwardRef } from 'react';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import SvgIcon from '@mui/material/SvgIcon';
import { useTheme } from '@mui/material/styles';

const AddIcon = (props: any) => (
  <SvgIcon {...props}>
    <path d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z" />
  </SvgIcon>
);

const SaveIcon = (props: any) => (
  <SvgIcon {...props}>
    <path d="M17 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3Z" />
  </SvgIcon>
);

const ClearIcon = (props: any) => (
  <SvgIcon {...props}>
    <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" fill="none" />
  </SvgIcon>
);
import type { IpsButtonProps } from './IpsButton.types';

export const IpsButton = forwardRef<HTMLButtonElement, IpsButtonProps>((props, ref) => {
  const { buttonType, loading, className, children, sx: propSx, ...rest } = props as IpsButtonProps;
  const theme = useTheme();
  const isRtl = theme.direction === 'rtl';

  const muiProps = { ...rest } as Omit<IpsButtonProps, 'buttonType' | 'loading' | 'sx'>;

  let variant = muiProps.variant;
  let color = muiProps.color as any;
  let startIcon = muiProps.startIcon as any;

  if (buttonType) {
    switch (buttonType) {
      case 'add':
        variant = 'contained';
        color = 'primary';
        startIcon = startIcon ?? <AddIcon />;
        break;
      case 'save':
        variant = 'contained';
        color = 'primary';
        startIcon = startIcon ?? <SaveIcon />;
        break;
      case 'clean':
        variant = 'outlined';
        color = 'inherit';
        startIcon = startIcon ?? <ClearIcon />;
        break;
      case 'primary':
        variant = 'contained';
        color = 'primary';
        break;
      case 'secondary':
        variant = 'outlined';
        color = 'secondary';
        break;
      case 'link':
        variant = 'text';
        color = 'primary';
        break;
    }
  }

  // loading overrides
  if (loading) {
    muiProps.disabled = true;
    startIcon = <CircularProgress size={16} color="inherit" />;
  }

  // No text: a square icon button (Figma "Icon" column) — sized by the theme's button tokens.
  const iconOnly = children === undefined || children === null || children === '' || children === false;
  const rootClass = ['ips-button', iconOnly && 'ips-button--icon-only', className].filter(Boolean).join(' ');

  // RTL: a startIcon is shown at the end (as before); an explicit endIcon is kept instead of being dropped
  const resolvedStartIcon = isRtl ? undefined : startIcon;
  const resolvedEndIcon   = isRtl ? (startIcon ?? muiProps.endIcon) : (muiProps.endIcon as any);

  // Font weight and sizes come from the theme (button.* design tokens), so nothing is pinned here.
  const baseSx = {
    ...(buttonType === 'link' ? {
      textDecoration: 'none',
      '&:hover, &:active': {
        textDecoration: 'underline',
        textUnderlineOffset: '3px',
        backgroundColor: 'transparent',
      },
    } : {}),
  };
  const mergedSx = [baseSx, ...(Array.isArray(propSx) ? propSx : propSx != null ? [propSx] : [])] as any;

  return (
    <Button
      {...muiProps}
      variant={variant}
      color={color}
      startIcon={resolvedStartIcon}
      endIcon={resolvedEndIcon}
      ref={ref}
      className={rootClass}
      sx={mergedSx}
    >
      {children}
    </Button>
  );
});

IpsButton.displayName = 'IpsButton';

export default IpsButton;
