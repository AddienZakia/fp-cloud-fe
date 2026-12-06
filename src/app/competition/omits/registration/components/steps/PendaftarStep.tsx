'use client';

import { CheckboxField } from '@/app/competition/mission/registration/components/fields/CheckboxField';
import { SelectField } from '@/app/competition/mission/registration/components/fields/SelectField';
import { TextField } from '@/app/competition/mission/registration/components/fields/TextField';
import { useGetRegion } from '@/hooks/regions/use-get-region';
import { cn } from '@/lib/utils';
import { JENJANG_OPTIONS } from '../../lib/constants';
import type {
  FieldErrors,
  OmitsSubType,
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
  const { data: regionData, isLoading: isRegionLoading } = useGetRegion(
    data.kodePos,
  );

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
            Data Sekolah &amp; Kategori
          </h2>
          <p className="mt-1 text-[13px] text-[#737373]">
            Pilih jenjang, skema pendaftaran, dan lengkapi data sekolah peserta.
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
          id="pendaftar-sekolah"
          label="Institusi / Sekolah"
          value={data.sekolah}
          onChange={(val) => onChange('sekolah', val)}
          placeholder="SMAN 5 Surabaya"
          error={errors.sekolah}
        />

        <SelectField
          id="pendaftar-jenjang"
          label="Kategori Jenjang"
          value={data.jenjang}
          onChange={(val) => onChange('jenjang', val as OmitsSubType | '')}
          options={JENJANG_OPTIONS}
          placeholder="Pilih SD / SMP / SMA"
          error={errors.jenjang}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TextField
            id="pendaftar-alamat"
            label="Alamat Sekolah"
            value={data.alamatSekolah}
            onChange={(val) => onChange('alamatSekolah', val)}
            placeholder="Jl. Kusuma Bangsa No. 21, Surabaya"
            error={errors.alamatSekolah}
          />
        </div>

        <TextField
          id="pendaftar-kodepos"
          label="Kode Pos"
          inputMode="numeric"
          maxLength={5}
          value={data.kodePos}
          onChange={(val) =>
            onChange('kodePos', val.replace(/\D/g, '').slice(0, 5))
          }
          placeholder="60272"
          error={errors.kodePos}
        />
      </div>

      {data.kodePos.length === 5 ? (
        <div className="rounded-2xl border border-[#E6E5E1] bg-[#FAFAF8] px-4 py-3 text-[12px] text-[#525252]">
          {isRegionLoading ? (
            <span>Memeriksa wilayah kode pos...</span>
          ) : regionData ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>
                {regionData.district}, {regionData.regency},{' '}
                {regionData.province}
              </span>
              <span className="rounded-full bg-[#FDE9DD] px-2.5 py-0.5 text-[10px] font-bold text-[#F26B1D] uppercase">
                {regionData.region}
              </span>
            </div>
          ) : (
            <span>Kode pos {data.kodePos} siap didaftarkan.</span>
          )}
        </div>
      ) : null}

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
