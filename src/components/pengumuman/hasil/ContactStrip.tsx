'use client';

import type { StatusKelolosan } from '@/lib/mock-pengumuman';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface ContactStripProps {
  status: StatusKelolosan;
}

export function ContactStrip({ status }: ContactStripProps) {
  const isLolos = status === 'lolos';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#E6E5E1] bg-white p-5 lg:mt-5 lg:flex-row lg:items-center lg:justify-between lg:rounded-3xl lg:px-7 lg:py-5 print:hidden">
      <div className="flex items-start gap-2.5 lg:items-center">
        <span
          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F25C14] lg:mt-0"
          aria-hidden="true"
        />
        <p className="text-[12px] leading-relaxed text-[#525252] sm:text-[13px]">
          {isLolos
            ? 'Simpan halaman ini sebagai bukti kelolosan sementara.'
            : 'Terima kasih sudah menjadi bagian dari OMITS 19th.'}
        </p>
      </div>

      {isLolos ? (
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex w-full cursor-pointer items-center justify-between rounded-full border border-[#E6E5E1] bg-white py-2.5 pr-4 pl-6 text-[13px] font-semibold text-[#141414] transition-colors hover:bg-[#F5F5F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F25C14] lg:w-auto lg:justify-center lg:gap-2 lg:px-5 lg:py-2"
        >
          <span>Unduh bukti</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      ) : (
        /* TODO: sambungkan ke tautan WhatsApp resmi panitia */
        <Link
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-between rounded-full border border-[#E6E5E1] bg-white py-2.5 pr-4 pl-6 text-[13px] font-semibold text-[#141414] transition-colors hover:bg-[#F5F5F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F25C14] lg:w-auto lg:justify-center lg:gap-2 lg:px-5 lg:py-2"
        >
          <span>Hubungi Panitia</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
