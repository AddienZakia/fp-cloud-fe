'use client';

import { cn, getFieldErrorMessage } from '@/lib/utils';
import { Eye, EyeOff } from 'lucide-react';
import * as React from 'react';
import { type RegisterOptions, useFormContext } from 'react-hook-form';
import Typography from '../Typography';

export interface InputProps extends React.ComponentProps<'input'> {
  id: string;
  validation?: RegisterOptions;
  label?: string;
  helperText?: string;
  showCharCount?: boolean;
  maxChars?: number;
  sizes?: 'sm' | 'lg';
  prefix?: string;
  suffix?: string;
  leftIcon?: React.ElementType;
  rightIcon?: React.ElementType;
  labelClassName?: string;
}

function Input({
  id,
  validation,
  label,
  helperText,
  showCharCount = false,
  maxChars,
  sizes = 'lg',
  prefix,
  suffix,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  labelClassName,
  className,
  disabled,
  readOnly,
  type = 'text',
  onChange,
  ...props
}: InputProps) {
  const formContext = useFormContext();
  const [showPassword, setShowPassword] = React.useState(false);
  const [localValue, setLocalValue] = React.useState(
    String(props.defaultValue ?? props.value ?? ''),
  );

  const formErrorMessage = getFieldErrorMessage(
    formContext?.formState.errors,
    id,
  );
  const watchedValue = formContext ? formContext.watch(id) : undefined;
  const currentValue =
    watchedValue !== undefined ? String(watchedValue ?? '') : localValue;

  const hasValue = currentValue.length > 0;
  const isOverMax = maxChars !== undefined && currentValue.length > maxChars;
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
            className={cn(
              'text-gray-800',
              hasError && 'text-red-600',
              labelClassName,
            )}
          >
            {label}
            {props.required && <span className="ml-1 text-red-500">*</span>}
          </Typography>
        </label>
      )}

      <div className="relative flex w-full items-stretch">
        {prefix && (
          <span className="flex items-center rounded-l-md border border-r-0 border-border-default bg-surface-soft px-3 text-sm text-gray-600">
            {prefix}
          </span>
        )}

        <div className="relative w-full">
          {LeftIcon && (
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
              <LeftIcon className="size-4" />
            </div>
          )}

          <input
            {...registration}
            id={id}
            name={registration?.name ?? id}
            type={
              type === 'password' ? (showPassword ? 'text' : 'password') : type
            }
            disabled={disabled}
            readOnly={readOnly}
            onChange={(e) => {
              setLocalValue(e.target.value);
              registration?.onChange(e);
              onChange?.(e);
            }}
            className={cn(
              'font-Lora w-full rounded-md border border-border-default bg-surface-card text-base text-gray-900 placeholder:text-gray-400 transition-colors outline-none',
              sizes === 'lg' ? 'px-6 py-3' : 'px-3 py-2',
              LeftIcon && 'pl-9',
              (RightIcon || type === 'password') && 'pr-9',
              prefix && 'rounded-l-none',
              suffix && 'rounded-r-none',
              (disabled || readOnly) &&
                'cursor-not-allowed bg-surface-field text-gray-400',
              'focus:border-2 focus:border-black-100',
              hasValue && !hasError && 'border-2 border-black-200',
              hasError && 'border-2 border-red-500 focus:border-red-500',
              className,
            )}
            {...props}
          />

          {RightIcon && type !== 'password' && (
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500">
              <RightIcon className="size-4" />
            </div>
          )}

          {type === 'password' && (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? (
                <Eye className="size-4" />
              ) : (
                <EyeOff className="size-4" />
              )}
            </button>
          )}
        </div>

        {suffix && (
          <span className="flex items-center rounded-r-md border border-l-0 border-border-default bg-surface-soft px-3 text-sm text-gray-600">
            {suffix}
          </span>
        )}
      </div>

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
              {currentValue.length} / {maxChars}
            </Typography>
          )}
        </div>
      )}
    </div>
  );
}

export { Input };
