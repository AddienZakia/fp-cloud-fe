'use client';

import { useUploadFile } from '@/hooks/files/use-upload-file';
import { cn } from '@/lib/utils';
import type { APIResponseError } from '@/types/api';
import { ArrowUp, Check, Loader2, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { toast } from 'sonner';
import type { FileMetadata } from '../../types';

const MAX_SIZE_BYTES = 3 * 1024 * 1024;
const ACCEPTED_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'application/pdf',
];

interface FileUploadProps {
  id: string;
  title: string;
  subtitle: string;
  value: FileMetadata | null;
  onChange: (file: FileMetadata | null) => void;
  rightBadgeText?: string;
  error?: string;
}

export function FileUpload({
  id,
  title,
  subtitle,
  value,
  onChange,
  rightBadgeText,
  error,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const uploadMutation = useUploadFile();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setLocalError('Format file harus JPG, JPEG, PNG, atau PDF.');
      e.target.value = '';
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setLocalError('Ukuran file maksimal 3 MB.');
      e.target.value = '';
      return;
    }

    setLocalError(null);

    try {
      const uploaded = await uploadMutation.mutateAsync(file);
      onChange({
        name: file.name,
        size: file.size,
        type: file.type,
        key: uploaded.key,
      });
      toast.success('Berkas berhasil diunggah.');
    } catch (err) {
      const apiErr = err as APIResponseError;
      const msg =
        apiErr?.response?.data?.message ||
        'Gagal mengunggah berkas. Pastikan Anda sudah login dan server aktif.';
      setLocalError(msg);
      toast.error(msg);
      e.target.value = '';
    }
  };

  const displayError = localError || error;
  const isUploading = uploadMutation.isPending;

  return (
    <div>
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept=".jpg,.jpeg,.png,.pdf"
        onChange={handleFileChange}
        disabled={isUploading}
        className="sr-only"
        aria-invalid={Boolean(displayError)}
        aria-describedby={displayError ? `${id}-error` : undefined}
      />

      <div
        role="button"
        tabIndex={0}
        onClick={() => !isUploading && inputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !isUploading) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={cn(
          'flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-dashed px-4 py-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B1D]',
          displayError
            ? 'border-[#DC2626] bg-[#FEF2F2]/60'
            : value
              ? 'border-[#F26B1D]/50 bg-[#FFF8F4]'
              : 'border-[#DCDAD4] bg-[#FAFAF8] hover:border-[#F26B1D]/60',
        )}
      >
        <div className="flex min-w-0 items-center gap-3.5">
          <span
            className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
              value ? 'bg-[#F26B1D] text-white' : 'bg-[#FDE9DD] text-[#F26B1D]',
            )}
            aria-hidden="true"
          >
            {isUploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : value ? (
              <Check className="h-4 w-4 stroke-[2.5]" />
            ) : (
              <ArrowUp className="h-4 w-4 stroke-[2.25]" />
            )}
          </span>

          <div className="min-w-0">
            <p className="truncate text-[13px] font-bold text-[#141414]">
              {isUploading
                ? 'Mengunggah berkas...'
                : value
                  ? value.name
                  : title}
            </p>
            <p className="mt-0.5 text-[11px] text-[#737373]">
              {value
                ? `${(value.size / 1024 / 1024).toFixed(2)} MB · Klik untuk ganti`
                : subtitle}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {value ? (
            <button
              type="button"
              aria-label={`Hapus file ${value.name}`}
              onClick={(e) => {
                e.stopPropagation();
                onChange(null);
                setLocalError(null);
                if (inputRef.current) inputRef.current.value = '';
              }}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E6E5E1] bg-white text-[#525252] hover:text-[#DC2626]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : rightBadgeText ? (
            <span className="hidden rounded-full border border-[#E6E5E1] bg-white px-3 py-1 text-[11px] font-medium text-[#737373] sm:inline-block">
              {rightBadgeText}
            </span>
          ) : null}
        </div>
      </div>

      {displayError ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-[12px] font-medium text-[#DC2626]"
        >
          {displayError}
        </p>
      ) : null}
    </div>
  );
}
