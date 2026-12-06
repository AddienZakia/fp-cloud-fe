'use client';

import { BrandLogo } from '@/components/pengumuman/BrandLogo';
import { cn } from '@/lib/utils';
import useAuthStore from '@/store/useAuthStore';
import {
  ArrowRight,
  ChevronRight,
  FileText,
  LayoutGrid,
  LogOut,
  Megaphone,
  Search,
  Trophy,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface SidebarLinkItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  active?: boolean;
  hasChevron?: boolean;
}

interface SidebarGroup {
  title: string;
  items: SidebarLinkItem[];
}

const MENU_GROUPS: SidebarGroup[] = [
  {
    title: 'MAIN MENU',
    items: [
      {
        label: 'Pengumuman',
        href: '/pengumuman',
        icon: LayoutGrid,
      },
      {
        label: 'Registrasi Penyisihan',
        href: '/registrasi-penyisihan',
        icon: FileText,
        active: true,
      },
    ],
  },
  {
    title: 'KOMPETISI',
    items: [
      {
        label: 'OMITS',
        href: '/competition/omits/registration',
        icon: Trophy,
        hasChevron: true,
      },
      {
        label: 'MISSION',
        href: '/competition/mission/registration',
        icon: Megaphone,
        hasChevron: true,
      },
    ],
  },
  {
    title: 'LAINNYA',
    items: [
      {
        label: 'Pengumuman',
        href: '/pengumuman',
        icon: Megaphone,
      },
    ],
  },
];

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const [menuQuery, setMenuQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredGroups = useMemo(() => {
    const query = menuQuery.trim().toLowerCase();
    if (!query) return MENU_GROUPS;

    return MENU_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        item.label.toLowerCase().includes(query),
      ),
    })).filter((group) => group.items.length > 0);
  }, [menuQuery]);

  const showLogout =
    !menuQuery.trim() || 'logout'.includes(menuQuery.trim().toLowerCase());

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white px-4 py-5">
      <div>
        <div className="flex items-center justify-between px-1.5">
          <BrandLogo size="sm" />
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Tutup menu samping"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#737373] transition-colors hover:bg-[#F5F5F3] hover:text-[#141414] lg:hidden"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative mt-5">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8A8A86]"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={menuQuery}
            onChange={(e) => setMenuQuery(e.target.value)}
            placeholder="Cari menu..."
            aria-label="Cari menu navigasi"
            className="h-9 w-full rounded-xl border border-[#EAEAE6] bg-[#FAFAF8] pr-12 pl-9 text-[12px] font-medium text-[#141414] placeholder:text-[#8A8A86] focus:border-[#F25C14] focus:bg-white focus:outline-none"
          />
          <kbd className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md border border-[#E6E5E1] bg-white px-1.5 py-0.5 text-[9px] font-semibold text-[#8A8A86]">
            Ctrl K
          </kbd>
        </div>

        <nav aria-label="Menu dashboard" className="mt-6 space-y-5">
          {filteredGroups.map((group) => (
            <div key={group.title}>
              <p className="px-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#8A8A86] uppercase">
                {group.title}
              </p>
              <ul className="mt-2 space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={onCloseMobile}
                        aria-current={item.active ? 'page' : undefined}
                        className={cn(
                          'flex items-center justify-between rounded-xl px-3 py-2.5 text-[13px] transition-colors',
                          item.active
                            ? 'bg-[#141414] font-semibold text-white shadow-xs'
                            : 'font-medium text-[#525252] hover:bg-[#F5F5F3] hover:text-[#141414]',
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon
                            className={cn(
                              'h-4 w-4 shrink-0',
                              item.active ? 'text-white' : 'text-[#737373]',
                            )}
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </span>

                        {item.active ? (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#F25C14]"
                            aria-hidden="true"
                          />
                        ) : item.hasChevron ? (
                          <ChevronRight
                            className="h-3.5 w-3.5 text-[#A3A3A3]"
                            aria-hidden="true"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}

                {group.title === 'LAINNYA' && showLogout ? (
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        onCloseMobile();
                        useAuthStore.getState().logout();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium text-[#525252] transition-colors hover:bg-[#F5F5F3] hover:text-[#141414]"
                    >
                      <LogOut
                        className="h-4 w-4 shrink-0 text-[#737373]"
                        aria-hidden="true"
                      />
                      <span>Logout</span>
                    </button>
                  </li>
                ) : null}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="relative mt-6 overflow-hidden rounded-[20px] bg-[#141414] p-4 text-white">
        <div
          className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#4B220E]/75"
          aria-hidden="true"
        />
        <div className="relative z-10">
          <p className="inline-flex items-center gap-1.5 text-[9px] font-semibold tracking-[0.12em] text-[#A3A3A3] uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#F25C14]"
              aria-hidden="true"
            />
            BUTUH BANTUAN?
          </p>
          <p className="font-montserrat mt-2 text-[15px] leading-snug font-extrabold text-white">
            Panitia siap membantu.
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-[#A3A3A3]">
            Jam layanan 09.00–17.00 WIB.
          </p>

          <Link
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3.5 flex w-full items-center justify-between rounded-full bg-[#F25C14] py-1.5 pr-1.5 pl-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#DC4E0B]"
          >
            <span>Hubungi Panitia</span>
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20"
              aria-hidden="true"
            >
              <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-[248px] shrink-0 border-r border-[#EAEAE6] bg-white lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarContent}
      </aside>

      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi dashboard"
        >
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Tutup latar belakang menu"
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
          />
          <aside className="relative z-10 h-full w-[264px] max-w-[85vw] border-r border-[#EAEAE6] bg-white shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      ) : null}
    </>
  );
}
