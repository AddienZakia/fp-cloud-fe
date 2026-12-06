'use client';

import { ArrowRight } from 'lucide-react';
import type { RegistrationScheme, SubSectionId } from '../types';

interface WizardFooterProps {
  activeSection: SubSectionId;
  scheme: RegistrationScheme;
  isSubmitting?: boolean;
  onBack: () => void;
  onNext: () => void;
  onSubmit: () => void;
  onSaveDraft: () => void;
}

export function WizardFooter({
  activeSection,
  scheme,
  isSubmitting = false,
  onBack,
  onNext,
  onSubmit,
  onSaveDraft,
}: WizardFooterProps) {
  const isFirst = activeSection === 'pendaftar';
  const isLast = activeSection === 'payment';
  const totalParticipants = scheme === 'bundle' ? 5 : 1;

  const currentParticipantNum = activeSection.startsWith('participant-')
    ? Number(activeSection.replace('participant-', ''))
    : 0;

  const isLastParticipant = currentParticipantNum === totalParticipants;

  const helperText = isFirst
    ? 'Data dapat diubah sebelum pembayaran.'
    : isLast
      ? `Dengan mengirim, pendaftaran ${scheme === 'bundle' ? 'bundle 5 peserta' : 'individu'} diproses panitia.`
      : `Peserta ${currentParticipantNum} dari ${totalParticipants} · data tersimpan otomatis.`;

  const primaryLabel = isFirst
    ? 'Selanjutnya'
    : isLast
      ? 'Kirim Pendaftaran'
      : isLastParticipant
        ? 'Lanjut ke Pembayaran'
        : 'Peserta Berikutnya';

  return (
    <div className="flex flex-col gap-3 border-t border-[#EFEFEA] px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:py-5">
      <p className="hidden text-[12px] text-[#8A8A86] lg:block">{helperText}</p>

      <div className="flex items-center justify-between gap-3 lg:justify-end">
        {isLast ? (
          <>
            <button
              type="button"
              onClick={onBack}
              className="cursor-pointer rounded-full border border-[#E6E5E1] bg-white px-6 py-3 text-[13px] font-semibold text-[#141414] transition-colors hover:bg-[#F5F5F3] lg:hidden"
            >
              Kembali
            </button>
            <button
              type="button"
              onClick={onSaveDraft}
              className="hidden cursor-pointer rounded-full border border-[#E6E5E1] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#141414] transition-colors hover:bg-[#F5F5F3] lg:inline-flex"
            >
              Simpan Draft
            </button>
          </>
        ) : (
          <button
            type="button"
            disabled={isFirst}
            onClick={onBack}
            className="cursor-pointer rounded-full border border-[#E6E5E1] bg-white px-6 py-3 text-[13px] font-semibold text-[#141414] transition-colors hover:bg-[#F5F5F3] disabled:cursor-not-allowed disabled:opacity-45 lg:py-2.5"
          >
            Kembali
          </button>
        )}

        <button
          type="button"
          disabled={isSubmitting}
          onClick={isLast ? onSubmit : onNext}
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#F26B1D] py-2 pr-2 pl-6 text-[13px] font-semibold text-white transition-colors hover:bg-[#DC4E0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{isLast && isSubmitting ? 'Memproses...' : primaryLabel}</span>
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20"
            aria-hidden="true"
          >
            <ArrowRight className="h-4 w-4" />
          </span>
        </button>
      </div>
    </div>
  );
}
