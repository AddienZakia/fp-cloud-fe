'use client';

import { CheckboxField } from '@/app/competition/mission/registration/components/fields/CheckboxField';
import { FileUpload } from '@/app/competition/mission/registration/components/fields/FileUpload';
import { PaymentMethodCard } from '@/app/competition/mission/registration/components/payment/PaymentMethodCard';
import { PAYMENT_METHODS } from '../../lib/constants';
import type { PriceBreakdown } from '../../lib/pricing';
import type { FieldErrors, PaymentData } from '../../types';
import { PriceSummary } from '../payment/PriceSummary';
import { PromoCodeInput } from '../payment/PromoCodeInput';

interface PaymentStepProps {
  data: PaymentData;
  pricing: PriceBreakdown;
  promoStatus: 'idle' | 'loading' | 'valid' | 'invalid';
  errors: FieldErrors;
  onChange: <K extends keyof PaymentData>(
    key: K,
    value: PaymentData[K],
  ) => void;
  onApplyPromo: () => void;
}

export function PaymentStep({
  data,
  pricing,
  promoStatus,
  errors,
  onChange,
  onApplyPromo,
}: PaymentStepProps) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] text-[#737373] uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#F26B1D]"
              aria-hidden="true"
            />
            <span>LANGKAH 3 DARI 3</span>
          </p>
          <h2 className="font-montserrat mt-1.5 text-[24px] font-black tracking-[-0.025em] text-[#111111] sm:text-[26px]">
            Detail &amp; Pembayaran
          </h2>
          <p className="mt-1 text-[13px] text-[#737373]">
            Pilih metode pembayaran, unggah bukti, lalu kirim pendaftaran.
          </p>
        </div>

        <span className="hidden items-center gap-1.5 rounded-full bg-[#E7F8EE] px-3 py-1 text-[10px] font-bold tracking-[0.06em] text-[#15803D] uppercase lg:inline-flex">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#22C55E]"
            aria-hidden="true"
          />
          PEMBAYARAN AMAN
        </span>
      </div>

      <fieldset className="space-y-2.5">
        <legend className="sr-only">Metode pembayaran</legend>
        {PAYMENT_METHODS.map((method) => (
          <PaymentMethodCard
            key={method.id}
            method={method}
            selected={data.metode === method.id}
            onSelect={() => onChange('metode', method.id)}
          />
        ))}
      </fieldset>

      <PromoCodeInput
        value={data.kodePromo}
        onChange={(val) => onChange('kodePromo', val)}
        onApply={onApplyPromo}
        status={promoStatus}
      />

      <PriceSummary pricing={pricing} />

      <FileUpload
        id="omits-payment-bukti"
        title="Upload Bukti Pembayaran"
        subtitle="JPG, PNG, atau PDF · Maks 3 MB"
        rightBadgeText="Belum ada file"
        value={data.buktiPembayaran}
        onChange={(file) => onChange('buktiPembayaran', file)}
        error={errors.buktiPembayaran}
      />

      <CheckboxField
        id="omits-payment-pernyataan"
        label="Saya menyatakan data benar dan menyetujui syarat & ketentuan OMITS 19th."
        checked={data.setujuPernyataan}
        onChange={(checked) => onChange('setujuPernyataan', checked)}
        error={errors.setujuPernyataan}
      />
    </div>
  );
}
