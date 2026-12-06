'use client';

import { BrandLogo } from '@/components/pengumuman/BrandLogo';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface ShortlinkTarget {
  displayUrl: string;
  href: string;
}

const SLUG_TARGETS: Record<string, ShortlinkTarget> = {
  'omits-19th': {
    displayUrl: 'omits.id/pengumuman/lolos',
    href: '/pengumuman/lolos',
  },
  pengumuman: {
    displayUrl: 'omits.id/pengumuman',
    href: '/pengumuman',
  },
  daftar: {
    displayUrl: 'omits.id/competition/omits/registration',
    href: '/competition/omits/registration',
  },
  omits: {
    displayUrl: 'omits.id/competition/omits/registration',
    href: '/competition/omits/registration',
  },
  mission: {
    displayUrl: 'omits.id/competition/mission/registration',
    href: '/competition/mission/registration',
  },
  registrasi: {
    displayUrl: 'omits.id/registrasi-penyisihan',
    href: '/registrasi-penyisihan',
  },
};

function resolveTarget(slug: string): ShortlinkTarget {
  const normalized = slug.trim().toLowerCase();
  if (SLUG_TARGETS[normalized]) {
    return SLUG_TARGETS[normalized];
  }
  return {
    displayUrl: 'omits.id/pengumuman/lolos',
    href: '/pengumuman',
  };
}

interface ShortlinkRedirectViewProps {
  slug: string;
}

export function ShortlinkRedirectView({ slug }: ShortlinkRedirectViewProps) {
  const router = useRouter();
  const target = resolveTarget(slug);
  const [progress, setProgress] = useState(62);

  useEffect(() => {
    const start = performance.now();
    const duration = 2200;
    let rafId = 0;
    let redirected = false;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      const nextValue = Math.round(62 + ratio * 38);
      setProgress(nextValue);

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else if (!redirected) {
        redirected = true;
        router.replace(target.href);
      }
    };

    const delayTimer = window.setTimeout(() => {
      rafId = window.requestAnimationFrame(tick);
    }, 350);

    return () => {
      window.clearTimeout(delayTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, [router, target.href]);

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="font-inter flex min-h-screen flex-col justify-between bg-[#F5F5F3] text-[#141414]">
      {/* Top Bar */}
      <header className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
        <BrandLogo size="sm" />

        <span className="inline-flex items-center gap-2 rounded-full border border-[#E6E5E1] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#141414] shadow-[0_2px_8px_rgba(20,20,20,0.03)]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#22C55E]"
            aria-hidden="true"
          />
          <span className="sm:hidden">Aman</span>
          <span className="hidden sm:inline">Sistem aman</span>
        </span>
      </header>

      {/* Center Card */}
      <main className="mx-auto flex w-full max-w-[460px] flex-1 flex-col items-center justify-center px-5 py-10">
        <section
          aria-labelledby="memuat-tautan-heading"
          className="w-full rounded-[28px] border border-[#E6E5E1] bg-white p-7 shadow-[0_14px_40px_rgba(20,20,20,0.05)] sm:p-8"
        >
          {/* Card Eyebrow & Slug */}
          <div className="flex items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] text-[#737373] uppercase">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#F25C14]"
                aria-hidden="true"
              />
              <span>REDIRECTING</span>
            </p>
            <span className="text-[11px] font-medium text-[#8A8A86]">
              m/{slug}
            </span>
          </div>

          {/* Circular Progress Ring */}
          <div className="mt-7 flex justify-center">
            <div className="relative flex h-[108px] w-[108px] items-center justify-center">
              <svg
                className="h-full w-full -rotate-90"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="#EFEFEA"
                  strokeWidth="3"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="#FDE5D7"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="#F25C14"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>

              <span
                className="absolute top-[2px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#F25C14]"
                aria-hidden="true"
              />

              <div className="absolute flex h-[62px] w-[62px] items-center justify-center rounded-full bg-[#F25C14] shadow-xs">
                <span className="font-montserrat text-[16px] font-black text-white tabular-nums">
                  {progress}%
                </span>
              </div>
            </div>
          </div>

          {/* Heading & Description */}
          <div className="mt-5 text-center">
            <h1
              id="memuat-tautan-heading"
              className="font-montserrat text-[24px] leading-tight font-black tracking-[-0.03em] text-[#141414] sm:text-[26px]"
            >
              Memuat Tautan...
            </h1>
            <p className="mx-auto mt-2 max-w-[300px] text-[13px] leading-relaxed text-[#737373]">
              Mohon tunggu sebentar, Anda sedang diarahkan ke halaman tujuan.
            </p>
          </div>

          {/* Linear Progress Bar */}
          <div
            className="mt-6 h-1 w-full overflow-hidden rounded-full bg-[#EFEFEA]"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres pengalihan tautan"
          >
            <div
              className="h-full rounded-full bg-[#F25C14] transition-[width] duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Metadata Table */}
          <dl className="mt-6 space-y-2.5 border-t border-[#EFEFEA] pt-5 text-[12px]">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#8A8A86]">Tujuan</dt>
              <dd className="truncate font-semibold text-[#141414]">
                {target.displayUrl}
              </dd>
            </div>
            <div className="hidden items-center justify-between gap-4 sm:flex">
              <dt className="text-[#8A8A86]">Pelindung tautan</dt>
              <dd className="font-semibold text-[#141414]">Aktif · SSL</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#8A8A86]">Status</dt>
              <dd className="font-semibold text-[#141414]">
                {progress >= 100 ? 'Mengarahkan...' : 'Mengalihkan...'}
              </dd>
            </div>
          </dl>

          {/* Back to Home Button */}
          <Link
            href="/"
            className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#E6E5E1] bg-[#FAFAF8] text-[12px] font-semibold text-[#141414] transition-colors hover:bg-[#F2F2EE]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kembali ke beranda</span>
          </Link>
        </section>

        <p className="mt-5 text-center text-[11px] font-medium text-[#8A8A86]">
          <span className="sm:hidden">OMITS 19th · Tautan pendek resmi</span>
          <span className="hidden sm:inline">
            OMITS 19th · Tautan pendek resmi panitia
          </span>
        </p>
      </main>

      <div className="h-6 sm:h-10" aria-hidden="true" />
    </div>
  );
}
