import type { Components, Theme } from '@mui/material/styles'
import type { IpsTokens } from '../tokens'

/** Figma pages "Tabs" and "Step Indicator". */
export function navigationOverrides(t: IpsTokens): Components<Theme> {
  const tb = t.tabs
  const st = t.stepper
  return {
    MuiTabs: {
      styleOverrides: {
        root: { minHeight: tb.height },
        indicator: { height: tb['indicator-height'], backgroundColor: tb.color.indicator },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          minHeight: tb.height,
          padding: `${tb['padding-y']} ${tb['padding-x']}`,
          gap: tb.gap,
          textTransform: 'none',
          fontSize: tb['font-size'],
          lineHeight: tb['line-height'],
          fontWeight: tb['font-weight'],
          color: tb.color.text,
          '&:hover': { fontWeight: tb['font-weight-selected'] },
          '&.Mui-selected': { color: tb.color.text, fontWeight: tb['font-weight-selected'] },
        },
      },
    },

    MuiStepLabel: {
      styleOverrides: {
        iconContainer: { paddingInlineEnd: st.gap },
        label: {
          fontSize: st['font-size'],
          lineHeight: st['line-height'],
          fontWeight: st['font-weight'],
          color: st.color['label-upcoming'],
          '&.Mui-active': { color: st.color.label, fontWeight: st['font-weight-active'] },
          '&.Mui-completed': { color: st.color['label-completed'], fontWeight: st['font-weight-active'] },
        },
      },
    },
    MuiStepConnector: {
      styleOverrides: {
        line: { borderColor: st.color.connector, borderTopWidth: st['connector-width'], borderLeftWidth: st['connector-width'] },
        root: {
          '&.Mui-active .MuiStepConnector-line, &.Mui-completed .MuiStepConnector-line': { borderColor: st.color['connector-completed'] },
        },
        // keep the connector centred on the 32px circle
        alternativeLabel: { top: `calc(${st['circle-size']} / 2)` },
      },
    },
  }
}
