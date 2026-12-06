import { Eyebrow } from '@/components/pengumuman/Eyebrow';
import type { StatusKelolosan } from '@/lib/mock-pengumuman';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface StepCardItem {
  number: string;
  title: string;
  description: string;
  tag?: string;
}

interface LangkahBerikutnyaProps {
  status: StatusKelolosan;
}

const LANGKAH_CONFIG: Record<
  StatusKelolosan,
  {
    eyebrow: string;
    heading: string;
    linkText: string;
    linkHref: string;
    steps: StepCardItem[];
  }
> = {
  lolos: {
    eyebrow: 'LANGKAH SELANJUTNYA',
    heading: 'Tiga langkah menuju final.',
    linkText: 'Baca juknis final',
    // TODO: sambungkan ke URL juknis final resmi
    linkHref: '#juknis-final',
    steps: [
      {
        number: '01',
        tag: 'PRIORITAS',
        title: 'Gabung grup WhatsApp',
        description: 'Konfirmasi kehadiran maksimal 3 hari setelah pengumuman.',
      },
      {
        number: '02',
        title: 'Verifikasi berkas',
        description:
          'Unggah kartu pelajar dan surat izin sekolah melalui dashboard.',
      },
      {
        number: '03',
        title: 'Siapkan babak final',
        description:
          'Simak juknis, jadwal, dan lokasi final di email terdaftar.',
      },
    ],
  },
  gagal: {
    eyebrow: 'LANGKAH BERIKUTNYA',
    heading: 'Tetap ada langkah berikutnya.',
    linkText: 'Baca ketentuan hasil',
    // TODO: sambungkan ke URL ketentuan hasil resmi
    linkHref: '#ketentuan-hasil',
    steps: [
      {
        number: '01',
        tag: 'SARAN',
        title: 'Pelajari rincian nilai',
        description:
          'Lihat pembahasan tiap kategori untuk tahu bagian yang bisa ditingkatkan.',
      },
      {
        number: '02',
        title: 'Ikuti OMITS 20th',
        description:
          'Pendaftaran tahun depan dibuka September 2027. Kami tunggu kamu.',
      },
      {
        number: '03',
        title: 'Tanya panitia',
        description:
          'Hubungi tim kami jika ada pertanyaan tentang hasil atau proses penilaian.',
      },
    ],
  },
};

export function LangkahBerikutnya({ status }: LangkahBerikutnyaProps) {
  const config = LANGKAH_CONFIG[status];
  const isLolos = status === 'lolos';

  return (
    <section
      aria-labelledby="langkah-berikutnya-heading"
      className="mt-10 sm:mt-12"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow>{config.eyebrow}</Eyebrow>
          <h2
            id="langkah-berikutnya-heading"
            className="font-montserrat mt-2.5 text-[28px] leading-[1.1] font-black tracking-[-0.03em] text-[#141414] sm:text-[34px]"
          >
            {config.heading}
          </h2>
        </div>

        <Link
          href={config.linkHref}
          className="hidden items-center gap-1.5 text-[13px] font-semibold text-[#F25C14] transition-colors hover:text-[#DC4E0B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F25C14] md:inline-flex print:hidden"
        >
          <span>{config.linkText}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {config.steps.map((step, index) => {
          const isFirst = index === 0;

          return (
            <article
              key={step.number}
              className={cn(
                'rounded-3xl border p-6 transition-shadow',
                isFirst
                  ? isLolos
                    ? 'border-[#FAD5C3] bg-[#FDE8DD] lg:border-[#E6E5E1] lg:bg-white'
                    : 'border-[#FAD5C3] bg-[#FDE8DD]'
                  : 'border-[#E6E5E1] bg-white',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold',
                    isFirst
                      ? 'bg-[#F25C14] text-white'
                      : 'bg-[#F0EFEA] text-[#525252]',
                  )}
                >
                  {step.number}
                </span>

                {step.tag ? (
                  <span
                    className={cn(
                      'text-[10px] font-bold tracking-[0.08em] text-[#F25C14] uppercase',
                      isLolos
                        ? 'lg:rounded-full lg:bg-[#FDE8DD] lg:px-2.5 lg:py-1'
                        : 'lg:hidden',
                    )}
                  >
                    {step.tag}
                  </span>
                ) : null}
              </div>

              <h3 className="font-montserrat mt-4 text-[17px] font-bold tracking-[-0.015em] text-[#141414]">
                {step.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#737373]">
                {step.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
