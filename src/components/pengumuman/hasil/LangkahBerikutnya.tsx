import { Eyebrow } from '@/components/pengumuman/Eyebrow';
import { cn } from '@/lib/utils';
import type { StatusKelolosan } from './HasilHero';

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
    steps: StepCardItem[];
  }
> = {
  lolos: {
    eyebrow: 'LANGKAH SELANJUTNYA',
    heading: 'Tiga langkah menuju final.',
    steps: [
      {
        number: '01',
        tag: 'PRIORITAS',
        title: 'Gabung grup WhatsApp',
        description:
          'Segera bergabung ke grup resmi finalis melalui tombol di atas.',
      },
      {
        number: '02',
        title: 'Unduh SK pengumuman',
        description: 'Simpan SK resmi kelolosan sesuai jenjang kompetisi Anda.',
      },
      {
        number: '03',
        title: 'Siapkan babak final',
        description:
          'Pantau informasi teknis dan jadwal pelaksanaan melalui grup resmi.',
      },
    ],
  },
  gagal: {
    eyebrow: 'LANGKAH BERIKUTNYA',
    heading: 'Tetap ada langkah berikutnya.',
    steps: [
      {
        number: '01',
        tag: 'SARAN',
        title: 'Pelajari rincian nilai',
        description:
          'Buka dokumen nilai untuk mengetahui capaian Anda di babak semi final.',
      },
      {
        number: '02',
        title: 'Terus berlatih',
        description:
          'Jadikan pengalaman ini bekal untuk kompetisi matematika berikutnya.',
      },
      {
        number: '03',
        title: 'Tanya panitia',
        description:
          'Hubungi panitia jika ada pertanyaan mengenai data pengumuman.',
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
      <div>
        <Eyebrow>{config.eyebrow}</Eyebrow>
        <h2
          id="langkah-berikutnya-heading"
          className="font-montserrat mt-2.5 text-[28px] leading-[1.1] font-black tracking-[-0.03em] text-[#141414] sm:text-[34px]"
        >
          {config.heading}
        </h2>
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
