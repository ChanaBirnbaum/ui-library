import React from 'react'
import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon'

/*
 * Checkbox and radio glyphs drawn to the Figma components. Checkbox (node 0:12678): the box fills
 * the whole 24px with a 1px border and 4px corners; the checked box is solid with a 16px check mark.
 * Radio: 24px box, 20px mark.
 * coloured by the MuiCheckbox / MuiRadio overrides through `color` (currentColor).
 */

export const IpsCheckboxIcon = (props: SvgIconProps) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <rect x="0.5" y="0.5" width="23" height="23" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1" />
  </SvgIcon>
)

export const IpsCheckboxCheckedIcon = (props: SvgIconProps) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <rect x="0" y="0" width="24" height="24" rx="4" fill="currentColor" />
    <path d="M6.5 12.5l3.5 3.5L17.5 8.5" fill="none" stroke="var(--ips-ui-checkbox-check, #fff)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </SvgIcon>
)

export const IpsCheckboxIndeterminateIcon = (props: SvgIconProps) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <rect x="0" y="0" width="24" height="24" rx="4" fill="currentColor" />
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
