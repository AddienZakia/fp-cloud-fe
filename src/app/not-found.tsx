import { BrandLogo } from '@/components/pengumuman/BrandLogo';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <div className="font-inter flex min-h-screen flex-col justify-between bg-[#F5F5F3] text-[#141414]">
      <header className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
        <BrandLogo size="sm" />

        <span className="inline-flex items-center gap-2 rounded-full border border-[#E6E5E1] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#141414] shadow-[0_2px_8px_rgba(20,20,20,0.03)]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#F25C14]"
            aria-hidden="true"
          />
          <span>Error 404</span>
        </span>
      </header>

      <main className="mx-auto flex w-full max-w-[520px] flex-1 flex-col items-center justify-center px-5 py-10">
        <section
          aria-labelledby="not-found-heading"
          className="w-full overflow-hidden rounded-[28px] border border-[#E6E5E1] bg-white shadow-[0_14px_40px_rgba(20,20,20,0.05)]"
        >
          <div className="bg-[#141414] px-7 py-7 text-white sm:px-8">
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] text-[#A3A3A3] uppercase">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#F25C14]"
                aria-hidden="true"
              />
              <span>HALAMAN TIDAK DITEMUKAN</span>
            </p>
            <p className="font-montserrat mt-3 text-[48px] leading-none font-black tracking-[-0.04em] text-white sm:text-[56px]">
              404
            </p>
          </div>

          <div className="p-7 sm:p-8">
            <h1
              id="not-found-heading"
              className="font-montserrat text-[22px] leading-tight font-black tracking-[-0.025em] text-[#141414] sm:text-[24px]"
            >
              Halaman yang Anda cari tidak tersedia.
            </h1>
            <p className="mt-2 text-[13px] leading-relaxed text-[#737373]">
              Tautan mungkin sudah dipindahkan, salah ketik, atau halaman belum
              tersedia. Silakan kembali ke halaman pengumuman atau pendaftaran.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <Link
                href="/pengumuman"
                className="inline-flex flex-1 items-center justify-between rounded-full bg-[#F25C14] py-2.5 pr-2.5 pl-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#DC4E0B]"
              >
                <span>Ke Pengumuman</span>
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/competition/omits/registration"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#E6E5E1] bg-[#FAFAF8] px-5 py-2.5 text-[13px] font-semibold text-[#141414] transition-colors hover:bg-[#F2F2EE]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Daftar OMITS</span>
              </Link>
            </div>
          </div>
        </section>

        <p className="mt-5 text-center text-[11px] font-medium text-[#8A8A86]">
          OMITS 19th · Olimpiade Matematika ITS
        </p>
      </main>

      <div className="h-6 sm:h-10" aria-hidden="true" />
    </div>
  );
}
