import { Eyebrow } from '@/components/pengumuman/Eyebrow';
import { cn } from '@/lib/utils';
import type { AnnouncementData } from '@/types/omits';

interface ParticipantInfoProps {
  peserta: AnnouncementData;
}

export function ParticipantInfo({ peserta }: ParticipantInfoProps) {
  const isLolos = peserta.result === 'Lolos';

  const items = [
    {
      label: 'NO PESERTA',
      value: peserta.participant_number,
      valueClassName: 'text-[#141414]',
    },
    {
      label: 'REGION',
      value: peserta.region,
      valueClassName: 'text-[#141414]',
    },
    {
      label: 'KOMPETISI',
      value:
        peserta.type === 'MISSION'
          ? 'MISSION'
          : `${peserta.type} · ${peserta.sub_type}`,
      valueClassName: 'text-[#141414]',
    },
    {
      label: 'STATUS',
      value: peserta.result,
      valueClassName: isLolos ? 'text-[#16A34A]' : 'text-[#DC2626]',
    },
  ];

  return (
    <div>
      <Eyebrow>{isLolos ? 'PESERTA LOLOS' : 'PESERTA SEMI FINAL'}</Eyebrow>

      <h2 className="font-montserrat mt-2 text-[22px] leading-tight font-black tracking-[-0.025em] text-[#141414] sm:text-[26px]">
        {peserta.name}
      </h2>
      <p className="mt-1 text-[13px] font-medium text-[#737373]">
        {peserta.instance_name} · {peserta.region}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-3 lg:mt-6 lg:gap-3.5">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[#EFEFEA] bg-[#FAFAF8] px-4 py-3.5"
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
