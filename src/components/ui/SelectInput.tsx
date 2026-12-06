'use client';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn, getFieldErrorMessage } from '@/lib/utils';
import type { SelectInputProps } from '@/types/components/SelectInput';
import * as React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import Typography from '../Typography';

function SelectInput({
  id,
  validation,
  label,
  helperText,
  placeholder = 'Select an option',
  options,
  disabled,
  className,
  required,
  groupLabel,
  size = 'lg',
  value,
  defaultValue,
  onChange,
}: SelectInputProps) {
  const formContext = useFormContext();
  const [localValue, setLocalValue] = React.useState(defaultValue ?? '');

  const formErrorMessage = getFieldErrorMessage(
    formContext?.formState.errors,
    id,
  );
  const hasError = Boolean(formErrorMessage);

  const renderSelect = (
    currentValue: string | undefined,
    handleValueChange: (val: string) => void,
  ) => (
    <Select
      onValueChange={handleValueChange}
      value={currentValue}
      disabled={disabled}
    >
      <SelectTrigger
        id={id}
        className={cn(
          'font-Lora h-auto w-full rounded-lg border border-border-default bg-surface-card text-base text-gray-900 data-placeholder:text-gray-400 focus:border-2 focus:border-black-100 focus:ring-0',
          size === 'lg' ? 'px-6 py-5' : 'px-3 py-2',
          Boolean(currentValue) && !hasError && 'border-2 border-black-200',
          hasError && 'border-2 border-red-500',
          className,
        )}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="rounded-md border border-border-subtle bg-surface-card shadow-lg">
        {groupLabel ? (
          <SelectGroup>
            <SelectLabel className="font-Lora text-gray-500">
              {groupLabel}
            </SelectLabel>
            {options.map((option) => (
              <SelectItem
                key={option.value}
                value={option.value}
                className="font-Lora cursor-pointer"
              >
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        ) : (
          options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="font-Lora cursor-pointer"
            >
              {option.label}
            </SelectItem>
          ))
        )}
      </SelectContent>
    </Select>
  );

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
            {required && <span className="ml-1 text-red-500">*</span>}
          </Typography>
        </label>
      )}

      {formContext ? (
        <Controller
          name={id}
          control={formContext.control}
          defaultValue={defaultValue}
          rules={validation}
          render={({ field }) =>
            renderSelect(field.value, (val) => {
              field.onChange(val);
              onChange?.(val);
            })
          }
        />
      ) : (
        renderSelect(value ?? localValue, (val) => {
          setLocalValue(val);
          onChange?.(val);
        })
      )}

      {(helperText || formErrorMessage) && (
        <Typography
          variant="c"
          className={cn(hasError ? 'text-red-600' : 'text-gray-500')}
        >
          {formErrorMessage || helperText}
        </Typography>
      )}
    </div>
  );
}

export { SelectInput };
