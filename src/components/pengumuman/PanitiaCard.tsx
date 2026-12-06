import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Eyebrow } from './Eyebrow';

export function PanitiaCard() {
  return (
    <aside
      id="panitia"
      aria-labelledby="panitia-card-heading"
      className="relative overflow-hidden rounded-3xl bg-[#141414] p-6 text-white shadow-[0_16px_40px_rgba(20,20,20,0.14)] sm:p-8"
    >
      {/* Decorative circles */}
      <div
        className="pointer-events-none absolute -top-14 -right-14 h-44 w-44 rounded-full bg-[#4B220E]/75"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-12 -bottom-16 h-40 w-40 rounded-full border border-white/10"
        aria-hidden="true"
      />

      <div className="relative z-10">
        <Eyebrow className="text-[#A3A3A3]">PANITIA OMITS</Eyebrow>

        <h3
          id="panitia-card-heading"
          className="font-montserrat mt-3 text-[26px] leading-[1.12] font-black tracking-[-0.025em] text-white sm:text-[30px]"
        >
          Panitia siap membantu.
        </h3>

        <p className="mt-3 text-[13px] leading-relaxed text-[#A3A3A3] sm:text-[14px]">
          Jam layanan 09.00–17.00 WIB pada hari kerja. Respon maksimal 1×24 jam.
        </p>

        <dl className="mt-6 divide-y divide-white/10 border-t border-b border-white/10 text-[13px]">
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="text-[#A3A3A3]">WhatsApp</dt>
            <dd className="font-semibold text-white">+62 812 3456 7890</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="text-[#A3A3A3]">Email</dt>
            <dd className="font-semibold text-white">halo@omits.id</dd>
          </div>
        </dl>

        <div className="mt-6">
          {/* TODO: sambungkan ke tautan WhatsApp resmi panitia */}
          <Link
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#F25C14] px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#DC4E0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Hubungi Panitia</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
