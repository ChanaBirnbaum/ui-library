import type { Theme } from '@mui/material/styles';

/** Thickness of the IPS scrollbar (vertical width / horizontal height), px. */
export const IPS_SCROLLBAR_SIZE = 8;

/** Arrow triangle depth (px) inside the 8px arrow button; its base is twice that. */
const ARROW_DEPTH = 3;

export interface IpsScrollbarOptions {
  /**
   * Start the vertical bar's arrow + track this many px from the top, so it
   * runs beside the scrolling content only — e.g. under a sticky table
   * header. Chrome / Edge / Safari only; Firefox has no control over this.
   */
  trackOffsetTop?: number;
  /** Paints the bar's area beside that offset (e.g. the header background), so it reads as part of the header. */
  offsetFill?: string;
  /** A 1px line at the bottom of the offset area (e.g. the header's bottom border). */
  offsetBorder?: string;
}

type ArrowDirection = 'up' | 'down' | 'left' | 'right';

/**
 * A solid triangle drawn with a conic gradient: the apex sits on one edge of
 * the background box and a 90° wedge opens towards the opposite edge.
 */
const arrowImage = (direction: ArrowDirection, color: string) => {
  const geometry: Record<ArrowDirection, string> = {
    up: 'from 135deg at 50% 0',
    down: 'from 315deg at 50% 100%',
    left: 'from 45deg at 0 50%',
    right: 'from 225deg at 100% 50%',
  };
  return `conic-gradient(${geometry[direction]}, ${color} 90deg, transparent 0)`;
};

const arrowSize = (direction: ArrowDirection) =>
  direction === 'up' || direction === 'down'
    ? `100% ${ARROW_DEPTH}px`
    : `${ARROW_DEPTH}px 100%`;

/**
 * The IPS scrollbar — one look for every scroll area in every system.
 *
 * Use it on any element that scrolls:
 *
 * ```tsx
 * <Box sx={[{ overflow: 'auto', maxHeight: 300 }, ipsScrollbarSx]} />
 * <Box sx={(theme) => ({ overflow: 'auto', ...ipsScrollbarSx(theme) })} />
 * ```
 *
 * The IPS theme already applies it globally (every scrolling element in the
 * page) and to MUI's own scroll surfaces, so most areas need nothing extra.
 *
 * 8px bar with arrow buttons at both ends; thumb and arrows grey-400
 * (grey-500 on hover), dark enough to read as an active control.
 *
 * Chrome/Edge/Safari are styled through `::-webkit-scrollbar`. Firefox only
 * understands the standard `scrollbar-width` / `scrollbar-color` pair (and
 * keeps its own arrows) — but Chromium 121+ ignores the webkit
 * pseudo-elements as soon as those are set, so they are scoped to browsers
 * without `::-webkit-scrollbar` support.
 */
export const ipsScrollbarSx = (theme: Theme, options: IpsScrollbarOptions = {}) => {
  const thumb = theme.palette.grey[400];
  const thumbHover = theme.palette.grey[500];
  const { trackOffsetTop = 0, offsetFill, offsetBorder } = options;

  const arrows: Record<string, object> = {};
  const buttons: [ArrowDirection, string][] = [
    ['up', 'vertical:decrement'],
    ['down', 'vertical:increment'],
    ['left', 'horizontal:decrement'],
    ['right', 'horizontal:increment'],
  ];
  for (const [direction, part] of buttons) {
    const selector = `&::-webkit-scrollbar-button:single-button:${part}`;
    arrows[selector] = {
      backgroundImage: arrowImage(direction, thumb),
      backgroundSize: arrowSize(direction),
    };
    arrows[`${selector}:hover`] = {
      backgroundImage: arrowImage(direction, thumbHover),
    };
  }

  // With an offset, the up button grows to cover it: its top part carries the
  // fill (so the bar beside a header looks like the header) and the arrow sits
  // right below it, where the scrolling content starts.
  if (trackOffsetTop > 0) {
    const selector = '&::-webkit-scrollbar-button:single-button:vertical:decrement';
    const fillLayer = (() => {
      if (!offsetFill && !offsetBorder) return null;
      const fill = offsetFill ?? 'transparent';
      const line = offsetBorder ?? fill;
      return `linear-gradient(to bottom, ${fill} 0 ${trackOffsetTop - 1}px, ${line} ${
        trackOffsetTop - 1
      }px ${trackOffsetTop}px, transparent ${trackOffsetTop}px)`;
    })();
    const arrowTop = trackOffsetTop + (IPS_SCROLLBAR_SIZE - ARROW_DEPTH) / 2;
    const withFill = (color: string) =>
      [arrowImage('up', color), fillLayer].filter(Boolean).join(', ');
    arrows[selector] = {
      height: trackOffsetTop + IPS_SCROLLBAR_SIZE,
      backgroundImage: withFill(thumb),
      backgroundSize: fillLayer ? `100% ${ARROW_DEPTH}px, 100% 100%` : `100% ${ARROW_DEPTH}px`,
      backgroundPosition: fillLayer ? `center ${arrowTop}px, 0 0` : `center ${arrowTop}px`,
    };
    arrows[`${selector}:hover`] = { backgroundImage: withFill(thumbHover) };
  }

  return {
    '@supports not selector(::-webkit-scrollbar)': {
      scrollbarWidth: 'thin',
      scrollbarColor: `${thumb} transparent`,
    },
    '&::-webkit-scrollbar': {
      width: IPS_SCROLLBAR_SIZE,
      height: IPS_SCROLLBAR_SIZE,
    },
    '&::-webkit-scrollbar-track': {
      backgroundColor: 'transparent',
    },
    '&::-webkit-scrollbar-corner': {
      backgroundColor: 'transparent',
    },
    '&::-webkit-scrollbar-thumb': {
      backgroundColor: thumb,
      // px, not a spacing unit: sx multiplies a bare `borderRadius` number by
      // theme.shape.borderRadius, which would round the bar off entirely.
      borderRadius: `${IPS_SCROLLBAR_SIZE / 2}px`,
    },
    '&::-webkit-scrollbar-thumb:hover': {
      backgroundColor: thumbHover,
    },
    // Arrow buttons at both ends (only the single-button pair; the
    // double-button variants stay unsized and so never render).
    '&::-webkit-scrollbar-button:single-button': {
      display: 'block',
      backgroundColor: 'transparent',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
    },
    '&::-webkit-scrollbar-button:single-button:vertical': {
      height: IPS_SCROLLBAR_SIZE,
    },
    '&::-webkit-scrollbar-button:single-button:horizontal': {
      width: IPS_SCROLLBAR_SIZE,
    },
    ...arrows,
  };
};

/**
 * The same scrollbar as page-wide global styles: every scrolling element in
 * the app gets it. Applied by the IPS theme (MuiCssBaseline), so any app that
 * renders `<CssBaseline />` under `ipsTheme` is covered; for other setups use
 * `<GlobalStyles styles={ipsGlobalScrollbarStyles} />`.
 */
export const ipsGlobalScrollbarStyles = (theme: Theme) => {
  const sx = ipsScrollbarSx(theme);
  const global: Record<string, object> = {};
  for (const [key, value] of Object.entries(sx)) {
    if (key.startsWith('&')) {
      global[`*${key.slice(1)}`] = value as object;
    } else {
      // The Firefox-only @supports block.
      global[key] = { '*': value };
    }
  }
  return global;
};
