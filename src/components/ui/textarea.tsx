'use client';

import { cn, getFieldErrorMessage } from '@/lib/utils';
import type { TextareaProps } from '@/types/components/TextArea';
import * as React from 'react';
import { useFormContext } from 'react-hook-form';
import Typography from '../Typography';

function Textarea({
  id,
  validation,
  label,
  className,
  helperText,
  showCharCount = false,
  maxChars,
  disabled,
  onChange,
  ...props
}: TextareaProps) {
  const formContext = useFormContext();
  const [character, setCharacter] = React.useState('');

  const formErrorMessage = getFieldErrorMessage(
    formContext?.formState.errors,
    id,
  );
  const isOverMax = maxChars !== undefined && character.length > maxChars;
  const hasError = Boolean(formErrorMessage) || isOverMax;

  const registration = formContext
    ? formContext.register(id, validation)
    : null;

  return (
    <div className="w-full space-y-2">
      {label && (
        <label htmlFor={id} className="block">
          <Typography
            as="span"
            variant="bs"
            weight="semibold"
            className={cn('text-gray-800', hasError && 'text-red-600')}
          >
            {label}
            {props.required && <span className="ml-1 text-red-500">*</span>}
          </Typography>
        </label>
      )}

      <textarea
        {...registration}
        id={id}
        name={registration?.name ?? id}
        data-slot="textarea"
        className={cn(
          'font-Lora flex field-sizing-content min-h-20 w-full rounded-md border border-border-default bg-surface-card px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 transition-colors outline-none',
          'focus:border-2 focus:border-black-100',
          character.length > 0 && !hasError && 'border-2 border-black-200',
          hasError && 'border-2 border-red-500 focus:border-red-500',
          disabled && 'cursor-not-allowed bg-surface-field text-gray-400',
          className,
        )}
        onChange={(e) => {
          setCharacter(e.target.value);
          registration?.onChange(e);
          onChange?.(e);
        }}
        disabled={disabled}
        {...props}
      />

      {(helperText || showCharCount || formErrorMessage) && (
        <div className="flex items-center justify-between gap-2">
          <Typography
            variant="c"
            className={cn(hasError ? 'text-red-600' : 'text-gray-500')}
          >
            {formErrorMessage || helperText}
          </Typography>
          {showCharCount && maxChars !== undefined && (
            <Typography
              variant="c"
              className={cn(isOverMax ? 'text-red-600' : 'text-gray-500')}
            >
              {character.length} / {maxChars}
            </Typography>
          )}
        </div>
      )}
    </div>
  );
}

export { Textarea };
