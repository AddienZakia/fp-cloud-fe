'use client';

import { cariPeserta } from '@/lib/mock-pengumuman';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Eyebrow } from './Eyebrow';

interface FormErrors {
  nomorPeserta?: string;
  kodePos?: string;
  notFound?: string;
}

export function CekStatusForm() {
  const router = useRouter();
  const [nomorPeserta, setNomorPeserta] = useState('');
  const [kodePos, setKodePos] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleNomorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 9);
    setNomorPeserta(digitsOnly);
    if (errors.nomorPeserta || errors.notFound) {
      setErrors((prev) => ({
        ...prev,
        nomorPeserta: undefined,
        notFound: undefined,
      }));
    }
  };

  const handleKodePosChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 5);
    setKodePos(digitsOnly);
    if (errors.kodePos || errors.notFound) {
      setErrors((prev) => ({
        ...prev,
        kodePos: undefined,
        notFound: undefined,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FormErrors = {};
    if (!/^\d{9}$/.test(nomorPeserta)) {
      nextErrors.nomorPeserta =
        'Nomor peserta wajib terdiri dari 9 digit angka.';
    }
    if (!/^\d{5}$/.test(kodePos)) {
      nextErrors.kodePos = 'Kode pos wajib terdiri dari 5 digit angka.';
    }

    if (nextErrors.nomorPeserta || nextErrors.kodePos) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    // Simulasi jeda singkat pengecekan sebelum navigasi
    // TODO: ganti dengan API call async saat backend pengumuman tersedia
    window.setTimeout(() => {
      const peserta = cariPeserta(nomorPeserta, kodePos);

      if (!peserta) {
        setErrors({
          notFound:
            'Data peserta tidak ditemukan. Pastikan nomor peserta dan kode pos sudah sesuai.',
        });
        setIsLoading(false);
        return;
      }

      const targetPath =
        peserta.status === 'lolos'
          ? `/pengumuman/lolos?no=${encodeURIComponent(peserta.nomorPeserta)}`
          : `/pengumuman/gagal?no=${encodeURIComponent(peserta.nomorPeserta)}`;

      router.push(targetPath);
    }, 250);
  };

  return (
    <div className="rounded-3xl border border-[#E6E5E1] bg-white p-6 shadow-[0_14px_40px_rgba(20,20,20,0.05)] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Eyebrow>CEK STATUS KELOLOSAN</Eyebrow>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E7F8EE] px-2.5 py-1 text-[10px] font-bold tracking-[0.06em] text-[#15803D] uppercase">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#22C55E]"
            aria-hidden="true"
          />
          HASIL TERSEDIA
        </span>
      </div>

      <h2 className="font-montserrat mt-4 text-[21px] font-extrabold tracking-[-0.02em] text-[#141414] sm:text-[23px]">
        Masukkan data peserta
      </h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-[#737373]">
        Gunakan nomor peserta dan kode pos yang terdaftar pada akun OMITS Anda.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="nomor-peserta"
              className="text-[12px] font-semibold text-[#141414]"
            >
              Nomor Peserta
            </label>
            <span className="text-[11px] font-medium text-[#8A8A86]">
              9 digit
            </span>
          </div>
          <input
            id="nomor-peserta"
            name="nomorPeserta"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={9}
            value={nomorPeserta}
            onChange={handleNomorChange}
            placeholder="180101001"
            aria-invalid={Boolean(errors.nomorPeserta)}
            aria-describedby={
              errors.nomorPeserta ? 'nomor-peserta-error' : undefined
            }
            className={cn(
              'w-full rounded-xl border bg-[#F7F7F5] px-4 py-3 text-[14px] font-medium text-[#141414] transition-colors placeholder:text-[#A3A39E] focus:bg-white focus:outline-none focus:ring-2',
              errors.nomorPeserta
                ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/15'
                : 'border-[#E6E5E1] focus:border-[#F25C14] focus:ring-[#F25C14]/15',
            )}
          />
          {errors.nomorPeserta ? (
            <p
              id="nomor-peserta-error"
              role="alert"
              className="mt-1.5 text-[12px] font-medium text-[#DC2626]"
            >
              {errors.nomorPeserta}
            </p>
          ) : null}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="kode-pos"
              className="text-[12px] font-semibold text-[#141414]"
            >
              Kode Pos
            </label>
            <span className="text-[11px] font-medium text-[#8A8A86]">
              5 digit
            </span>
          </div>
          <input
            id="kode-pos"
            name="kodePos"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            value={kodePos}
            onChange={handleKodePosChange}
            placeholder="40123"
            aria-invalid={Boolean(errors.kodePos)}
            aria-describedby={errors.kodePos ? 'kode-pos-error' : undefined}
            className={cn(
              'w-full rounded-xl border bg-[#F7F7F5] px-4 py-3 text-[14px] font-medium text-[#141414] transition-colors placeholder:text-[#A3A39E] focus:bg-white focus:outline-none focus:ring-2',
              errors.kodePos
                ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/15'
                : 'border-[#E6E5E1] focus:border-[#F25C14] focus:ring-[#F25C14]/15',
            )}
          />
          {errors.kodePos ? (
            <p
              id="kode-pos-error"
              role="alert"
              className="mt-1.5 text-[12px] font-medium text-[#DC2626]"
            >
              {errors.kodePos}
            </p>
          ) : null}
        </div>

        {errors.notFound ? (
          <div
            role="alert"
            className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-[12px] font-medium text-[#DC2626]"
          >
            {errors.notFound}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isLoading}
          className="mt-1 flex w-full cursor-pointer items-center justify-between rounded-full bg-[#F25C14] py-2 pr-2 pl-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#DC4E0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] disabled:cursor-not-allowed disabled:opacity-70"
        >
          <span>{isLoading ? 'Memeriksa data...' : 'Cek Pengumuman'}</span>
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20"
            aria-hidden="true"
          >
            <ArrowRight className="h-4 w-4" />
          </span>
        </button>

        <p className="text-[11px] leading-relaxed text-[#8A8A86]">
          Data diproses sesuai kebijakan privasi panitia OMITS.
        </p>
      </form>

      <div className="mt-5 flex items-center justify-between border-t border-[#EFEFEA] pt-4 text-[12px]">
        <span className="text-[#737373]">Butuh bantuan?</span>
        <Link
          href="#panitia"
          className="inline-flex items-center gap-1 font-semibold text-[#F25C14] transition-colors hover:text-[#DC4E0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F25C14]"
        >
          <span>Hubungi panitia</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
