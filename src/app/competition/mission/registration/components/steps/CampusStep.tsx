'use client';

import { useGetRegion } from '@/hooks/regions/use-get-region';
import type { CampusData, FieldErrors } from '../../types';
import { CheckboxField } from '../fields/CheckboxField';
import { TextField } from '../fields/TextField';

interface CampusStepProps {
  data: CampusData;
  errors: FieldErrors;
  draftSaved: boolean;
  onChange: <K extends keyof CampusData>(key: K, value: CampusData[K]) => void;
}

export function CampusStep({
  data,
  errors,
  draftSaved,
  onChange,
}: CampusStepProps) {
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
            Data Kampus
          </h2>
          <p className="mt-1 text-[13px] text-[#737373]">
            Lengkapi informasi asal perguruan tinggi dan kode pos tim Anda.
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
          id="campus-univ"
          label="Kampus / Universitas"
          value={data.kampus}
          onChange={(val) => onChange('kampus', val)}
          placeholder="Institut Teknologi Sepuluh Nopember"
          error={errors.kampus}
        />

        <TextField
          id="campus-kodepos"
          label="Kode Pos"
          inputMode="numeric"
          maxLength={5}
          value={data.kodePos}
          onChange={(val) =>
            onChange('kodePos', val.replace(/\D/g, '').slice(0, 5))
          }
          placeholder="60111"
          error={errors.kodePos}
        />
      </div>

      <TextField
        id="campus-alamat"
        label="Alamat Kampus"
        value={data.alamatKampus}
        onChange={(val) => onChange('alamatKampus', val)}
        placeholder="Jl. Teknik Kimia, Keputih, Kec. Sukolilo, Surabaya"
        error={errors.alamatKampus}
      />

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

      <CheckboxField
        id="campus-syarat"
        label="Saya menyetujui syarat & ketentuan MISSION 19th serta kebijakan privasi panitia."
        checked={data.setujuSyarat}
        onChange={(checked) => onChange('setujuSyarat', checked)}
        error={errors.setujuSyarat}
      />
    </div>
  );
}
