import React from 'react'
import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon'

/*
 * Checkbox and radio glyphs drawn to the Figma components (24px box, 20px mark),
 * coloured by the MuiCheckbox / MuiRadio overrides through `color` (currentColor).
 */

export const IpsCheckboxIcon = (props: SvgIconProps) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1" />
  </SvgIcon>
)

export const IpsCheckboxCheckedIcon = (props: SvgIconProps) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" />
    <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="var(--ips-ui-checkbox-check, #fff)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </SvgIcon>
)

export const IpsCheckboxIndeterminateIcon = (props: SvgIconProps) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" />
    <path d="M7.5 12h9" fill="none" stroke="var(--ips-ui-checkbox-check, #fff)" strokeWidth="1.5" strokeLinecap="round" />
  </SvgIcon>
)

export const IpsRadioIcon = (props: SvgIconProps) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1" />
  </SvgIcon>
)

export const IpsRadioCheckedIcon = (props: SvgIconProps) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="12" r="5" fill="currentColor" />
  </SvgIcon>
)
