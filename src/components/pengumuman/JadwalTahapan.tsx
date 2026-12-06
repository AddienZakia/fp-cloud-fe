import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Eyebrow } from './Eyebrow';

interface StageItem {
  number: string;
  title: string;
  date?: string;
  description: string;
  isCurrent?: boolean;
  badgeText?: string;
}

const STAGES: StageItem[] = [
  {
    number: '01',
    title: 'Pendaftaran',
    description:
      'Registrasi individu maupun bundle lima peserta untuk seluruh region.',
  },
  {
    number: '02',
    title: 'Semi Final',
    description:
      'Hasil resmi kelolosan babak semi final dapat dicek melalui halaman ini.',
    isCurrent: true,
    badgeText: 'SEDANG BERLANGSUNG',
  },
  {
    number: '03',
    title: 'Final',
    description:
      'Babak puncak OMITS 19th. Informasi teknis tersedia melalui SK dan grup resmi finalis.',
  },
];

export function JadwalTahapan() {
  return (
    <section
      id="jadwal"
      aria-labelledby="jadwal-heading"
      className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8 md:py-14"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow>JADWAL &amp; TAHAPAN</Eyebrow>
          <h2
            id="jadwal-heading"
            className="font-montserrat mt-2.5 text-[28px] leading-[1.1] font-black tracking-[-0.03em] text-[#141414] sm:text-[34px] lg:text-[38px]"
          >
            Tiga tahap, satu tujuan.
          </h2>
        </div>

        <Link
          href="#panduan"
          className="hidden items-center gap-1.5 text-[13px] font-semibold text-[#141414] transition-colors hover:text-[#F25C14] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F25C14] md:inline-flex"
        >
          <span>Panduan lengkap</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
        {STAGES.map((stage) => (
          <article
            key={stage.number}
            className={cn(
              'flex flex-col justify-between rounded-3xl border p-6 transition-shadow sm:p-7',
              stage.isCurrent
                ? 'border-[#141414] bg-[#141414] text-white shadow-[0_14px_34px_rgba(20,20,20,0.14)]'
                : 'border-[#E6E5E1] bg-white text-[#141414] shadow-[0_2px_12px_rgba(20,20,20,0.03)]',
            )}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span
                  className={cn(
                    'text-[12px] font-bold tracking-[0.04em]',
                    stage.isCurrent ? 'text-[#8A8A86]' : 'text-[#A3A39E]',
                  )}
                >
                  {stage.number}
                </span>

                {/* Badge / date pill on mobile, badge or subtle arrow circle on desktop */}
                {stage.isCurrent ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F25C14]/30 bg-[#2B1D16] px-2.5 py-1 text-[9px] font-bold tracking-[0.08em] text-[#F25C14] uppercase sm:text-[10px]">
                    <span
                      className="hidden h-1.5 w-1.5 rounded-full bg-[#F25C14] lg:inline-block"
                      aria-hidden="true"
                    />
                    {stage.badgeText}
                  </span>
                ) : (
                  <>
                    {stage.date ? (
                      <span className="rounded-full bg-[#FDE8DD] px-2.5 py-1 text-[9px] font-bold tracking-[0.06em] text-[#F25C14] uppercase lg:hidden">
                        {stage.date}
                      </span>
                    ) : null}
                    <span
                      className="hidden h-7 w-7 items-center justify-center rounded-full border border-[#E6E5E1] text-[#737373] lg:inline-flex"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </>
                )}
              </div>

              <h3
                className={cn(
                  'font-montserrat mt-4 text-[20px] font-extrabold tracking-[-0.02em] sm:mt-5 sm:text-[22px]',
                  stage.isCurrent ? 'text-white' : 'text-[#141414]',
                )}
              >
                {stage.title}
              </h3>

              {stage.date ? (
                <p
                  className={cn(
                    'mt-1.5 hidden text-[11px] font-bold tracking-[0.06em] uppercase lg:block',
                    stage.isCurrent ? 'text-[#A3A3A3]' : 'text-[#F25C14]',
                  )}
                >
                  {stage.date}
                </p>
              ) : null}

              <p
                className={cn(
                  'mt-2.5 text-[13px] leading-relaxed lg:mt-3',
                  stage.isCurrent ? 'text-[#A3A3A3]' : 'text-[#737373]',
                )}
              >
                {stage.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
