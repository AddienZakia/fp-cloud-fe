'use client';

import { cn, getFieldErrorMessage } from '@/lib/utils';
import type { FileUploadProps } from '@/types/components/FileUpload';
import { Camera, Upload, X } from 'lucide-react';
import * as React from 'react';
import { useFormContext } from 'react-hook-form';
import Typography from '../Typography';

const DEFAULT_HELPER_TEXT =
  'Ukuran file maksimal 3 MB dengan format JPG, JPEG, atau PNG.';
const MAX_FILE_SIZE_BYTES = 3 * 1024 * 1024;

function FileUpload({
  id,
  validation,
  label,
  helperText = DEFAULT_HELPER_TEXT,
  accept = '.png,.jpeg,.jpg',
  maxSize = MAX_FILE_SIZE_BYTES,
  variant = 'default',
  theme = 'omits',
  showPreview = true,
  className,
  labelClassName,
  disabled,
  placeholder = 'Upload disini',
  ...props
}: FileUploadProps) {
  const formContext = useFormContext();
  const formErrorMessage = getFieldErrorMessage(
    formContext?.formState.errors,
    id,
  );

  const [uploadStatus, setUploadStatus] = React.useState<
    'success' | 'error' | null
  >(null);
  const [fileName, setFileName] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [preview, setPreview] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const registration = formContext
    ? formContext.register(id, validation)
    : null;

  const resetFile = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    setUploadStatus(null);
    setFileName(null);
    setErrorMessage(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    formContext?.setValue(id, null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      resetFile();
      return;
    }

    if (file.size > maxSize) {
      setUploadStatus('error');
      setFileName(null);
      setPreview(null);
      setErrorMessage(
        `Ukuran file maksimal ${(maxSize / 1048576).toFixed(0)} MB.`,
      );
      formContext?.setValue(id, null);
      return;
    }

    setUploadStatus('success');
    setFileName(file.name);
    setErrorMessage(null);
    formContext?.setValue(id, file);

    if (file.type.startsWith('image/') && showPreview) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };

  const hasError = Boolean(formErrorMessage) || uploadStatus === 'error';

  if (variant === 'avatar') {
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

        <div className="flex flex-col items-start gap-3">
          <button
            type="button"
            disabled={disabled}
            onClick={() => !disabled && fileInputRef.current?.click()}
            className={cn(
              'relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border border-border-default bg-surface-field transition-colors',
              !disabled && 'cursor-pointer hover:bg-gray-200',
              hasError && 'border-2 border-red-500',
              disabled && 'cursor-not-allowed opacity-50',
            )}
          >
            {preview ? (
              <img
                src={preview}
                alt="Preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <Camera className="size-8 text-gray-400" />
            )}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={disabled}
              onClick={() => !disabled && fileInputRef.current?.click()}
              className="font-Lora inline-flex cursor-pointer items-center gap-2 rounded-md border border-border-default bg-surface-card px-4 py-2 text-sm text-gray-700 hover:bg-surface-soft disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Upload className="size-4" />
              {fileName ?? placeholder}
            </button>
            {fileName && !disabled && (
              <button
                type="button"
                onClick={resetFile}
                aria-label="Hapus file"
                className="rounded-md border border-border-default p-2 text-gray-500 hover:bg-surface-soft"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          <input
            {...registration}
            ref={fileInputRef}
            id={id}
            name={registration?.name ?? id}
            type="file"
            accept={accept}
            disabled={disabled}
            onChange={handleFileChange}
            className="hidden"
            {...props}
          />
        </div>

        {(errorMessage || formErrorMessage || helperText) && (
          <Typography
            variant="c"
            className={cn(
              errorMessage || formErrorMessage
                ? 'text-red-600'
                : 'text-gray-500',
            )}
          >
            {errorMessage || formErrorMessage || helperText}
          </Typography>
        )}
      </div>
    );
  }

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

      <div
        className={cn(
          'relative flex min-h-[46px] w-full items-center justify-between rounded-md border border-border-default px-5 py-3 text-sm transition-colors',
          uploadStatus === 'success'
            ? theme === 'omits'
              ? 'border-green-200 bg-green-200 text-neutral-main'
              : 'border-blue-300 bg-blue-300 text-neutral-main'
            : hasError
              ? 'border-additions-brown-100 bg-additions-brown-100 text-neutral-main'
              : 'bg-surface-card text-gray-600',
          disabled && 'cursor-not-allowed opacity-60',
          className,
        )}
      >
        <input
          {...registration}
          ref={fileInputRef}
          id={id}
          name={registration?.name ?? id}
          type="file"
          accept={accept}
          disabled={disabled}
          onChange={handleFileChange}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          aria-describedby={id}
          {...props}
        />

        <span
          className={cn(
            'font-Lora pointer-events-none truncate pr-6 text-sm',
            uploadStatus ? 'text-neutral-main' : 'text-gray-500',
          )}
        >
          {fileName || placeholder}
        </span>

        <div className="relative z-10 flex items-center">
          {uploadStatus && !disabled ? (
            <button
              type="button"
              onClick={resetFile}
              aria-label="Hapus file"
              className="text-neutral-main hover:opacity-80"
            >
              <X className="size-4" />
            </button>
          ) : (
            <Upload
              className={cn(
                'pointer-events-none size-4',
                uploadStatus ? 'text-neutral-main' : 'text-black-300',
              )}
            />
          )}
        </div>
      </div>

      {preview && showPreview && (
        <div className="overflow-hidden rounded-md border border-border-subtle bg-surface-soft p-2">
          <img
            src={preview}
            alt={fileName ?? 'Preview'}
            className="max-h-40 w-auto rounded object-contain"
          />
        </div>
      )}

      {(errorMessage || formErrorMessage || helperText) && (
        <Typography
          variant="c"
          className={cn(
            errorMessage || formErrorMessage ? 'text-red-600' : 'text-gray-500',
          )}
        >
          {errorMessage || formErrorMessage || helperText}
        </Typography>
      )}
    </div>
  );
}

export { FileUpload };
