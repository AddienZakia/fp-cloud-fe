import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export function Breadcrumb() {
  return (
    <div className="mb-5 flex items-center justify-between gap-4 sm:mb-6 print:hidden">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-[12px] sm:text-[13px]"
      >
        <Link
          href="/pengumuman"
          className="text-[#737373] transition-colors hover:text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F25C14]"
        >
          Pengumuman
        </Link>
        <span className="text-[#A3A39E]" aria-hidden="true">
          /
        </span>
        <span className="font-semibold text-[#141414]" aria-current="page">
          Hasil semi final
        </span>
      </nav>

      <Link
        href="/pengumuman"
        className="hidden items-center gap-1.5 text-[13px] font-medium text-[#737373] transition-colors hover:text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F25C14] md:inline-flex"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Kembali ke pengumuman</span>
      </Link>
    </div>
  );
}
