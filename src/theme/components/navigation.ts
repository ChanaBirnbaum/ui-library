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
          // Figma: the tab is as wide as its text plus padding (MUI's default is at least 90px).
          minWidth: 0,
          padding: `${tb['padding-y']} ${tb['padding-x']}`,
          gap: tb.gap,
          textTransform: 'none',
          letterSpacing: 0,
          fontSize: tb['font-size'],
          lineHeight: tb['line-height'],
          fontWeight: tb['font-weight'],
          color: tb.color.text,
          '&:hover': { fontWeight: tb['font-weight-selected'] },
          '&.Mui-selected': { color: tb.color.text, fontWeight: tb['font-weight-selected'] },
          // IpsTabs wraps a text label in .ips-tab-text: a hidden bold copy (zero height) reserves
          // the bold width, so turning bold on hover or select doesn't move the neighbouring tabs.
          '& .ips-tab-text': { display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
          '& .ips-tab-text::after': {
            content: 'attr(data-label)',
            height: 0,
            overflow: 'hidden',
            visibility: 'hidden',
            userSelect: 'none',
            pointerEvents: 'none',
            fontWeight: tb['font-weight-selected'],
            whiteSpace: 'inherit',
          },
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
