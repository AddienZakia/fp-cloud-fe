'use client';

import { CheckboxField } from '@/app/competition/mission/registration/components/fields/CheckboxField';
import { FileUpload } from '@/app/competition/mission/registration/components/fields/FileUpload';
import { SelectField } from '@/app/competition/mission/registration/components/fields/SelectField';
import { TextField } from '@/app/competition/mission/registration/components/fields/TextField';
import { cn } from '@/lib/utils';
import {
  JENJANG_OPTIONS,
  PROVINCE_CITY_MAP,
  PROVINCE_OPTIONS,
} from '../../lib/constants';
import type {
  FieldErrors,
  PendaftarData,
  RegistrationScheme,
} from '../../types';

interface PendaftarStepProps {
  data: PendaftarData;
  errors: FieldErrors;
  draftSaved: boolean;
  onChange: <K extends keyof PendaftarData>(
    key: K,
    value: PendaftarData[K],
  ) => void;
}

const SCHEME_OPTIONS: {
  value: RegistrationScheme;
  title: string;
  badge?: string;
  subtitle: string;
}[] = [
  {
    value: 'bundle',
    title: 'Bundle 5 Orang',
    badge: 'Hemat Rp25.000',
    subtitle: 'Daftar 5 peserta sekaligus dalam 1 formulir.',
  },
  {
    value: 'individu',
    title: 'Individu',
    subtitle: 'Daftar 1 peserta perorangan.',
  },
];

export function PendaftarStep({
  data,
  errors,
  draftSaved,
  onChange,
}: PendaftarStepProps) {
  const cityOptions = (PROVINCE_CITY_MAP[data.provinsi] ?? []).map((city) => ({
    value: city,
    label: city,
  }));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] text-[#737373] uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#F26B1D]"
              aria-hidden="true"
            />
            <span>LANGKAH 1 DARI 3</span>
          </p>
          <h2 className="font-montserrat mt-1.5 text-[24px] font-black tracking-[-0.025em] text-[#111111] sm:text-[26px]">
            Data Pendaftar
          </h2>
          <p className="mt-1 text-[13px] text-[#737373]">
            Lengkapi informasi akun dan kontak yang dapat dihubungi panitia.
          </p>
        </div>

        {draftSaved ? (
          <span className="hidden items-center gap-1.5 rounded-full bg-[#E7F8EE] px-3 py-1 text-[10px] font-bold tracking-[0.06em] text-[#15803D] uppercase lg:inline-flex">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#22C55E]"
              aria-hidden="true"
            />
            DRAFT TERSIMPAN
          </span>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <TextField
          id="pendaftar-nama"
          label="Nama Lengkap"
          value={data.namaLengkap}
          onChange={(val) => onChange('namaLengkap', val)}
          placeholder="Nadia Putri Ramadhani"
          error={errors.namaLengkap}
        />

        <TextField
          id="pendaftar-email"
          label="Email"
          type="email"
          inputMode="email"
          value={data.email}
          onChange={(val) => onChange('email', val)}
          placeholder="nadia@email.com"
          error={errors.email}
        />

        <TextField
          id="pendaftar-wa"
          label="No. WhatsApp"
          type="tel"
          inputMode="tel"
          value={data.noWhatsapp}
          onChange={(val) => onChange('noWhatsapp', val)}
          placeholder="0812 3456 7890"
          error={errors.noWhatsapp}
        />

        <TextField
          id="pendaftar-sekolah"
          label="Institusi / Sekolah"
          value={data.sekolah}
          onChange={(val) => onChange('sekolah', val)}
          placeholder="SMAN 1 Bandung"
          error={errors.sekolah}
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <SelectField
          id="pendaftar-provinsi"
          label="Provinsi"
          value={data.provinsi}
          onChange={(val) => onChange('provinsi', val)}
          options={PROVINCE_OPTIONS}
          placeholder="Jawa Barat"
          error={errors.provinsi}
        />

        <SelectField
          id="pendaftar-kota"
          label="Kota"
          value={data.kota}
          onChange={(val) => onChange('kota', val)}
          options={cityOptions}
          placeholder="Kota Bandung"
          disabled={!data.provinsi}
          error={errors.kota}
        />

        <TextField
          id="pendaftar-kodepos"
          label="Kode Pos"
          inputMode="numeric"
          maxLength={5}
          value={data.kodePos}
          onChange={(val) =>
            onChange('kodePos', val.replace(/\D/g, '').slice(0, 5))
          }
          placeholder="40123"
          error={errors.kodePos}
        />

        <SelectField
          id="pendaftar-jenjang"
          label="Kategori"
          value={data.jenjang}
          onChange={(val) => onChange('jenjang', val)}
          options={JENJANG_OPTIONS}
          placeholder="SMA / Sederajat"
          error={errors.jenjang}
        />
      </div>

      {/* Skema Pendaftaran */}
      <fieldset>
        <legend className="mb-2 block text-[12px] font-semibold text-[#141414]">
          Skema Pendaftaran
        </legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SCHEME_OPTIONS.map((option) => {
            const selected = data.skema === option.value;
            return (
              <label
                key={option.value}
                className={cn(
                  'flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3.5 transition-colors',
                  selected
                    ? 'border-[#F26B1D] bg-[#FDE9DD]/55'
                    : 'border-[#E6E5E1] bg-white hover:border-[#D4D3CE]',
                )}
              >
                <input
                  type="radio"
                  name="skema-pendaftaran"
                  value={option.value}
                  checked={selected}
                  onChange={() => onChange('skema', option.value)}
                  className="sr-only"
                />
                <span
                  className={cn(
                    'mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border-2',
                    selected
                      ? 'border-[#F26B1D] bg-[#F26B1D]'
                      : 'border-[#D1D5DB] bg-white',
                  )}
                  aria-hidden="true"
                >
                  {selected ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  ) : null}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[13px] font-bold text-[#141414]">
                      {option.title}
                    </span>
                    {option.badge ? (
                      <span className="rounded-full bg-[#111111] px-2 py-0.5 text-[10px] font-bold text-white">
                        {option.badge}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#737373]">
                    {option.subtitle}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      </fieldset>

      <FileUpload
        id="pendaftar-identitas"
        title="Upload Bukti NISN"
        subtitle="JPG, PNG, atau PDF · Maks 3 MB"
        rightBadgeText="Maks 3 MB"
        value={data.buktiIdentitas}
        onChange={(file) => onChange('buktiIdentitas', file)}
        error={errors.buktiIdentitas}
      />

      <CheckboxField
        id="pendaftar-syarat"
        label="Saya menyetujui syarat & ketentuan OMITS 19th serta kebijakan privasi panitia."
        checked={data.setujuSyarat}
        onChange={(checked) => onChange('setujuSyarat', checked)}
        error={errors.setujuSyarat}
      />
    </div>
  );
}
