'use client';

import { cn } from '@/lib/utils';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Eyebrow } from './Eyebrow';

interface FaqItem {
  question: string;
  answer: string;
  desktopOnly?: boolean;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Kapan hasil semi final diumumkan?',
    answer:
      'Hasil resmi tersedia pada 14 November 2026, pukul 10.00 WIB melalui halaman ini.',
  },
  {
    question: 'Kenapa data peserta saya tidak ditemukan?',
    answer:
      'Pastikan nomor peserta sembilan digit dan kode pos lima digit sudah sesuai data pendaftaran.',
  },
  {
    question: 'Apakah hasil bisa berubah setelah diumumkan?',
    answer:
      'Perubahan hanya dilakukan panitia jika ditemukan kekeliruan data. Pantau email dan grup resmi.',
    desktopOnly: true,
  },
  {
    question: 'Apa langkah selanjutnya jika saya lolos?',
    answer:
      'Unduh SK pengumuman, bergabung ke grup WhatsApp finalis, dan siapkan berkas verifikasi.',
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto max-w-[1240px] px-5 pt-8 pb-16 sm:px-8 md:pt-12 md:pb-20"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow>PERTANYAAN UMUM</Eyebrow>
          <h2
            id="faq-heading"
            className="font-montserrat mt-2.5 text-[28px] leading-[1.1] font-black tracking-[-0.03em] text-[#141414] sm:text-[34px] lg:text-[38px]"
          >
            Hal yang sering ditanyakan.
          </h2>
        </div>

        <Link
          href="#faq"
          className="hidden items-center gap-1.5 text-[13px] font-semibold text-[#F25C14] transition-colors hover:text-[#DC4E0B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F25C14] md:inline-flex"
        >
          <span>Lihat semua FAQ</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-7 divide-y divide-[#E6E5E1] md:divide-[#EFEFEA] md:rounded-3xl md:border md:border-[#E6E5E1] md:bg-white md:px-8 md:py-2 md:shadow-[0_4px_20px_rgba(20,20,20,0.03)]">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const buttonId = `faq-button-${index}`;

          return (
            <div
              key={item.question}
              className={cn(item.desktopOnly ? 'hidden md:block' : 'block')}
            >
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#F25C14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F25C14] md:py-6"
              >
                <span className="text-[14px] font-bold text-[#141414] sm:text-[15px]">
                  {item.question}
                </span>
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E6E5E1] bg-white text-[#525252]"
                  aria-hidden="true"
                >
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                </span>
              </button>

              {isOpen ? (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="pr-10 pb-5 text-[13px] leading-relaxed text-[#737373] sm:text-[14px]"
                >
                  {item.answer}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
