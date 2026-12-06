import { Eyebrow } from '@/components/pengumuman/Eyebrow';
import type { PesertaPengumuman } from '@/lib/mock-pengumuman';
import { cn } from '@/lib/utils';

interface ParticipantInfoProps {
  peserta: PesertaPengumuman;
}

export function ParticipantInfo({ peserta }: ParticipantInfoProps) {
  const isLolos = peserta.status === 'lolos';
  const formattedTotal = peserta.totalPeserta.toLocaleString('id-ID');

  const items = [
    {
      label: 'NO PESERTA',
      value: peserta.nomorPeserta,
      desktopOnly: false,
      valueClassName: 'text-[#141414]',
    },
    {
      label: 'REGION',
      value: peserta.region,
      desktopOnly: false,
      valueClassName: 'text-[#141414]',
    },
    {
      label: 'RUANG UJIAN',
      value: peserta.ruangUjian,
      desktopOnly: false,
      valueClassName: 'text-[#141414]',
    },
    {
      label: 'SKOR SEMI FINAL',
      value: `${peserta.skor.toFixed(1)} / 100`,
      desktopOnly: true,
      valueClassName: 'text-[#141414]',
    },
    {
      label: 'PERINGKAT',
      value: `#${peserta.peringkat} dari ${formattedTotal}`,
      desktopOnly: true,
      valueClassName: 'text-[#141414]',
    },
    {
      label: 'STATUS',
      value: isLolos ? 'Terverifikasi' : 'Belum lolos',
      desktopOnly: false,
      valueClassName: isLolos ? 'text-[#16A34A]' : 'text-[#DC2626]',
    },
  ];

  return (
    <div>
      <Eyebrow>
        {isLolos ? 'PESERTA TERVERIFIKASI' : 'PESERTA SEMI FINAL'}
      </Eyebrow>

      <h2 className="font-montserrat mt-2 text-[22px] leading-tight font-black tracking-[-0.025em] text-[#141414] sm:text-[26px]">
        {peserta.nama}
      </h2>
      <p className="mt-1 text-[13px] font-medium text-[#737373]">
        {peserta.sekolah} · {peserta.region}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-3 lg:mt-6 lg:grid-cols-3 lg:gap-3.5">
        {items.map((item) => (
          <div
            key={item.label}
            className={cn(
              'rounded-2xl border border-[#EFEFEA] bg-[#FAFAF8] px-4 py-3.5',
              item.desktopOnly ? 'hidden lg:block' : 'block',
            )}
          >
            <dt className="text-[10px] font-semibold tracking-[0.08em] text-[#8A8A86] uppercase">
              {item.label}
            </dt>
            <dd
              className={cn(
                'mt-1 text-[14px] font-bold sm:text-[15px]',
                item.valueClassName,
              )}
            >
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
