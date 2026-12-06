import { type StatusKelolosan, THRESHOLD } from '@/lib/mock-pengumuman';
import { cn } from '@/lib/utils';

interface ScoreCardProps {
  skor: number;
  status: StatusKelolosan;
}

export function ScoreCard({ skor, status }: ScoreCardProps) {
  const isLolos = status === 'lolos';
  const progressPercent = Math.min(100, Math.max(0, skor));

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
        SKOR SEMI FINAL
      </p>

      {/* Mobile score row */}
      <div className="mt-2 flex items-baseline justify-between gap-2 lg:hidden">
        <p className="font-montserrat text-[28px] leading-none font-black tracking-[-0.025em] text-[#141414]">
          {skor.toFixed(1)} / 100
        </p>
        <span
          className={cn(
            'text-[10px] font-extrabold tracking-[0.06em] uppercase',
            isLolos ? 'text-[#F25C14]' : 'text-[#DC2626]',
          )}
        >
          {isLolos ? 'LOLOS' : 'BELUM LOLOS'}
        </span>
      </div>

      {/* Desktop score row */}
      <div className="mt-2 hidden items-baseline gap-1 lg:flex">
        <span className="font-montserrat text-[34px] leading-none font-black tracking-[-0.03em] text-[#141414]">
          {skor.toFixed(1)}
        </span>
        <span className="text-[13px] font-semibold text-[#737373]">/100</span>
      </div>

      {/* Progress bar */}
      <div
        role="progressbar"
        aria-label="Skor semi final"
        aria-valuenow={skor}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn(
          'mt-3.5 h-1.5 w-full overflow-hidden rounded-full',
          isLolos ? 'bg-white/75' : 'bg-[#E3E2DD]',
        )}
      >
        <div
          className="h-full rounded-full bg-[#F25C14] transition-all"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <p className="mt-2.5 hidden text-[11px] font-medium text-[#737373] lg:block">
        {isLolos
          ? `Di atas ambang batas kelolosan ${THRESHOLD.toFixed(1)}`
          : `Ambang batas kelolosan ${THRESHOLD.toFixed(1)}`}
      </p>
    </div>
  );
}
