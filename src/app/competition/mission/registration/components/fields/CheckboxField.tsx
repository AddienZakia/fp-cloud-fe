'use client';

import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface CheckboxFieldProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
}

export function CheckboxField({
  id,
  label,
  checked,
  onChange,
  error,
}: CheckboxFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="flex cursor-pointer items-start gap-3 select-none"
      >
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="peer sr-only"
        />
        <span
          className={cn(
            'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#F26B1D]',
            checked
              ? 'border-[#F26B1D] bg-[#F26B1D] text-white'
              : 'border-[#D1D5DB] bg-white text-transparent',
          )}
          aria-hidden="true"
        >
          <Check className="h-3.5 w-3.5 stroke-[3]" />
        </span>
        <span className="text-[12px] leading-relaxed text-[#525252]">
          {label}
        </span>
      </label>
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-[12px] font-medium text-[#DC2626]"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
