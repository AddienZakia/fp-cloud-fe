'use client';

import { cn } from '@/lib/utils';
import type { PaymentMethodOption } from '../../lib/constants';

interface PaymentMethodCardProps {
  method: PaymentMethodOption;
  selected: boolean;
  onSelect: () => void;
}

export function PaymentMethodCard({
  method,
  selected,
  onSelect,
}: PaymentMethodCardProps) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 transition-colors focus-within:ring-2 focus-within:ring-[#F26B1D]/25',
        selected
          ? 'border-[#F26B1D] bg-[#FDE9DD]/65'
          : 'border-[#E6E5E1] bg-white hover:border-[#D4D3CE]',
      )}
    >
      <input
        type="radio"
        name="payment-method"
        value={method.id}
        checked={selected}
        onChange={onSelect}
        className="sr-only"
      />

      <div className="flex items-center gap-3.5">
        <span
          className={cn(
            'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
            selected
              ? 'border-[#F26B1D] bg-[#F26B1D]'
              : 'border-[#D1D5DB] bg-white',
          )}
          aria-hidden="true"
        >
          {selected ? <span className="h-2 w-2 rounded-full bg-white" /> : null}
        </span>

        <div>
          <p className="text-[14px] font-bold text-[#141414]">{method.title}</p>
          <p className="mt-0.5 text-[12px] text-[#737373]">
            <span className="lg:hidden">{method.mobileSubtitle}</span>
            <span className="hidden lg:inline">{method.desktopSubtitle}</span>
          </p>
        </div>
      </div>

      {selected ? (
        <span className="shrink-0 rounded-full bg-[#FDE9DD] px-2.5 py-0.5 text-[10px] font-extrabold tracking-[0.06em] text-[#F26B1D] uppercase">
          DIPILIH
        </span>
      ) : null}
    </label>
  );
}
