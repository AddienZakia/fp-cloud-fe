import { Eyebrow } from './Eyebrow';
import { PanitiaCard } from './PanitiaCard';

const GUIDE_ITEMS = [
  {
    number: '01',
    title: 'Nomor peserta',
    description:
      'Sembilan digit, tertulis pada kartu peserta dan email konfirmasi.',
  },
  {
    number: '02',
    title: 'Kode pos',
    description:
      'Lima digit sesuai alamat sekolah atau institusi yang didaftarkan.',
  },
];

export function PanduanCepat() {
  return (
    <section
      id="panduan"
      aria-labelledby="panduan-heading"
      className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8 md:py-14"
    >
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-6">
        {/* Header + Guide Items (Mobile first, Desktop top-left) */}
        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
          <Eyebrow>PANDUAN CEPAT</Eyebrow>
          <h2
            id="panduan-heading"
            className="font-montserrat mt-2.5 text-[28px] leading-[1.12] font-black tracking-[-0.03em] text-[#141414] sm:text-[34px] lg:text-[38px]"
          >
            Siapkan dua hal, hasilnya langsung terlihat.
          </h2>
          <p className="mt-3 max-w-[540px] text-[14px] leading-relaxed text-[#6B6B6B] sm:text-[15px]">
            Tidak perlu membuat akun baru atau mengunggah berkas. Cukup data
            yang sudah Anda terima saat pendaftaran.
          </p>

          <div className="mt-6 divide-y divide-[#EFEFEA] rounded-3xl border border-[#E6E5E1] bg-white px-5 py-2 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-0 lg:divide-y-0 lg:space-y-4">
            {GUIDE_ITEMS.map((item) => (
              <div
                key={item.number}
                className="flex items-start gap-3.5 py-3.5 lg:py-0"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FDE8DD] text-[12px] font-bold text-[#F25C14]">
                  {item.number}
                </span>
                <div>
                  <h3 className="text-[14px] font-bold text-[#141414]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-[#737373]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PanitiaCard (Mobile second, Desktop right column spanning both rows) */}
        <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
          <PanitiaCard />
        </div>

        {/* Info Box (Mobile third after PanitiaCard, Desktop bottom-left) */}
        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2">
          <div className="flex items-start gap-2.5 rounded-2xl border border-[#E6E5E1] bg-white px-4 py-3.5 text-[12px] leading-relaxed text-[#525252] sm:items-center">
            <span
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F25C14] sm:mt-0"
              aria-hidden="true"
            />
            <p>
              Data tidak ditemukan? Pastikan tidak ada spasi dan nomor sudah
              terdaftar sebagai peserta semi final.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
