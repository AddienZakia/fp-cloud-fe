import { BrandLogo } from '@/components/pengumuman/BrandLogo';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export function HasilHeaderMobile() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E5E1] bg-white md:hidden print:hidden">
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between px-5">
        <BrandLogo size="sm" />
        <Link
          href="/pengumuman"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#737373] transition-colors hover:text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F25C14]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Kembali</span>
        </Link>
      </div>
    </header>
  );
}
