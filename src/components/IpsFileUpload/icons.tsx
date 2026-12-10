import React from 'react'

/*
 * Icons of Figma Design System › "Files Upload" (nodes 0:12663, 0:12643), redrawn as outline SVGs:
 * the page exports them as raster images. All take their colour from `color` (currentColor).
 */

const outline = (size: number, strokeWidth: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
  style: { flexShrink: 0, display: 'block' },
})

/** Upload area: an 80px cloud with an arrow up through it. */
export const CloudUploadIcon = () => (
  <svg {...outline(80, 0.75)}>
    <path d="M7 18a4.6 4.4 0 0 1 0-9 5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7h-1" />
    <path d="M9 15l3-3 3 3" />
    <path d="M12 12v9" />
  </svg>
)

export const TrashIcon = () => (
  <svg {...outline(24, 1.5)}>
    <path d="M4 7h16" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12" />
    <path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
  </svg>
)

export const EyeIcon = () => (
  <svg {...outline(24, 1.5)}>
    <path d="M10 12a2 2 0 1 0 4 0 2 2 0 0 0-4 0" />
    <path d="M21 12c-2.4 4-5.4 6-9 6s-6.6-2-9-6c2.4-4 5.4-6 9-6s6.6 2 9 6" />
  </svg>
)

/** "Uploaded" state: a check in a circle (green). */
export const CheckCircleIcon = () => (
  <svg {...outline(24, 1.5)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9 12l2 2 4-4" />
  </svg>
)

/*
 * The extra sources under the upload area (camera, screenshot, scan): no Figma design yet, drawn in the
 * same 24px outline style as the icons above and shown as Link buttons.
 */
export const CameraIcon = () => (
  <svg {...outline(24, 1.5)}>
    <path d="M5 7h1a2 2 0 0 0 2-2 1 1 0 0 1 1-1h6a1 1 0 0 1 1 1 2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2" />
    <path d="M9 13a3 3 0 1 0 6 0 3 3 0 0 0-6 0" />
  </svg>
)

export const ScreenshotIcon = () => (
  <svg {...outline(24, 1.5)}>
    <path d="M7 19a2 2 0 0 1-2-2" />
    <path d="M5 13v-2" />
    <path d="M5 7a2 2 0 0 1 2-2" />
    <path d="M11 5h2" />
    <path d="M17 5a2 2 0 0 1 2 2" />
    <path d="M19 11v2" />
    <path d="M19 17v4" />
    <path d="M21 19h-4" />
    <path d="M13 19h-2" />
  </svg>
)

export const ScanIcon = () => (
  <svg {...outline(24, 1.5)}>
    <path d="M4 7V6a2 2 0 0 1 2-2h2" />
    <path d="M4 17v1a2 2 0 0 0 2 2h2" />
    <path d="M16 4h2a2 2 0 0 1 2 2v1" />
    <path d="M16 20h2a2 2 0 0 0 2-2v-1" />
    <path d="M5 12h14" />
  </svg>
)

export const CheckIcon = () => (
  <svg {...outline(24, 1.5)}>
    <path d="M5 12l5 5L20 7" />
  </svg>
)

export const CloseIcon = () => (
  <svg {...outline(24, 1.5)}>
    <path d="M18 6L6 18" />
    <path d="M6 6l12 12" />
  </svg>
)
