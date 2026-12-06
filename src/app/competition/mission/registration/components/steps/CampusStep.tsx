'use client';

import {
  JENJANG_OPTIONS,
  PROVINCE_CITY_MAP,
  PROVINCE_OPTIONS,
} from '../../lib/constants';
import type { CampusData, FieldErrors } from '../../types';
import { CheckboxField } from '../fields/CheckboxField';
import { FileUpload } from '../fields/FileUpload';
import { SelectField } from '../fields/SelectField';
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
            Data Kampus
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
          id="campus-nama"
          label="Nama Lengkap"
          value={data.namaLengkap}
          onChange={(val) => onChange('namaLengkap', val)}
          placeholder="Nadia Putri Ramadhani"
          error={errors.namaLengkap}
        />

        <TextField
          id="campus-email"
          label="Email"
          type="email"
          inputMode="email"
          value={data.email}
          onChange={(val) => onChange('email', val)}
          placeholder="nadia@email.com"
          error={errors.email}
        />

        <TextField
          id="campus-wa"
          label="No. WhatsApp"
          type="tel"
          inputMode="tel"
          value={data.noWhatsapp}
          onChange={(val) => onChange('noWhatsapp', val)}
          placeholder="0812 3456 7890"
          error={errors.noWhatsapp}
        />

        <TextField
          id="campus-univ"
          label="Kampus / Universitas"
          value={data.kampus}
          onChange={(val) => onChange('kampus', val)}
          placeholder="Universitas Indonesia"
          error={errors.kampus}
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <SelectField
          id="campus-provinsi"
          label="Provinsi"
          value={data.provinsi}
          onChange={(val) => onChange('provinsi', val)}
          options={PROVINCE_OPTIONS}
          placeholder="Jawa Barat"
          error={errors.provinsi}
        />

        <SelectField
          id="campus-kota"
          label="Kota / Kabupaten"
          value={data.kota}
          onChange={(val) => onChange('kota', val)}
          options={cityOptions}
          placeholder="Kota Bandung"
          disabled={!data.provinsi}
          error={errors.kota}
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
          placeholder="40123"
          error={errors.kodePos}
        />

        <SelectField
          id="campus-jenjang"
          label="Jenjang"
          value={data.jenjang}
          onChange={(val) => onChange('jenjang', val)}
          options={JENJANG_OPTIONS}
          placeholder="S1 / D3 / D4"
          error={errors.jenjang}
        />
      </div>

      <FileUpload
        id="campus-identitas"
        title="Upload Bukti Nomor Identitas"
        subtitle="Format JPG, JPEG, PNG, atau PDF · Maks 3 MB"
        rightBadgeText="Maks 3 MB"
        value={data.buktiIdentitas}
        onChange={(file) => onChange('buktiIdentitas', file)}
        error={errors.buktiIdentitas}
      />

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
