import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import type { StatusKelolosan } from './HasilHero';

interface ScoreCardProps {
  scoreLink: string;
  status: StatusKelolosan;
}

export function ScoreCard({ scoreLink, status }: ScoreCardProps) {
  const isLolos = status === 'lolos';

  return (
    <div
      className={cn(
        'rounded-2xl border p-5',
        isLolos
          ? 'border-[#FAD5C3] bg-[#FDE8DD]'
          : 'border-[#EAEAE6] bg-[#F5F5F3]',
      )}
    >
      <p className="text-[10px] font-bold tracking-[0.1em] text-[#F25C14] uppercase">
        REKAP NILAI
      </p>

      <p className="font-montserrat mt-2 text-[18px] leading-snug font-black tracking-[-0.02em] text-[#141414]">
        {isLolos ? 'Lolos Semi Final' : 'Belum Lolos'}
      </p>

      {scoreLink ? (
        <Link
          href={scoreLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#F25C14] hover:underline"
        >
          <span>Buka dokumen nilai</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      ) : (
        <p className="mt-2 text-[12px] text-[#737373]">
          Dokumen nilai belum tersedia.
        </p>
      )}
    </div>
  );
}
