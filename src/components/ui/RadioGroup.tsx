'use client';

import { cn } from '@/lib/utils';
import type { RadioGroupProps } from '@/types/components/RadioGroup';
import { useFormContext } from 'react-hook-form';
import Typography from '../Typography';

export function RadioGroup({
  id,
  label,
  options,
  required,
  className,
}: RadioGroupProps) {
  const formContext = useFormContext();
  const error = formContext ? formContext.formState.errors[id] : undefined;
  const registration = formContext
    ? formContext.register(id, { required })
    : null;

  return (
    <div className={cn('w-full space-y-2', className)}>
      {label && (
        <Typography
          as="span"
          variant="bs"
          weight="semibold"
          className="block text-gray-800"
        >
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </Typography>
      )}

      <div className="flex flex-wrap gap-6">
        {options.map((option) => (
          <label
            key={option.value}
            className="font-Lora flex cursor-pointer items-center gap-2"
          >
            <input
              type="radio"
              value={option.value}
              name={registration?.name ?? id}
              {...registration}
              className="h-4 w-4 border-border-default text-green-200 focus:ring-green-200"
            />
            <span className="text-sm text-gray-700">{option.label}</span>
          </label>
        ))}
      </div>

      {error && (
        <Typography variant="c" className="text-red-600">
          {error.message?.toString()}
        </Typography>
      )}
    </div>
  );
}
