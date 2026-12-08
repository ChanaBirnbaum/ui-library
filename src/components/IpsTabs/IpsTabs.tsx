import React, { forwardRef } from 'react'
import MuiTabs from '@mui/material/Tabs'
import MuiTab from '@mui/material/Tab'
import Box from '@mui/material/Box'
import { thinScrollbarSx } from '../../utils/scrollbarSx'
import type { IpsTabsProps, IpsTabItem, IpsTabRenderContext } from './IpsTabs.types'

// ── Badge label helper ─────────────────────────────────────────────────────────

/**
 * A text label is wrapped so the theme can reserve the width of its bold (hover / selected) form
 * (see MuiTab in theme/components/navigation.ts): otherwise the tab widens on hover and pushes
 * its neighbours.
 */
function LabelText({ label }: { label: React.ReactNode }) {
  if (typeof label !== 'string' && typeof label !== 'number') return <>{label}</>
  return (
    <span className="ips-tab-text" data-label={label}>
      {label}
    </span>
  )
}

function ComposedLabel({ tab }: { tab: IpsTabItem }) {
  if (tab.badge === undefined) {
    return <LabelText label={tab.label} />
  }
  return (
    <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}>
      <LabelText label={tab.label} />
      <Box
        component="span"
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: 18,
          height: 18,
          px: 0.5,
          borderRadius: '9px',
          bgcolor: tab.error ? 'error.main' : 'primary.main',
          color: 'common.white',
          fontSize: '0.65rem',
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        {tab.badge}
      </Box>
    </Box>
  )
}

// ── IpsTabs ───────────────────────────────────────────────────────────────────

export const IpsTabs = forwardRef<HTMLDivElement, IpsTabsProps>(function IpsTabs(props, ref) {
  const {
    tabs,
    value,
    onTabChange,
    orientation = 'horizontal',
    variant: variantProp,
    scrollButtons = 'auto',
    centered = false,
    renderPanels = false,
    keepMounted = false,
    idPrefix = 'ips-tabs',
    renderTabLabel,
    className,
    sx,
    ...rest
  } = props

  // Responsive by default: scroll in a narrow container. MUI centers only the standard variant.
  const variant = variantProp ?? (centered ? 'standard' : 'scrollable')

  const rootClass = ['ips-tabs', className].filter(Boolean).join(' ')

  const handleChange = (_event: React.SyntheticEvent, newValue: string | number) => {
    if (onTabChange) {
      const tab = tabs.find((t) => t.value === newValue)
      if (tab) onTabChange(newValue, tab)
    }
  }

  const tabsNode = (
    <MuiTabs
      ref={ref}
      value={value}
      onChange={handleChange}
      orientation={orientation}
      variant={variant}
      scrollButtons={scrollButtons as any}
      centered={centered}
      className={rootClass}
      // Figma "Tabs" (node 0:12609): the look (44px, 16px text, bold when hovered or selected,
      // 3px #006AFF indicator) comes from the theme's tabs tokens.
      sx={sx}
      {...rest}
    >
      {tabs.map((tab, index) => {
        const isSelected = tab.value === value
        const ctx: IpsTabRenderContext = { index, tab, selected: isSelected }

        const labelNode = renderTabLabel
          ? renderTabLabel(ctx)
          : <ComposedLabel tab={tab} />

        const iconNode = renderTabLabel ? undefined : tab.icon

        return (
          <MuiTab
            key={tab.key ?? tab.value}
            value={tab.value}
            label={labelNode}
            icon={iconNode as any}
            iconPosition={tab.iconPosition ?? 'top'}
            disabled={tab.disabled}
            id={`${idPrefix}-tab-${tab.value}`}
            aria-controls={`${idPrefix}-panel-${tab.value}`}
            aria-invalid={tab.error ? true : undefined}
            className="ips-tab"
            sx={
              tab.error
                ? {
                    color: 'error.main',
                    '&.Mui-selected': { color: 'error.main' },
                  }
                : undefined
            }
          />
        )
      })}
    </MuiTabs>
  )

  if (!renderPanels) return tabsNode

  // Fill the container's height; the tab list stays fixed and the active
  // panel scrolls when its content is taller than the remaining space.
  return (
    <Box
      className="ips-tabs-container"
      sx={(theme) => ({
        display: 'flex',
        flexDirection: orientation === 'vertical' ? 'row' : 'column',
        height: '100%',
        minHeight: 0,
        '& > .ips-tabs': { flexShrink: 0 },
        // The panel is the scroll container, so it gets the library's thin bar
        '& > .ips-tab-panel': thinScrollbarSx(theme),
      })}
    >
      {tabsNode}

      {tabs.map((tab) => {
          const isActive = tab.value === value

          if (!keepMounted && !isActive) return null

          return (
            <div
              key={tab.key ?? tab.value}
              role="tabpanel"
              id={`${idPrefix}-panel-${tab.value}`}
              aria-labelledby={`${idPrefix}-tab-${tab.value}`}
              className="ips-tab-panel"
              hidden={keepMounted && !isActive ? true : undefined}
              style={
                keepMounted && !isActive
                  ? { display: 'none' }
                  : tab.panelScroll === false
                    ? { flex: 1, minHeight: 0, minWidth: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }
                    : { flex: 1, minHeight: 0, minWidth: 0, overflow: 'auto' }
              }
            >
              {tab.content}
            </div>
          )
        })}
    </Box>
  )
})

IpsTabs.displayName = 'IpsTabs'
