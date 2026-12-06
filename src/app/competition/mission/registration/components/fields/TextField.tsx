'use client';

import { cn } from '@/lib/utils';

interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'email' | 'tel';
  inputMode?: 'text' | 'numeric' | 'tel' | 'email';
  maxLength?: number;
  error?: string;
  autoComplete?: string;
}

export function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  inputMode = 'text',
  maxLength,
  error,
  autoComplete,
}: TextFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[12px] font-semibold text-[#141414]"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        maxLength={maxLength}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          'w-full rounded-[14px] border bg-[#F7F7F8] px-4 py-3 text-[14px] text-[#141414] transition-colors placeholder:text-[#9CA3AF] focus:bg-white focus:outline-none focus:ring-2',
          error
            ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/15'
            : 'border-[#E6E5E1] focus:border-[#F26B1D] focus:ring-[#F26B1D]/15',
        )}
      />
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
