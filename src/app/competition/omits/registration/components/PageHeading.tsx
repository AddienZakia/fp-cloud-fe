import { ArrowRight, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export function PageHeading() {
  return (
    <div className="mt-6 sm:mt-7">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-[12px] text-[#737373]"
      >
        <Link href="/pengumuman" className="hover:text-[#141414]">
          Pengumuman
        </Link>
        <ChevronRight
          className="h-3.5 w-3.5 text-[#A3A39E]"
          aria-hidden="true"
        />
        <Link
          href="/competition/omits/registration"
          className="hover:text-[#141414]"
        >
          Pendaftaran
        </Link>
        <ChevronRight
          className="h-3.5 w-3.5 text-[#A3A39E]"
          aria-hidden="true"
        />
        <span className="font-semibold text-[#141414]" aria-current="page">
          OMITS
        </span>
      </nav>

      <p className="mt-3 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] text-[#737373] uppercase sm:text-[11px]">
        <span
          className="h-1.5 w-1.5 rounded-full bg-[#F26B1D]"
          aria-hidden="true"
        />
        <span>PENDAFTARAN OMITS · 2026</span>
      </p>

      <div className="mt-2 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="font-montserrat text-[30px] leading-[1.08] font-black tracking-[-0.03em] text-[#111111] sm:text-[38px]">
            Pendaftaran OMITS
          </h1>
          <p className="mt-1.5 text-[14px] text-[#737373] sm:text-[15px]">
            Individu atau bundle lima orang. Satu formulir, satu langkah lagi.
          </p>
        </div>

        <p className="hidden items-center gap-1.5 text-[13px] lg:inline-flex">
          <span className="text-[#737373]">Butuh bantuan?</span>
          <Link
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#F26B1D] hover:underline"
          >
            <span>Hubungi panitia</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </p>
      </div>
    </div>
  );
}
