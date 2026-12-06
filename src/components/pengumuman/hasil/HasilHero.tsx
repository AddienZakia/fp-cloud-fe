import { Eyebrow } from '@/components/pengumuman/Eyebrow';
import type { CompetitionType, SubCompetitionType } from '@/types/omits';
import { Check } from 'lucide-react';

export type StatusKelolosan = 'lolos' | 'gagal';

interface HasilHeroProps {
  status: StatusKelolosan;
  type: CompetitionType;
  subType: SubCompetitionType;
}

const HERO_CONFIG: Record<
  StatusKelolosan,
  {
    headline: string;
    subtitle: string;
  }
> = {
  lolos: {
    headline: 'LOLOS SEMI FINAL',
    subtitle: 'Selamat! Kamu melaju ke babak selanjutnya OMITS 19th.',
  },
  gagal: {
    headline: 'BELUM LOLOS',
    subtitle: 'Terima kasih sudah berjuang di babak semi final OMITS 19th.',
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

export function HasilHero({ status, type, subType }: HasilHeroProps) {
  const config = HERO_CONFIG[status];

  return (
    <div className="bg-[#141414] px-6 py-7 text-white sm:px-8 sm:py-8 lg:px-10 lg:py-9">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-4">
            <Eyebrow className="text-[#A3A3A3]">
              HASIL SEMI FINAL · {type} {subType}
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
        </div>

        <div className="hidden shrink-0 items-center gap-4 md:flex">
          <StatusBadgeCircle status={status} />
        </div>
      </div>
    </div>
  );
}
