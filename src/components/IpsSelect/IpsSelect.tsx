import React, { forwardRef, useId } from 'react';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import InputAdornment from '@mui/material/InputAdornment';
import type { SxProps, Theme } from '@mui/material/styles';
import { groupOptions } from '../internal/optionGroups';
import { FIELD_LABEL_CLASS, FIELD_LABEL_SX } from '../internal/fieldLabel';
import { AlertCircleIcon } from '../internal/AlertCircleIcon';
import { ChevronDownIcon, SELECT_FIELD_SIZES, SELECT_ICON_GAP_PX } from '../internal/selectField';
import type { IpsSelectOption, IpsSelectProps, IpsSelectSize } from './IpsSelect.types';

/**
 * Figma Design System › "Filterable Dropdown" (node 0:12274), the same field as "Input":
 * label above (Body/B14, gray, red asterisk), 8px corners, a 24px chevron at the end 8px from the text
 * (pointing up while open), gray placeholder, borders from the theme's MuiOutlinedInput overrides
 * (gray-1 / hover text.primary / focused 2px primary / error / disabled gray-2 on gray-3).
 * Typing to filter is IpsAutocomplete's job; this stays a plain select. Sizes and chevron: ../internal/selectField.
 */
const fieldSx = (size: IpsSelectSize, fullWidth: boolean): SxProps<Theme> => (theme) => {
  const s = SELECT_FIELD_SIZES[size];
  const t = theme.custom?.tokens;
  const gray1 = t?.palette.neutral['gray-1'] ?? theme.palette.text.secondary;
  return {
    width: fullWidth ? '100%' : s.width,
    maxWidth: '100%',
    minWidth: 0,
    '& .MuiOutlinedInput-root': {
      height: s.height,
      fontSize: s.fontSize,
      borderRadius: t?.field.radius ?? '8px',
      paddingLeft: `${s.padX}px`,
      gap: `${SELECT_ICON_GAP_PX}px`,
    },
    '& .MuiSelect-select': {
      // The value: one line, cut with an ellipsis; room at the end for the chevron
      padding: 0,
      paddingRight: `${s.padX + s.icon + SELECT_ICON_GAP_PX}px !important`,
      minHeight: 0,
      height: 'auto',
      lineHeight: 1.25,
      display: 'flex',
      alignItems: 'center',
      minWidth: 0,
    },
    '& .MuiSelect-icon': {
      width: s.icon,
      height: s.icon,
      top: `calc(50% - ${s.icon / 2}px)`,
      right: s.padX,
      color: theme.palette.text.primary,
      transition: theme.transitions.create('transform', { duration: theme.transitions.duration.shortest }),
    },
    '& .Mui-disabled .MuiSelect-icon, & .MuiSelect-icon.Mui-disabled': { color: gray1 },
    '& .ips-select-placeholder': { color: gray1 },
    '& .MuiInputAdornment-root': { margin: 0, height: 'auto', maxHeight: 'none', color: gray1, fontSize: s.fontSize },
    '& .MuiInputAdornment-root .MuiTypography-root': { fontSize: s.fontSize, color: gray1, lineHeight: 1.25 },
    // Help text lines up with the field edge, right under it
    '& .MuiFormHelperText-root': { marginInline: 0 },
    '& .MuiFormHelperText-root.Mui-error': { marginTop: 0 },
  };
};

export const IpsSelect = forwardRef<HTMLSelectElement, IpsSelectProps>(
  (props, ref) => {
    const {
      options = [],
      value,
      onChange,
      label,
      readOnly = false,
      placeholder,
      error = false,
      helperText,
      multiple = false,
      disabled = false,
      className,
      size = 'default',
      fullWidth = false,
      required,
      sx,
      ...rest
    } = props;

    const generatedId = useId();
    const labelId = `${generatedId}-label`;
    const isToolbar = size === 'toolbar';
    const rootClass = ['ips-select', `ips-select--${size}`, className].filter(Boolean).join(' ');

    // Select-specific sx overrides for readOnly mode
    const selectSx = readOnly
      ? {
          pointerEvents: 'none',
          '& .MuiSelect-icon': {
            display: 'none',
          },
        }
      : {};

    const handleChange = (event: any) => {
      if (onChange && !readOnly) {
        onChange(event.target.value);
      }
    };

    const renderOption = (option: IpsSelectOption) => (
      <MenuItem key={option.value} value={option.value}>
        {multiple ? (
          <>
            <Checkbox
              checked={
                Array.isArray(value)
                  ? (value as (string | number)[]).includes(option.value)
                  : value === option.value
              }
            />
            <ListItemText primary={option.label} />
          </>
        ) : (
          option.label
        )}
      </MenuItem>
    );

    // Select does not accept fragments, so groups become a flat list: a subheader, then its items
    const menuItems = groupOptions(options).flatMap((section) => {
      const items = section.options.map(renderOption);
      if (section.group === null) {
        return items;
      }
      return [
        <ListSubheader key={`group-${section.group}`} className="ips-select-group">
          {section.group}
        </ListSubheader>,
        ...items,
      ];
    });

    const placeholderNode = placeholder ? <span className="ips-select-placeholder">{placeholder}</span> : '';

    const resolvedHelperText =
      error && helperText ? (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <AlertCircleIcon />
          {helperText}
        </span>
      ) : (
        helperText
      );

    return (
      <FormControl
        className={rootClass}
        error={error}
        disabled={disabled || readOnly}
        required={required}
        sx={[fieldSx(size, fullWidth), ...(Array.isArray(sx) ? sx : [sx])] as SxProps<Theme>}
      >
        {/* Form sizes: the label above the field, as IpsTextField. Toolbar: inside the field, before the value */}
        {label && !isToolbar && (
          <FormLabel id={labelId} className={FIELD_LABEL_CLASS} sx={FIELD_LABEL_SX}>
            {label}
          </FormLabel>
        )}
        <Select
          ref={ref}
          value={value ?? (multiple ? [] : '')}
          onChange={handleChange}
          multiple={multiple}
          displayEmpty
          labelId={label ? labelId : undefined}
          IconComponent={ChevronDownIcon}
          startAdornment={
            label && isToolbar ? (
              <InputAdornment position="start" id={labelId} className="ips-select-inline-label">
                {label}
              </InputAdornment>
            ) : undefined
          }
          MenuProps={{ slotProps: { paper: { sx: { maxWidth: 'calc(100vw - 32px)' } } } }}
          renderValue={(selected: any) => {
            if (multiple && Array.isArray(selected)) {
              if (selected.length === 0) {
                return placeholderNode;
              }
              return selected
                .map((val) => options.find((opt) => opt.value === val)?.label || val)
                .join(', ');
            } else if (selected === '' || selected === undefined) {
              return placeholderNode;
            }
            return options.find((opt) => opt.value === selected)?.label || selected;
          }}
          sx={selectSx}
          {...rest}
        >
          {menuItems}
        </Select>
        {helperText && <FormHelperText>{resolvedHelperText}</FormHelperText>}
      </FormControl>
    );
  }
);

IpsSelect.displayName = 'IpsSelect';

export default IpsSelect;
