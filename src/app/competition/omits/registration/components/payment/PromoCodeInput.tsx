'use client';

interface PromoCodeInputProps {
  value: string;
  onChange: (value: string) => void;
  onApply: () => void;
  status: 'idle' | 'loading' | 'valid' | 'invalid';
}

export function PromoCodeInput({
  value,
  onChange,
  onApply,
  status,
}: PromoCodeInputProps) {
  return (
    <div>
      <div className="flex items-center gap-2.5">
        <label htmlFor="omits-kode-promo" className="sr-only">
          Kode promo (opsional)
        </label>
        <input
          id="omits-kode-promo"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Kode promo (opsional)"
          className="w-full rounded-[14px] border border-[#E6E5E1] bg-[#F7F7F8] px-4 py-3 text-[13px] text-[#141414] placeholder:text-[#9CA3AF] focus:border-[#F26B1D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26B1D]/15"
        />
        <button
          type="button"
          onClick={onApply}
          disabled={status === 'loading'}
          className="shrink-0 cursor-pointer rounded-[14px] bg-[#111111] px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#262626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B1D] disabled:opacity-60"
        >
          {status === 'loading' ? 'Cek...' : 'Terapkan'}
        </button>
      </div>

      {status === 'valid' ? (
        <p className="mt-1.5 text-[12px] font-medium text-[#16A34A]">
          Kode promo berhasil diterapkan (diskon Rp10.000).
        </p>
      ) : null}
      {status === 'invalid' ? (
        <p className="mt-1.5 text-[12px] font-medium text-[#DC2626]">
          Kode promo tidak valid. Coba gunakan OMITS19.
        </p>
      ) : null}
    </div>
  );
}
