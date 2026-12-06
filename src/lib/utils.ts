import { type ClassValue, clsx } from 'clsx';
import { type FieldErrors, get } from 'react-hook-form';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Safely extract a string error message for a nested field path from react-hook-form errors.
 */
export function getFieldErrorMessage(
  errors: FieldErrors | undefined,
  id: string,
): string | undefined {
  if (!errors) return undefined;
  const fieldError = get(errors, id) as { message?: unknown } | undefined;
  return typeof fieldError?.message === 'string'
    ? fieldError.message
    : undefined;
}
