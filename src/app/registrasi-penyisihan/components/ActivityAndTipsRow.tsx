'use client';

import { cn } from '@/lib/utils';
import type { AktivitasVerifikasi } from '../types';

interface ActivityAndTipsRowProps {
  activities: AktivitasVerifikasi[];
  selectedNomor: string;
  onSelectActivity: (nomorPeserta: string) => void;
  onOpenAllActivities: () => void;
  onOpenPanduan: () => void;
}

export function ActivityAndTipsRow({
  activities,
  selectedNomor,
  onSelectActivity,
  onOpenAllActivities,
  onOpenPanduan,
}: ActivityAndTipsRowProps) {
  const visibleActivities = activities.slice(0, 3);

  return (
    <section
      aria-label="Daftar peserta dan panduan cepat"
      className="grid grid-cols-1 gap-4 lg:grid-cols-[1.65fr_1fr]"
    >
      {/* Left: Daftar Peserta */}
      <div className="rounded-[22px] border border-[#EAEAE6] bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-montserrat text-[15px] font-extrabold tracking-[-0.02em] text-[#141414]">
            Daftar peserta
          </h2>
          <button
            type="button"
            onClick={onOpenAllActivities}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F25C14] transition-colors hover:text-[#DC4E0B]"
          >
            <span>Lihat semua</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <ul className="mt-3 divide-y divide-[#EFEFEA]">
          {visibleActivities.length === 0 ? (
            <li className="py-4 text-[12px] text-[#737373]">
              Belum ada data peserta.
            </li>
          ) : (
            visibleActivities.map((item) => {
              const isTerverifikasi = item.status === 'terverifikasi';
              const isSelected = item.nomorPeserta === selectedNomor;

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectActivity(item.nomorPeserta)}
                    className={cn(
                      'flex w-full items-center justify-between gap-3 rounded-xl px-2 py-3 text-left transition-colors hover:bg-[#FAFAF8]',
                      isSelected && 'bg-[#FAFAF8]',
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F5F5F3] text-[10px] font-bold text-[#525252]"
                        aria-hidden="true"
                      >
                        {item.inisial}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-semibold text-[#141414]">
                          {item.namaSingkat}
                        </p>
                        <p className="text-[11px] text-[#8A8A86] tabular-nums">
                          {item.nomorPeserta}
                        </p>
                      </div>
                    </div>

                    <span
                      className={cn(
                        'inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold',
                        isTerverifikasi
                          ? 'bg-[#E7F8EE] text-[#15803D]'
                          : 'bg-[#FEF6D8] text-[#B45309]',
                      )}
                    >
                      <span
                        className={cn(
                          'h-1.5 w-1.5',
                          isTerverifikasi
                            ? 'rounded-full bg-[#22C55E]'
                            : 'rounded-[2px] bg-[#D97706]',
                        )}
                        aria-hidden="true"
                      />
                      {isTerverifikasi ? 'Terverifikasi' : 'Menunggu'}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>

      {/* Right: Tips Verifikasi */}
      <aside className="relative flex flex-col justify-between overflow-hidden rounded-[22px] bg-[#141414] p-5 text-white shadow-[0_12px_32px_rgba(20,20,20,0.08)] sm:p-6">
        <div
          className="pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full bg-[#4B220E]/65"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.12em] text-[#A3A3A3] uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#F25C14]"
              aria-hidden="true"
            />
            TIPS VERIFIKASI
          </p>

          <h3 className="font-montserrat mt-3 text-[18px] leading-[1.28] font-extrabold tracking-[-0.02em] text-white sm:text-[19px]">
            Pastikan data identitas peserta sesuai.
          </h3>

          <p className="mt-2.5 text-[12px] leading-relaxed text-[#A3A3A3]">
            Cocokkan nama, nomor peserta, dan NISN/NIM sebelum menandai
            registrasi peserta.
          </p>
        </div>

        <div className="relative z-10 mt-5">
          <button
            type="button"
            onClick={onOpenPanduan}
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#F25C14] transition-colors hover:text-[#FF7A38]"
          >
            <span>Buka panduan verifikasi</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </aside>
    </section>
  );
}
