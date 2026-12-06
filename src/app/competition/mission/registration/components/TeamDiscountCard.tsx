interface TeamDiscountCardProps {
  description?: string;
}

export function TeamDiscountCard({
  description = 'Otomatis diterapkan untuk pendaftaran tim.',
}: TeamDiscountCardProps) {
  return (
    <div className="rounded-2xl bg-[#111111] p-5 text-white">
      <p className="text-[10px] font-bold tracking-[0.12em] text-[#F26B1D] uppercase">
        TIM 2 ORANG
      </p>
      <p className="font-montserrat mt-1.5 text-[20px] font-black tracking-[-0.02em]">
        Hemat Rp10.000
      </p>
      <p className="mt-1 text-[11px] leading-relaxed text-[#A3A3A3]">
        {description}
      </p>
    </div>
  );
}
