import { PRICING_CONFIG } from '../lib/constants';
import { formatRupiah } from '../lib/pricing';
import type { OmitsSubType, RegistrationScheme } from '../types';

interface BundleDiscountCardProps {
  scheme?: RegistrationScheme;
  subType?: OmitsSubType | '';
  description?: string;
}

export function BundleDiscountCard({
  scheme = 'bundle',
  subType = '',
  description,
}: BundleDiscountCardProps) {
  const isBundle = scheme === 'bundle';
  const unitPrice = subType ? PRICING_CONFIG.prices[subType] : 85000;

  return (
    <div className="rounded-2xl bg-[#111111] p-5 text-white">
      <p className="text-[10px] font-bold tracking-[0.12em] text-[#F26B1D] uppercase">
        {isBundle ? 'BUNDLE 5 ORANG' : 'PENDAFTARAN INDIVIDU'}
      </p>
      <p className="font-montserrat mt-1.5 text-[20px] font-black tracking-[-0.02em]">
        {isBundle ? 'Hemat Rp25.000' : `${formatRupiah(unitPrice)} / orang`}
      </p>
      <p className="mt-1 text-[11px] leading-relaxed text-[#A3A3A3]">
        {description ??
          (isBundle
            ? 'Otomatis diterapkan saat 5 peserta terisi lengkap.'
            : 'Upgrade ke bundle 5 orang kapan saja untuk hemat Rp25.000.')}
      </p>
    </div>
  );
}
