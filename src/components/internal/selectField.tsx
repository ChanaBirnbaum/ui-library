import React from 'react'

/**
 * Shared by IpsSelect and IpsAutocomplete: Figma Design System › "Filterable Dropdown" (node 0:12274).
 *
 * default - forms: label above, 48px tall, 288px wide.
 * small   - forms: as default, 140px wide.
 * toolbar - a filter in an inner screen's toolbar, by the search: 40px tall, 240px wide, 14px text, the label
 *           inside the field before the value ("סוג: בחירה").
 *
 * Side paddings and the icon position are physical (left/right), as MUI's own: the RTL stylis plugin flips them.
 */
export type SelectFieldSize = 'default' | 'small' | 'toolbar'

export const SELECT_FIELD_SIZES: Record<
  SelectFieldSize,
  { width: string; height: number; padX: number; icon: number; fontSize: string }
> = {
  default: { width: '288px', height: 48, padX: 16, icon: 24, fontSize: '1rem' },
  small: { width: '140px', height: 48, padX: 16, icon: 24, fontSize: '1rem' },
  toolbar: { width: '240px', height: 40, padX: 12, icon: 20, fontSize: '0.875rem' },
}

/** Gap between the value and the chevron (and between the end icons). */
export const SELECT_ICON_GAP_PX = 8

/** Figma chevron (outline). MUI passes its icon classes (placement, and the turn while open). */
export const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
)
