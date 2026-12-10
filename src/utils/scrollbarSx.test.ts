import { createIpsTheme } from '../theme/createIpsTheme'
import { ipsScrollbarSx, ipsGlobalScrollbarStyles, IPS_SCROLLBAR_SIZE } from './scrollbarSx'

type Rules = Record<string, Record<string, unknown>>

describe('ipsScrollbarSx', () => {
  const theme = createIpsTheme('light')
  const grey400 = theme.palette.grey[400]
  const grey500 = theme.palette.grey[500]
  const UP = '&::-webkit-scrollbar-button:single-button:vertical:decrement'

  it('uses the theme greys for the thumb (grey-400, grey-500 on hover)', () => {
    const sx = ipsScrollbarSx(theme) as Rules
    expect(sx['&::-webkit-scrollbar-thumb'].backgroundColor).toBe(grey400)
    expect(sx['&::-webkit-scrollbar-thumb:hover'].backgroundColor).toBe(grey500)
    expect(sx['&::-webkit-scrollbar']).toEqual({
      width: IPS_SCROLLBAR_SIZE,
      height: IPS_SCROLLBAR_SIZE,
    })
  })

  it('draws an arrow button at each end of both bars, in the thumb colour', () => {
    const sx = ipsScrollbarSx(theme) as Rules
    for (const part of ['vertical:decrement', 'vertical:increment', 'horizontal:decrement', 'horizontal:increment']) {
      const selector = `&::-webkit-scrollbar-button:single-button:${part}`
      expect(sx[selector].backgroundImage).toContain(grey400)
      expect(sx[`${selector}:hover`].backgroundImage).toContain(grey500)
    }
    expect(sx['&::-webkit-scrollbar-button:single-button'].display).toBe('block')
  })

  it('keeps the standard properties away from Chromium, which would drop the webkit styles', () => {
    const sx = ipsScrollbarSx(theme) as Rules
    expect(sx.scrollbarWidth).toBeUndefined()
    expect(sx['@supports not selector(::-webkit-scrollbar)']).toEqual({
      scrollbarWidth: 'thin',
      scrollbarColor: `${grey400} transparent`,
    })
  })

  it('moves the up arrow below an offset and paints the area beside it', () => {
    expect((ipsScrollbarSx(theme) as Rules)[UP].height).toBeUndefined()

    const sx = ipsScrollbarSx(theme, {
      trackOffsetTop: 40,
      offsetFill: 'rgb(1, 2, 3)',
      offsetBorder: 'rgb(4, 5, 6)',
    }) as Rules
    expect(sx[UP].height).toBe(40 + IPS_SCROLLBAR_SIZE)
    expect(sx[UP].backgroundImage).toContain('rgb(1, 2, 3) 0 39px')
    expect(sx[UP].backgroundImage).toContain('rgb(4, 5, 6) 39px 40px')
    expect(sx[UP].backgroundPosition).toMatch(/^center 42\.5px/)
  })

  it('exposes the same rules as global styles for every element', () => {
    const global = ipsGlobalScrollbarStyles(theme) as Rules
    expect(global['*::-webkit-scrollbar-thumb'].backgroundColor).toBe(grey400)
    expect(global['@supports not selector(::-webkit-scrollbar)']).toEqual({
      '*': { scrollbarWidth: 'thin', scrollbarColor: `${grey400} transparent` },
    })
  })
})
