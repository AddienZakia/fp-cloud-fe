'use client';

import { cn } from '@/lib/utils';
import { ArrowRight, Check } from 'lucide-react';
import type { PesertaPenyisihan } from '../types';

interface ParticipantDetailCardProps {
  peserta: PesertaPenyisihan;
  isUpdating?: boolean;
  onOpenProfile: () => void;
  onPrintCard: () => void;
  onToggleRegistrasi: (peserta: PesertaPenyisihan) => void;
}

export function ParticipantDetailCard({
  peserta,
  isUpdating = false,
  onOpenProfile,
  onPrintCard,
  onToggleRegistrasi,
}: ParticipantDetailCardProps) {
  const isTerverifikasi = peserta.status === 'terverifikasi';

  const infoItems = [
    {
      label: 'NAMA LENGKAP',
      mobileLabel: 'NAMA LENGKAP',
      value: peserta.nama,
    },
    {
      label: 'JENJANG KOMPETISI',
      mobileLabel: 'JENJANG',
      value: peserta.jenjang,
    },
    {
      label: 'NOMOR PESERTA',
      mobileLabel: 'NOMOR PESERTA',
      value: peserta.nomorPeserta,
    },
    {
      label: 'REGION',
      mobileLabel: 'REGION',
      value: peserta.region,
    },
    {
      label: 'ASAL INSTITUSI',
      mobileLabel: 'INSTITUSI',
      value: peserta.sekolah,
    },
    {
      label: 'NISN / NIM',
      mobileLabel: 'NISN / NIM',
      value: peserta.studentId,
    },
  ];

  const badges = (
    <>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF6D8] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.06em] text-[#B45309] uppercase">
        <span
          className="h-1.5 w-1.5 rounded-full bg-[#D97706]"
          aria-hidden="true"
        />
        {peserta.tahap}
      </span>

      <span
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-[0.06em] uppercase',
          isTerverifikasi
            ? 'bg-[#E7F8EE] text-[#15803D]'
            : 'bg-[#FEF6D8] text-[#B45309]',
        )}
      >
        <span
          className={cn(
            'h-1.5 w-1.5 rounded-full',
            isTerverifikasi ? 'bg-[#22C55E]' : 'bg-[#D97706]',
          )}
          aria-hidden="true"
        />
        {isTerverifikasi ? 'TERVERIFIKASI' : 'MENUNGGU'}
      </span>
    </>
  );

  return (
    <section
      aria-labelledby="participant-detail-heading"
      className="rounded-[22px] border border-[#EAEAE6] bg-white p-5 sm:p-6"
    >
      {/* Top Participant Header */}
      <div className="flex items-start justify-between gap-3 sm:gap-4">
        <div className="flex min-w-0 items-start gap-3 sm:gap-3.5">
          <button
            type="button"
            onClick={onOpenProfile}
            aria-label={`Lihat profil ${peserta.nama}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFF4EE] text-[14px] font-extrabold text-[#F25C14] transition-colors hover:bg-[#FDE8DD] sm:h-12 sm:w-12 sm:text-[15px]"
          >
            {peserta.inisial}
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="participant-detail-heading"
                className="font-montserrat text-[16px] leading-snug font-extrabold tracking-[-0.02em] text-[#141414] sm:text-[20px]"
              >
                {peserta.nama}
              </h2>

              <div className="hidden flex-wrap items-center gap-2 sm:flex">
                {badges}
              </div>
            </div>

            <p className="mt-0.5 truncate text-[11px] font-medium text-[#737373] sm:text-[12px]">
              {peserta.sekolah} · {peserta.region}
            </p>
          </div>
        </div>

        <div className="shrink-0 text-right">
          <p className="text-[9px] font-semibold tracking-[0.1em] text-[#8A8A86] uppercase sm:text-[10px]">
            <span className="sm:hidden">NOMOR</span>
            <span className="hidden sm:inline">NOMOR PESERTA</span>
          </p>
          <p className="font-montserrat mt-0.5 text-[13px] font-extrabold text-[#141414] tabular-nums sm:text-[16px]">
            {peserta.nomorPeserta}
          </p>
          <button
            type="button"
            onClick={onOpenProfile}
            className="mt-0.5 hidden items-center gap-1 text-[11px] font-semibold text-[#F25C14] transition-colors hover:text-[#DC4E0B] sm:inline-flex"
          >
            <span>Lihat profil</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {/* Mobile-only Badges Row */}
      <div className="mt-3 flex flex-wrap items-center gap-2 sm:hidden">
        {badges}
      </div>

      {/* Info Grid */}
      <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3">
        {infoItems.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[#EFEFEA] bg-[#FAFAF8] px-3.5 py-2.5 sm:px-4 sm:py-3"
          >
            <dt className="text-[9px] font-semibold tracking-[0.08em] text-[#8A8A86] uppercase sm:text-[10px] sm:tracking-[0.1em]">
              <span className="sm:hidden">{item.mobileLabel}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </dt>
            <dd className="mt-1 truncate text-[12px] font-bold text-[#141414] sm:text-[13px]">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Bottom Action Footer */}
      <div className="mt-4 flex flex-col gap-3 border-t border-[#EFEFEA] pt-4 sm:mt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="inline-flex items-center gap-2 text-[11px] font-medium text-[#737373] sm:text-[12px]">
          <span
            className={cn(
              'h-1.5 w-1.5 shrink-0 rounded-full',
              peserta.teregistrasi ? 'bg-[#16A34A]' : 'bg-[#D97706]',
            )}
            aria-hidden="true"
          />
          <span>
            {peserta.teregistrasi
              ? 'Peserta telah ditandai hadir (REGISTERED)'
              : `Status saat ini: ${peserta.tahap}`}
          </span>
        </p>

        <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onPrintCard}
            className="inline-flex h-11 w-full items-center justify-center rounded-full border border-[#E6E5E1] bg-white px-5 text-[12px] font-semibold text-[#141414] transition-colors hover:bg-[#FAFAF8] sm:h-10 sm:w-auto"
          >
            Cetak Kartu
          </button>

          <button
            type="button"
            disabled={isUpdating}
            onClick={() => onToggleRegistrasi(peserta)}
            className={cn(
              'inline-flex h-11 w-full items-center justify-between gap-2.5 rounded-full py-1.5 pr-1.5 pl-6 text-[12px] font-semibold text-white transition-colors disabled:opacity-60 sm:h-10 sm:w-auto sm:justify-center sm:pl-5',
              peserta.teregistrasi
                ? 'bg-[#16A34A] hover:bg-[#15803D]'
                : 'bg-[#F25C14] hover:bg-[#DC4E0B]',
            )}
          >
            <span>
              {isUpdating
                ? 'Menyimpan...'
                : peserta.teregistrasi
                  ? 'Telah Registrasi'
                  : 'Tandai Telah Registrasi'}
            </span>
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 sm:h-7 sm:w-7"
              aria-hidden="true"
            >
              {peserta.teregistrasi ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <ArrowRight className="h-3.5 w-3.5" />
              )}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
