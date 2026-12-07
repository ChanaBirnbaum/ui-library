import React, { forwardRef, useId, type ChangeEvent } from 'react'
import FormControlLabel from '@mui/material/FormControlLabel'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import { styled } from '@mui/material/styles'
import type { IpsRadioGroupOption, IpsRadioGroupProps } from './IpsRadioGroup.types'

// Single choice between a few options, for desktop: the MUI-based counterpart of IpsRadioGroupMobile, with the same API.
// Without descriptions the options sit in one wrapping row. When any option has a description, every option gets its
// own row: a title and, under it, what choosing it means. variant="cards" shows every option as a bordered card that is
// clickable as a whole (e.g. choosing one of several records). Keyboard arrows move between the options and check them,
// as in any radio group.
//
// Figma Design System › "Radio Button" (node 0:12697):
// - "Radio Button_Text": the 24px radio and a 16px regular text.primary label, 4px apart.
// - "Text card with Radio Button": 1px primary border, 8px corners, 16px padding, the radio in the top corner and a
//   centred bold blue title over regular body text (16px / 1.25, 4px apart). The checked card has a #F6F9FC
//   background (no token: palette.secondary-25, #F7FAFC). Figma draws it 288px wide; here cards fill a responsive
//   grid, side by side when there is room and one per row when there is not.

const DESCRIPTION_FONT_SIZE_PX = 14
const DESCRIPTION_LINE_HEIGHT_PX = 18
const STACKED_ROW_GAP_PX = 16
const ROW_COLUMN_GAP_PX = 24
const ROW_ROW_GAP_PX = 8
const CARDS_GAP_PX = 16
const CARD_MIN_WIDTH_PX = 240
const CARD_PADDING_PX = 16
const CARD_RADIUS_PX = 8
const RADIO_LABEL_GAP_PX = 4
const RADIO_TEXT_GAP_PX = 12

const Root = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
})

const GroupLabel = styled('span')(({ theme }) => ({
  marginBottom: 4,
  fontSize: '0.875rem',
  color: theme.palette.text.secondary,
}))

const OptionText = styled('span', {
  shouldForwardProp: (prop) => prop !== 'isCard',
})<{ isCard: boolean }>(({ isCard }) => ({
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
  overflowWrap: 'anywhere',
  ...(isCard && { gap: 4, textAlign: 'center', lineHeight: 1.25 }),
}))

const OptionTitle = styled('span', {
  shouldForwardProp: (prop) => prop !== 'isStacked' && prop !== 'isCard',
})<{ isStacked: boolean; isCard: boolean }>(({ theme, isStacked, isCard }) => ({
  fontWeight: isCard ? 700 : isStacked ? theme.typography.fontWeightMedium : undefined,
  color: isCard ? theme.custom?.tokens?.palette.primary.light ?? theme.palette.primary.main : undefined,
}))

const OptionDescription = styled('span', {
  shouldForwardProp: (prop) => prop !== 'isDisabled' && prop !== 'isCard',
})<{ isDisabled: boolean; isCard: boolean }>(({ theme, isDisabled, isCard }) =>
  isCard
    ? { color: theme.palette.text.primary }
    : {
        fontSize: DESCRIPTION_FONT_SIZE_PX,
        lineHeight: `${DESCRIPTION_LINE_HEIGHT_PX}px`,
        color: isDisabled ? theme.palette.text.disabled : theme.palette.text.secondary,
      },
)

export const IpsRadioGroup = forwardRef<HTMLDivElement, IpsRadioGroupProps>((props, ref) => {
  const {
    options,
    value,
    onChange,
    variant = 'list',
    label,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    'aria-describedby': ariaDescribedBy,
    name,
    disabled = false,
    className,
  } = props

  const generatedId = useId()
  const labelId = `${generatedId}-label`
  const isCards = variant === 'cards'
  const isStacked = isCards || options.some((option) => Boolean(option.description))
  const rootClassName = ['ips-radio-group', className].filter(Boolean).join(' ')

  // RadioGroup works with strings; the consumer gets back the option's original value
  const handleChange = (_event: ChangeEvent<HTMLInputElement>, selectedValue: string) => {
    const selectedOption = options.find((option) => String(option.value) === selectedValue)
    if (selectedOption) {
      onChange?.(selectedOption.value)
    }
  }

  const renderOption = (option: IpsRadioGroupOption, index: number) => {
    const isChecked = value !== null && String(option.value) === String(value)
    const optionId = `${generatedId}-option-${index}`
    // With a description, the name is the title only and the description is read after it
    const titleId = option.description ? `${optionId}-title` : undefined
    const descriptionId = option.description ? `${optionId}-description` : undefined

    return (
      <FormControlLabel
        key={option.value}
        className={isChecked ? 'ips-radio-group-option ips-radio-group-option-checked' : 'ips-radio-group-option'}
        value={String(option.value)}
        disabled={disabled}
        control={
          <Radio
            inputProps={{ 'aria-labelledby': titleId, 'aria-describedby': descriptionId }}
            // No padding: the 24px radio sits right by its label (Figma: 4px) or the title's first line
            disableRipple={isCards}
            sx={{ p: 0, flexShrink: 0, ...(isCards && { alignSelf: 'flex-start', '&:hover': { backgroundColor: 'transparent' } }) }}
          />
        }
        label={
          <OptionText isCard={isCards}>
            <OptionTitle id={titleId} isStacked={isStacked} isCard={isCards}>
              {option.label}
            </OptionTitle>
            {option.description && (
              <OptionDescription id={descriptionId} isDisabled={disabled} isCard={isCards}>
                {option.description}
              </OptionDescription>
            )}
          </OptionText>
        }
        sx={(theme) => {
          const t = theme.custom?.tokens
          const primary = t?.palette.primary.light ?? theme.palette.primary.main
          const selectedBg = t?.palette.secondary['25'] ?? '#f6f9fc'
          return {
            m: 0,
            maxWidth: '100%',
            gap: `${RADIO_LABEL_GAP_PX}px`,
            ...(isStacked && { alignItems: 'flex-start', gap: `${RADIO_TEXT_GAP_PX}px` }),
            ...(isCards && {
              flexDirection: 'column',
              alignItems: 'stretch',
              gap: 0,
              width: '100%',
              minWidth: 0,
              boxSizing: 'border-box',
              p: `${CARD_PADDING_PX}px`,
              border: `1px solid ${primary}`,
              borderRadius: `${t ? t.radius.base : `${CARD_RADIUS_PX}px`}`,
              backgroundColor: isChecked ? selectedBg : theme.palette.background.paper,
              transition: theme.transitions.create('background-color'),
              '&:hover': { backgroundColor: disabled ? undefined : selectedBg },
              '& .MuiRadio-root.Mui-focusVisible': { outline: `2px solid ${primary}`, outlineOffset: 2, borderRadius: '50%' },
              '&.Mui-disabled': { opacity: 0.5, cursor: 'default' },
            }),
            '& .MuiFormControlLabel-label': {
              flex: isStacked ? 1 : undefined,
              minWidth: 0,
              fontSize: t?.['font-size'].md ?? '1rem',
              lineHeight: isCards ? 1.25 : 1.5,
              color: theme.palette.text.primary,
              '&.Mui-disabled': { color: theme.palette.text.disabled },
            },
          }
        }}
      />
    )
  }

  return (
    <Root ref={ref} className={rootClassName}>
      {label && <GroupLabel id={labelId}>{label}</GroupLabel>}
      <RadioGroup
        name={name}
        row={!isStacked}
        value={value === null ? '' : String(value)}
        onChange={handleChange}
        aria-labelledby={label ? labelId : ariaLabelledBy}
        aria-label={label || ariaLabelledBy ? undefined : ariaLabel}
        aria-describedby={ariaDescribedBy}
        sx={
          isCards
            ? {
                display: 'grid',
                gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${CARD_MIN_WIDTH_PX}px), 1fr))`,
                gap: `${CARDS_GAP_PX}px`,
              }
            : isStacked
              ? { gap: `${STACKED_ROW_GAP_PX}px` }
              : { columnGap: `${ROW_COLUMN_GAP_PX}px`, rowGap: `${ROW_ROW_GAP_PX}px` }
        }
      >
        {options.map(renderOption)}
      </RadioGroup>
    </Root>
  )
})

IpsRadioGroup.displayName = 'IpsRadioGroup'

export default IpsRadioGroup
