'use client';

import { ArrowRight, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { BrandLogo } from './BrandLogo';

interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Pengumuman', href: '/pengumuman', active: true },
  { label: 'Jadwal', href: '/pengumuman#jadwal' },
  { label: 'Panduan', href: '/pengumuman#panduan' },
  { label: 'OMITS', href: '/competition/omits/registration' },
  { label: 'MISSION', href: '/competition/mission/registration' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E5E1] bg-white/95 backdrop-blur-sm print:hidden">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8 md:h-[72px]">
        <BrandLogo />

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
              className={
                item.active
                  ? 'inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F25C14]'
                  : 'text-[14px] font-medium text-[#737373] transition-colors hover:text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F25C14]'
              }
            >
              {item.active ? (
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#F25C14]"
                  aria-hidden="true"
                />
              ) : null}
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/auth"
            className="text-[14px] font-semibold text-[#141414] transition-colors hover:text-[#F25C14] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F25C14]"
          >
            Masuk
          </Link>
          <Link
            href="/competition/omits/registration"
            className="inline-flex items-center gap-2 rounded-full bg-[#F25C14] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#DC4E0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"
          >
            <span>Daftar OMITS</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#141414] transition-colors hover:bg-[#F5F5F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F25C14] md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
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
          )}
        </button>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav-menu"
          className="border-t border-[#E6E5E1] bg-white px-5 pt-4 pb-6 md:hidden"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={item.active ? 'page' : undefined}
                className={
                  item.active
                    ? 'flex items-center gap-2 rounded-xl bg-[#FFF4EE] px-3.5 py-2.5 text-[14px] font-semibold text-[#141414]'
                    : 'rounded-xl px-3.5 py-2.5 text-[14px] font-medium text-[#525252] transition-colors hover:bg-[#F5F5F3] hover:text-[#141414]'
                }
              >
                {item.active ? (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#F25C14]"
                    aria-hidden="true"
                  />
                ) : null}
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex items-center gap-3 border-t border-[#EFEFEA] pt-4">
            <Link
              href="/auth"
              onClick={() => setMenuOpen(false)}
              className="flex-1 rounded-full border border-[#E6E5E1] py-2.5 text-center text-[13px] font-semibold text-[#141414] transition-colors hover:bg-[#F5F5F3]"
            >
              Masuk
            </Link>
            <Link
              href="/competition/omits/registration"
              onClick={() => setMenuOpen(false)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#F25C14] py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#DC4E0B]"
            >
              <span>Daftar OMITS</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
