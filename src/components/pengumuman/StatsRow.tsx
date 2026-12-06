const STATS = [
  { value: '12.480', label: 'PESERTA SEMI FINAL' },
  { value: '48', label: 'REGION' },
  { value: '1.248', label: 'FINALIS' },
];

export function StatsRow() {
  return (
    <dl className="mt-8 grid grid-cols-3 gap-4 sm:mt-10 sm:gap-8">
      {STATS.map((stat) => (
        <div key={stat.label}>
          <dd className="font-montserrat text-[26px] font-black tracking-[-0.03em] text-[#141414] sm:text-[32px]">
            {stat.value}
          </dd>
          <dt className="mt-1 text-[10px] font-semibold tracking-[0.08em] text-[#737373] uppercase sm:text-[11px]">
            {stat.label}
          </dt>
        </div>
      ))}
    </dl>
  );
}
