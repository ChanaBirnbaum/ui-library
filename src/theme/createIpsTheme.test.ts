import { createIpsTheme } from './createIpsTheme'
import { px } from './tokens'

describe('createIpsTheme', () => {
  // One value governs every component: the typography tokens carry no family of
  // their own, and MUI stamps theme.typography.fontFamily onto the parts that do
  // not inherit (Chip labels above all).
  it.each(['light', 'dark'] as const)('leads with Rubik in %s mode', (mode) => {
    const theme = createIpsTheme(mode)
    expect(theme.typography.fontFamily).toBe('Rubik, Heebo, Inter, sans-serif')
  })

  // The tokens set size/weight/spacing only. MUI fills its own variants in from
  // the shared family and leaves custom ones (display) to inherit - either way,
  // no variant may pin a family of its own.
  it('keeps every typography variant on the shared family', () => {
    const theme = createIpsTheme('light')
    const variants = [
      'display',
      'h1',
      'h2',
      'h3',
      'h4',
      'subtitle1',
      'subtitle2',
      'body1',
      'body2',
      'button',
      'caption',
      'overline',
    ] as const

    const divergent = variants.filter((variant) => {
      const family = (theme.typography as Record<string, any>)[variant]
        .fontFamily
      return family !== undefined && family !== theme.typography.fontFamily
    })

    expect(divergent).toEqual([])
  })

  // The 288px design width is a preferred width, not a floor - pinned without a
  // cap it makes every field (IpsAutocomplete included, since its input is an
  // IpsTextField) overflow any container narrower than that instead of
  // shrinking with it.
  it('caps the text field width to its container', () => {
    const theme = createIpsTheme('light')
    const root = (theme.components?.MuiTextField?.styleOverrides as any)?.root

    expect(root).toMatchObject({
      width: '288px',
      maxWidth: '100%',
      // Emotion serialises these overrides after FormControl's own fullWidth
      // variant and folds both into one class, so a plain `width` here would
      // quietly win over an explicitly requested fullWidth.
      '&.MuiFormControl-fullWidth': { width: '100%' },
    })
  })

  // Large buttons are the mobile primary actions (sheet / form footers)
  it('makes large buttons 48px tall', () => {
    const theme = createIpsTheme('light')
    const sizeLarge = (theme.components?.MuiButton?.styleOverrides as any)?.sizeLarge
    expect(sizeLarge).toMatchObject({ minHeight: 48 })
  })
})

describe('createIpsTheme reads @ips/design-tokens', () => {
  it.each(['light', 'dark'] as const)('palette, shape and spacing come from the tokens (%s)', (mode) => {
    const { values } = require('@ips/design-tokens/values')
    const t = values[mode]
    const theme = createIpsTheme(mode)
    expect(theme.palette.primary.main).toBe(t.theme.primary.main)
    expect(theme.palette.text.primary).toBe(t.theme.text.primary)
    expect(theme.palette.background.paper).toBe(t.theme.background.paper)
    expect(theme.palette.action.hover).toBe(t.theme.action.hover)
    expect(theme.shape.borderRadius).toBe(parseFloat(t.radius.base))
    expect(theme.spacing(1)).toBe('8px')
    expect(theme.custom.tokens).toEqual(t)
  })

  it('dark mode is dark', () => {
    const light = createIpsTheme('light')
    const dark = createIpsTheme('dark')
    expect(dark.palette.background.default).not.toBe(light.palette.background.default)
    expect(dark.palette.text.primary).toBe('#edf2f7')
  })

  it('controls are styled from their component tokens', () => {
    const { values } = require('@ips/design-tokens/values')
    const t = values.light
    const c = createIpsTheme('light').components as Record<string, any>
    expect(c.MuiButton.styleOverrides.containedPrimary.backgroundColor).toBe(t.button.primary.bg)
    expect(c.MuiButton.styleOverrides.sizeSmall.minHeight).toBe(px(t.button.small.height))
    expect(c.MuiOutlinedInput.styleOverrides.root.borderRadius).toBe(t.field.radius)
    expect(c.MuiSwitch.styleOverrides.root.width).toBe(t.switch.width)
    expect(c.MuiTab.styleOverrides.root.minHeight).toBe(t.tabs.height)
  })
})
