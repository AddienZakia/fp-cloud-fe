'use client';

import { BrandLogo } from '@/components/pengumuman/BrandLogo';
import { useGetMe } from '@/hooks/users/use-get-me';
import { Bell, ChevronDown, Search } from 'lucide-react';
import { toast } from 'sonner';

interface TopBarProps {
  onOpenMobileMenu: () => void;
  onFocusSearch: () => void;
  pendingCount: number;
}

export function TopBar({
  onOpenMobileMenu,
  onFocusSearch,
  pendingCount,
}: TopBarProps) {
  const { data: me } = useGetMe();
  const displayName = me?.name || 'Admin Panitia';
  const displaySub = me?.email || 'Panitia';
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
  return (
    <header className="border-b border-[#EAEAE6] bg-white lg:bg-[#F5F5F3]/95 lg:backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Buka menu navigasi"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#141414] transition-colors hover:bg-[#F5F5F3] lg:hidden"
          >
            <svg
              width="20"
              height="14"
              viewBox="0 0 20 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M1 2H19M1 12H19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <BrandLogo size="sm" className="lg:hidden" />

          <nav
            aria-label="Breadcrumb"
            className="hidden items-center gap-2 text-[12px] lg:flex"
          >
            <span className="font-medium text-[#8A8A86]">Dashboard</span>
            <span className="text-[#B5B5B0]" aria-hidden="true">
              /
            </span>
            <span className="font-semibold text-[#141414]">
              Registrasi Penyisihan
            </span>
          </nav>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onFocusSearch}
            aria-label="Fokus ke pencarian peserta"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#E6E5E1] bg-white text-[#525252] transition-colors hover:border-[#D4D3CE] hover:text-[#141414] lg:inline-flex"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() =>
              toast.info(
                pendingCount > 0
                  ? `${pendingCount} peserta pada antrean masih menunggu verifikasi.`
                  : 'Semua peserta pada antrean telah terverifikasi.',
              )
            }
            aria-label="Notifikasi verifikasi"
            className="relative hidden h-9 w-9 items-center justify-center rounded-full border border-[#E6E5E1] bg-white text-[#525252] transition-colors hover:border-[#D4D3CE] hover:text-[#141414] lg:inline-flex"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
            {pendingCount > 0 ? (
              <span
                className="absolute top-2 right-2.5 h-1.5 w-1.5 rounded-full bg-[#F25C14]"
                aria-hidden="true"
              />
            ) : null}
          </button>

          <div className="flex items-center gap-2.5 rounded-full py-1 lg:ml-1 lg:pr-2 lg:pl-1">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FDE8DD] text-[11px] font-bold text-[#D95314]">
              {initials || 'AP'}
            </span>
            <div className="hidden text-left lg:block">
              <p className="text-[12px] leading-tight font-bold text-[#141414]">
                {displayName}
              </p>
              <p className="text-[10px] leading-tight font-medium text-[#8A8A86]">
                {displaySub}
              </p>
            </div>
            <ChevronDown
              className="hidden h-3.5 w-3.5 text-[#8A8A86] lg:block"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
