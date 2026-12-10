import React, { forwardRef, useId, useState } from 'react';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import Box from '@mui/material/Box';
import type { IpsTextAreaProps } from './IpsTextArea.types';
import { FIELD_LABEL_CLASS, FIELD_LABEL_SX } from '../internal/fieldLabel';
import { AlertCircleIcon } from '../internal/AlertCircleIcon';

export const IpsTextArea = forwardRef<HTMLTextAreaElement, IpsTextAreaProps>(
  (props, ref) => {
    const {
      rows = 4,
      maxLength,
      className,
      helperText,
      defaultValue,
      value,
      onChange,
      label,
      required,
      error,
      wide,
      id: idProp,
      ...rest
    } = props;

    const generatedId = useId();
    const inputId = idProp ?? generatedId;

    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = useState<string>(() => (defaultValue as string) ?? '');
    const currentValue = (isControlled ? (value as string) : internalValue) ?? '';

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      let next = e.currentTarget.value;
      if (maxLength !== undefined && next.length > maxLength) {
        next = next.slice(0, maxLength);
        (e.target as HTMLInputElement).value = next;
      }
      if (!isControlled) setInternalValue(next);
      if (onChange) onChange(e as any);
    };

    const counter = maxLength ? `${currentValue.length}/${maxLength}` : null;

    const helperNode = helperText || counter ? (
      <Box
        component="span"
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}
      >
        <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          {error && helperText && <AlertCircleIcon />}
          {helperText}
        </Box>
        {counter ? (
          // Colour from the theme (MuiTextField › .ips-textarea-counter); text.secondary without it.
          <Box component="span" className="ips-textarea-counter" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
            {counter}
          </Box>
        ) : null}
      </Box>
    ) : undefined;

    return (
      <Box className={className} sx={wide ? { width: '584px' } : undefined}>
        {label != null && (
          <FormLabel
            htmlFor={inputId}
            required={required}
            className={FIELD_LABEL_CLASS}
            sx={FIELD_LABEL_SX}
          >
            {label}
          </FormLabel>
        )}
        <TextField
          {...rest}
          id={inputId}
          label={undefined}
          required={required}
          error={error}
          multiline
          minRows={rows}
          defaultValue={defaultValue}
          slotProps={{ input: { ref: ref as any } }}
          className="ips-textarea"
          sx={wide ? { width: '584px' } : undefined}
          helperText={helperNode}
          onChange={handleChange}
        />
      </Box>
    );
  }
);

IpsTextArea.displayName = 'IpsTextArea';

export default IpsTextArea;
