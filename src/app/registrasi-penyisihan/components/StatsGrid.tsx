'use client';

import { ArrowRight } from 'lucide-react';

interface StatsGridProps {
  totalPeserta: number;
  sudahRegistrasi: number;
  menungguRegistrasi: number;
  onOpenActivityModal: () => void;
}

export function StatsGrid({
  totalPeserta,
  sudahRegistrasi,
  menungguRegistrasi,
  onOpenActivityModal,
}: StatsGridProps) {
  return (
    <section
      aria-label="Ringkasan statistik registrasi"
      className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4"
    >
      {/* Card 1: Total Peserta */}
      <div className="relative col-span-2 overflow-hidden rounded-[22px] bg-[#141414] p-5 text-white shadow-[0_12px_32px_rgba(20,20,20,0.08)] md:col-span-1">
        <div
          className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#4B220E]/45"
          aria-hidden="true"
        />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-[#A3A3A3] uppercase">
            TOTAL PESERTA
          </p>
          <button
            type="button"
            onClick={onOpenActivityModal}
            aria-label="Lihat daftar peserta"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F25C14] text-white transition-colors hover:bg-[#DC4E0B]"
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative z-10 mt-3 flex flex-col gap-1">
          <p className="font-montserrat text-[34px] leading-none font-black tracking-[-0.03em] text-white tabular-nums md:text-[32px]">
            {totalPeserta.toLocaleString('id-ID')}
          </p>
          <p className="text-[11px] font-medium text-[#8A8A86]">
            Data peserta terdaftar di sistem
          </p>
        </div>
      </div>

      {/* Card 2: Sudah Registrasi */}
      <div className="rounded-[20px] border border-[#EAEAE6] bg-white p-4 md:rounded-[22px] md:p-5">
        <p className="text-[9px] font-semibold tracking-[0.1em] text-[#737373] uppercase sm:text-[10px] sm:tracking-[0.12em]">
          SUDAH REGISTRASI
        </p>

        <p className="font-montserrat mt-2.5 text-[28px] leading-none font-black tracking-[-0.03em] text-[#141414] tabular-nums md:mt-3 md:text-[32px]">
          {sudahRegistrasi.toLocaleString('id-ID')}
        </p>
        <p className="mt-2 text-[11px] font-medium text-[#8A8A86]">
          Status REGISTERED / VERIFIED
        </p>
      </div>

      {/* Card 3: Menunggu */}
      <div className="rounded-[20px] border border-[#EAEAE6] bg-white p-4 md:rounded-[22px] md:p-5">
        <p className="text-[9px] font-semibold tracking-[0.1em] text-[#737373] uppercase sm:text-[10px] sm:tracking-[0.12em]">
          MENUNGGU VERIFIKASI
        </p>

        <p className="font-montserrat mt-2.5 text-[28px] leading-none font-black tracking-[-0.03em] text-[#141414] tabular-nums md:mt-3 md:text-[32px]">
          {menungguRegistrasi.toLocaleString('id-ID')}
        </p>
        <p className="mt-2 text-[11px] font-medium text-[#8A8A86]">
          Belum ditandai registrasi
        </p>
      </div>
    </section>
  );
}
