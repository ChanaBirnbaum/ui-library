/**
 * The label above a desktop field (Figma Design System › "Input": Body/B14, 20px line, no gap).
 * Size and layout live here so the label holds its shape without the IPS theme;
 * its colours come from the theme's MuiFormLabel override for FIELD_LABEL_CLASS.
 */
export const FIELD_LABEL_CLASS = 'ips-field-label';

export const FIELD_LABEL_SX = {
  display: 'block',
  mb: 0,
  fontSize: '14px',
  lineHeight: 1.25,
} as const;
