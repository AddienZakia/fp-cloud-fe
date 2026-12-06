import { cn } from '@/lib/utils';

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  dotClassName?: string;
}

export function Eyebrow({ children, className, dotClassName }: EyebrowProps) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] text-[#737373] uppercase sm:text-[11px]',
        className,
      )}
    >
      <span
        className={cn(
          'h-1.5 w-1.5 shrink-0 rounded-full bg-[#F25C14]',
          dotClassName,
        )}
        aria-hidden="true"
      />
      <span>{children}</span>
    </p>
  );
}
