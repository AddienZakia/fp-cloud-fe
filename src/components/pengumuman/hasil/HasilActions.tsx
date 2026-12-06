import type { StatusKelolosan } from '@/lib/mock-pengumuman';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface ActionButtonConfig {
  label: string;
  href: string;
  tone: 'orange' | 'outline' | 'dark';
  external?: boolean;
}

interface HasilActionsProps {
  status: StatusKelolosan;
}

const ACTIONS_CONFIG: Record<
  StatusKelolosan,
  {
    footnote: string;
    buttons: ActionButtonConfig[];
  }
> = {
  lolos: {
    footnote: 'SK pengumuman diterbitkan 14 Nov 2026 · 10.00 WIB.',
    buttons: [
      {
        label: 'Gabung Grup WA',
        // TODO: sambungkan ke URL grup WhatsApp finalis asli
        href: 'https://wa.me/6281234567890',
        tone: 'orange',
        external: true,
      },
      {
        label: 'Lihat Nilai',
        // TODO: sambungkan ke URL/API rincian nilai asli
        href: '#rincian-nilai',
        tone: 'outline',
      },
      {
        label: 'SK Pengumuman',
        // TODO: sambungkan ke URL/API unduh SK pengumuman asli
        href: '#sk-pengumuman',
        tone: 'dark',
      },
    ],
  },
  gagal: {
    footnote: 'Hasil semi final bersifat final dan tidak dapat diubah.',
    buttons: [
      {
        label: 'Lihat Nilai',
        // TODO: sambungkan ke URL/API rincian nilai asli
        href: '#rincian-nilai',
        tone: 'orange',
      },
      {
        label: 'Kembali ke Pengumuman',
        href: '/pengumuman',
        tone: 'outline',
      },
    ],
  },
};

const TONE_CLASS: Record<ActionButtonConfig['tone'], string> = {
  orange:
    'bg-[#F25C14] text-white hover:bg-[#DC4E0B] focus-visible:outline-[#141414]',
  outline:
    'border border-[#E6E5E1] bg-white text-[#141414] hover:bg-[#F5F5F3] focus-visible:outline-[#F25C14]',
  dark: 'bg-[#141414] text-white hover:bg-[#2A2A2A] focus-visible:outline-[#F25C14]',
};

const CIRCLE_ARROW_CLASS: Record<ActionButtonConfig['tone'], string> = {
  orange: 'bg-white/20 text-white',
  outline: 'bg-[#F5F5F3] text-[#141414]',
  dark: 'bg-white/15 text-white',
};

export function HasilActions({ status }: HasilActionsProps) {
  const config = ACTIONS_CONFIG[status];

  return (
    <div className="flex flex-col-reverse gap-4 px-6 pb-6 sm:px-8 sm:pb-8 lg:flex-row lg:items-center lg:justify-between lg:border-t lg:border-[#EFEFEA] lg:px-10 lg:py-5 print:hidden">
      <p className="text-center text-[11px] text-[#8A8A86] lg:text-left lg:text-[12px]">
        {config.footnote}
      </p>

      <div className="flex flex-col gap-2.5 lg:flex-row lg:flex-wrap lg:items-center lg:gap-3">
        {config.buttons.map((btn) => (
          <Link
            key={btn.label}
            href={btn.href}
            target={btn.external ? '_blank' : undefined}
            rel={btn.external ? 'noopener noreferrer' : undefined}
            className={cn(
              'inline-flex w-full items-center justify-between rounded-full py-2 pr-2 pl-6 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 lg:w-auto lg:justify-center lg:gap-2 lg:px-5 lg:py-2.5',
              TONE_CLASS[btn.tone],
            )}
          >
            <span>{btn.label}</span>
            <span
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full lg:h-auto lg:w-auto lg:bg-transparent',
                CIRCLE_ARROW_CLASS[btn.tone],
              )}
              aria-hidden="true"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
