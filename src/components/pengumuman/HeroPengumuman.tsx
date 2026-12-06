import { CekStatusForm } from './CekStatusForm';
import { Eyebrow } from './Eyebrow';
import { StatsRow } from './StatsRow';

const TRUST_BADGES = [
  'Data resmi panitia',
  'Hasil real-time',
  'Bantuan 09.00–17.00 WIB',
];

export function HeroPengumuman() {
  return (
    <section
      aria-labelledby="hero-pengumuman-heading"
      className="mx-auto max-w-[1240px] px-5 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-16 lg:pt-14"
    >
      <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7 lg:pt-2">
          <Eyebrow>PENGUMUMAN SEMI FINAL 2026</Eyebrow>

          <h1
            id="hero-pengumuman-heading"
            className="font-montserrat mt-4 text-[42px] leading-[0.98] font-black tracking-[-0.035em] text-[#141414] sm:text-[54px] lg:text-[66px]"
          >
            Cek Hasil
            <br />
            Pengumuman
          </h1>

          <p className="mt-5 max-w-[540px] text-[15px] leading-relaxed text-[#6B6B6B] sm:text-[17px]">
            Masukkan nomor peserta dan kode pos untuk melihat status kelolosan
            Anda pada babak semi final OMITS 19th. Hasil diperbarui langsung
            dari data panitia.
          </p>

          <StatsRow />

          <ul className="mt-9 hidden flex-wrap items-center gap-6 text-[12px] font-medium text-[#6B6B6B] lg:flex">
            {TRUST_BADGES.map((badge) => (
              <li key={badge} className="inline-flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#22C55E]"
                  aria-hidden="true"
                />
                <span>{badge}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <CekStatusForm />
        </div>
      </div>
    </section>
  );
}
