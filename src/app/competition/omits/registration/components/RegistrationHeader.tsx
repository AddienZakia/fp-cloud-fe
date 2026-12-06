'use client';

import { useGetMe } from '@/hooks/users/use-get-me';
import Link from 'next/link';

export function RegistrationHeader() {
  const { data: me } = useGetMe();
  const initials = me?.name
    ? me.name
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() || '')
        .join('')
    : '';

  return (
    <header className="mx-auto w-full max-w-[1120px] lg:px-6 lg:pt-6">
      <div className="flex h-16 items-center justify-between border-b border-[#E6E5E1] bg-white px-4 shadow-[0_2px_10px_rgba(17,17,17,0.03)] sm:px-6 lg:rounded-2xl lg:border">
        <div className="flex items-center gap-3">
          <Link
            href="/pengumuman"
            className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F26B1D]"
          >
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#F26B1D]"
              aria-hidden="true"
            >
              <span className="h-3.5 w-3.5 rounded-full border-[2.5px] border-white" />
            </span>
            <span className="inline-flex items-baseline gap-1.5">
              <span className="font-montserrat text-[16px] font-black tracking-[-0.03em] text-[#111111]">
                OMITS
              </span>
              <span className="text-[10px] font-semibold tracking-[0.06em] text-[#737373] uppercase">
                19TH
              </span>
            </span>
          </Link>

          <span className="h-5 w-px bg-[#E6E5E1]" aria-hidden="true" />

          <span className="text-[12px] font-medium text-[#737373] lg:hidden">
            Pendaftaran
          </span>
          <span className="hidden text-[13px] font-medium text-[#737373] lg:inline">
            Pendaftaran peserta
          </span>
        </div>

        {me ? (
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FDE9DD] text-[11px] font-bold text-[#F26B1D]">
              {initials || 'US'}
            </span>
            <span className="hidden text-[13px] font-semibold text-[#141414] lg:inline">
              {me.name}
            </span>
          </div>
        ) : (
          <Link
            href="/auth"
            className="rounded-full bg-[#141414] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#2A2A2A]"
          >
            Masuk
          </Link>
        )}
      </div>
    </header>
  );
}
