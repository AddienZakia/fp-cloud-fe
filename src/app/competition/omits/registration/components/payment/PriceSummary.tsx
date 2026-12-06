import { type PriceBreakdown, formatRupiah } from '../../lib/pricing';

interface PriceSummaryProps {
  pricing: PriceBreakdown;
}

export function PriceSummary({ pricing }: PriceSummaryProps) {
  return (
    <div className="rounded-2xl border border-[#E6E5E1] bg-[#FAFAF8] p-5">
      <dl className="space-y-2.5 text-[13px]">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-[#737373]">
            Biaya pendaftaran · {pricing.participantCount} peserta
          </dt>
          <dd className="font-semibold text-[#141414]">
            {formatRupiah(pricing.baseTotal)}
          </dd>
        </div>

        {pricing.bundleDiscount > 0 ? (
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[#737373]">Diskon bundle 5 orang</dt>
            <dd className="font-semibold text-[#F26B1D]">
              −{formatRupiah(pricing.bundleDiscount)}
            </dd>
          </div>
        ) : null}

        {pricing.promoDiscount > 0 ? (
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[#737373]">Kode promo</dt>
            <dd className="font-semibold text-[#F26B1D]">
              −{formatRupiah(pricing.promoDiscount)}
            </dd>
          </div>
        ) : null}

        <div className="flex items-center justify-between gap-4">
          <dt className="text-[#737373]">Biaya admin</dt>
          <dd className="font-semibold text-[#F26B1D]">
            {formatRupiah(pricing.adminFee)}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex items-center justify-between border-t border-[#E6E5E1] pt-3.5">
        <span className="text-[14px] font-bold text-[#141414]">
          Total pembayaran
        </span>
        <span className="font-montserrat text-[20px] font-black tracking-[-0.02em] text-[#141414]">
          {formatRupiah(pricing.grandTotal)}
        </span>
      </div>
    </div>
  );
}
