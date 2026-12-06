import { Eyebrow } from '@/components/pengumuman/Eyebrow';
import type { StatusKelolosan } from '@/lib/mock-pengumuman';
import { Check } from 'lucide-react';

interface HasilHeroProps {
  status: StatusKelolosan;
  peringkat: number;
  totalPeserta: number;
}

const HERO_CONFIG: Record<
  StatusKelolosan,
  {
    headline: string;
    subtitle: string;
    rankUnit: string;
  }
> = {
  lolos: {
    headline: 'LOLOS SEMI FINAL',
    subtitle: 'Selamat! Kamu melaju ke babak final OMITS 19th.',
    rankUnit: 'finalis',
  },
  gagal: {
    headline: 'BELUM LOLOS',
    subtitle: 'Terima kasih sudah berjuang di babak semi final OMITS 19th.',
    rankUnit: 'peserta',
  },
};

function StatusBadgeCircle({ status }: { status: StatusKelolosan }) {
  if (status === 'lolos') {
    return (
      <span
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F25C14] text-white sm:h-14 sm:w-14"
        aria-hidden="true"
      >
        <Check className="h-6 w-6 stroke-[2.75]" />
      </span>
    );
  }

  return (
    <span
      className="font-montserrat flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#1F1F1F] text-[12px] font-bold tracking-[0.06em] text-white sm:h-14 sm:w-14 sm:text-[13px]"
      aria-hidden="true"
    >
      19TH
    </span>
  );
}

export function HasilHero({ status, peringkat, totalPeserta }: HasilHeroProps) {
  const config = HERO_CONFIG[status];
  const formattedTotal = totalPeserta.toLocaleString('id-ID');

  return (
    <div className="bg-[#141414] px-6 py-7 text-white sm:px-8 sm:py-8 lg:px-10 lg:py-9">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-4">
            <Eyebrow className="text-[#A3A3A3]">
              HASIL SEMI FINAL · 2026
            </Eyebrow>
            <div className="md:hidden">
              <StatusBadgeCircle status={status} />
            </div>
          </div>

          <h1 className="font-montserrat mt-3 text-[32px] leading-[1.02] font-black tracking-[-0.03em] text-white uppercase sm:text-[40px] lg:text-[48px]">
            {config.headline}
          </h1>

          <p className="mt-2.5 text-[13px] leading-relaxed text-[#A3A3A3] sm:text-[14px]">
            {config.subtitle}
          </p>

          {/* Mobile inline rank */}
          <div className="mt-5 flex items-baseline gap-2.5 md:hidden">
            <span className="text-[11px] font-medium text-[#8A8A86]">
              Peringkat
            </span>
            <span className="font-montserrat text-[26px] leading-none font-black tracking-[-0.02em] text-white">
              #{peringkat}
            </span>
            <span className="text-[11px] font-medium text-[#8A8A86]">
              dari {formattedTotal} {config.rankUnit}
            </span>
          </div>
        </div>

        {/* Desktop right badge + rank stack */}
        <div className="hidden shrink-0 items-center gap-4 md:flex">
          <StatusBadgeCircle status={status} />
          <div>
            <p className="text-[11px] font-medium text-[#8A8A86]">Peringkat</p>
            <p className="font-montserrat mt-0.5 text-[30px] leading-none font-black tracking-[-0.02em] text-white lg:text-[32px]">
              #{peringkat}
            </p>
            <p className="mt-1 text-[11px] font-medium text-[#8A8A86]">
              dari {formattedTotal} {config.rankUnit}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
