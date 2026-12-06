'use client';

import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { toast } from 'sonner';

interface StatsGridProps {
  totalTerdaftar: number;
  hariIniDelta: number;
  onOpenActivityModal: () => void;
}

const MINI_BAR_HEIGHTS = [10, 14, 12, 17, 20, 25];

function MiniBarSparkline() {
  return (
    <div
      className="mt-4 hidden h-7 items-end gap-1.5 md:flex"
      aria-hidden="true"
    >
      {MINI_BAR_HEIGHTS.map((height, index) => {
        const isLatest = index === MINI_BAR_HEIGHTS.length - 1;
        return (
          <span
            key={index}
            style={{ height: `${height}px` }}
            className={
              isLatest
                ? 'w-1.5 rounded-full bg-[#F25C14]'
                : 'w-1.5 rounded-full bg-[#FDE0D0]'
            }
          />
        );
      })}
    </div>
  );
}

export function StatsGrid({
  totalTerdaftar,
  hariIniDelta,
  onOpenActivityModal,
}: StatsGridProps) {
  const formattedTotal = totalTerdaftar.toLocaleString('id-ID');

  return (
    <section
      aria-label="Ringkasan statistik registrasi"
      className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4"
    >
      {/* Card 1: Peserta Terdaftar (Dark) */}
      <div className="relative col-span-2 overflow-hidden rounded-[22px] bg-[#141414] p-5 text-white shadow-[0_12px_32px_rgba(20,20,20,0.08)] md:col-span-1">
        <div
          className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#4B220E]/45"
          aria-hidden="true"
        />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-[#A3A3A3] uppercase">
            PESERTA TERDAFTAR
          </p>
          <button
            type="button"
            onClick={onOpenActivityModal}
            aria-label="Lihat daftar peserta terdaftar"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F25C14] text-white transition-colors hover:bg-[#DC4E0B]"
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative z-10 mt-3 flex flex-col gap-2 md:flex-row md:flex-wrap md:items-center md:gap-2.5">
          <p className="font-montserrat text-[34px] leading-none font-black tracking-[-0.03em] text-white tabular-nums md:text-[32px]">
            {formattedTotal}
          </p>
          <div className="flex items-center gap-2 md:contents">
            <p className="text-[11px] font-medium text-[#8A8A86] md:order-3 md:w-full md:mt-0">
              dari 1.302 kuota final
            </p>
            <span className="inline-flex items-center rounded-full bg-[#193B28] px-2.5 py-0.5 text-[10px] font-bold text-[#4ADE80] md:order-2">
              +{hariIniDelta} hari ini
            </span>
          </div>
        </div>
      </div>

      {/* Card 2: Ruang Ujian Aktif */}
      <div className="rounded-[20px] border border-[#EAEAE6] bg-white p-4 md:rounded-[22px] md:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[9px] font-semibold tracking-[0.1em] text-[#737373] uppercase sm:text-[10px] sm:tracking-[0.12em]">
            RUANG UJIAN AKTIF
          </p>
          <button
            type="button"
            onClick={() =>
              toast.info('24 ruang ujian aktif di 6 gedung dengan 12 pengawas.')
            }
            aria-label="Detail ruang ujian aktif"
            className="hidden h-7 w-7 items-center justify-center rounded-full bg-[#F5F5F3] text-[#737373] transition-colors hover:bg-[#EAEAE6] hover:text-[#141414] md:flex"
          >
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <p className="font-montserrat mt-2.5 text-[28px] leading-none font-black tracking-[-0.03em] text-[#141414] tabular-nums md:mt-3 md:text-[32px]">
          24
        </p>
        <p className="mt-2 text-[11px] font-medium text-[#8A8A86]">
          6 lokasi · 12 pengawas
        </p>

        <MiniBarSparkline />
      </div>

      {/* Card 3: Region Terverifikasi */}
      <div className="rounded-[20px] border border-[#EAEAE6] bg-white p-4 md:rounded-[22px] md:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[9px] font-semibold tracking-[0.1em] text-[#737373] uppercase sm:text-[10px] sm:tracking-[0.12em]">
            REGION TERVERIFIKASI
          </p>
          <button
            type="button"
            onClick={() =>
              toast.info(
                '36 dari 48 region telah selesai verifikasi. 12 region masih menunggu.',
              )
            }
            aria-label="Detail region terverifikasi"
            className="hidden h-7 w-7 items-center justify-center rounded-full bg-[#F5F5F3] text-[#737373] transition-colors hover:bg-[#EAEAE6] hover:text-[#141414] md:flex"
          >
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <p className="font-montserrat mt-2.5 text-[28px] leading-none font-black tracking-[-0.03em] text-[#141414] tabular-nums md:mt-3 md:text-[32px]">
          36 / 48
        </p>
        <p className="mt-2 text-[11px] font-medium text-[#8A8A86]">
          <span className="md:hidden">12 menunggu verifikasi</span>
          <span className="hidden md:inline">
            12 region menunggu verifikasi
          </span>
        </p>

        <MiniBarSparkline />
      </div>
    </section>
  );
}
