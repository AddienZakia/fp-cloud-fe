import { cn } from '@/lib/utils';
import Link from 'next/link';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

export function BrandLogo({
  variant = 'light',
  size = 'md',
  className,
}: BrandLogoProps) {
  const isDark = variant === 'dark';

  return (
    <Link
      href="/pengumuman"
      className={cn(
        'inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F25C14] rounded-lg',
        className,
      )}
    >
      <span
        className={cn(
          'flex shrink-0 items-center justify-center bg-[#F25C14]',
          size === 'sm' ? 'h-8 w-8 rounded-[10px]' : 'h-9 w-9 rounded-[11px]',
        )}
        aria-hidden="true"
      >
        <span
          className={cn(
            'rounded-full border-[2.5px] border-white',
            size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4',
          )}
        />
      </span>
      <span className="inline-flex items-baseline gap-1.5">
        <span
          className={cn(
            'font-montserrat font-black tracking-[-0.03em]',
            size === 'sm' ? 'text-[16px]' : 'text-[18px]',
            isDark ? 'text-white' : 'text-[#141414]',
          )}
        >
          OMITS
        </span>
        <span
          className={cn(
            'text-[10px] font-semibold tracking-[0.06em] uppercase',
            isDark ? 'text-[#8A8A86]' : 'text-[#737373]',
          )}
        >
          19TH
        </span>
      </span>
    </Link>
  );
}
