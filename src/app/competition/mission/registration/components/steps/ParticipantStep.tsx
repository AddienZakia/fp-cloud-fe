'use client';

import {
  GENDER_OPTIONS,
  JENJANG_OPTIONS,
  SEMESTER_OPTIONS,
} from '../../lib/constants';
import type { FieldErrors, ParticipantData } from '../../types';
import { CheckboxField } from '../fields/CheckboxField';
import { FileUpload } from '../fields/FileUpload';
import { SelectField } from '../fields/SelectField';
import { TextField } from '../fields/TextField';

interface ParticipantStepProps {
  index: 0 | 1;
  data: ParticipantData;
  errors: FieldErrors;
  onChange: <K extends keyof ParticipantData>(
    index: 0 | 1,
    key: K,
    value: ParticipantData[K],
  ) => void;
}

export function ParticipantStep({
  index,
  data,
  errors,
  onChange,
}: ParticipantStepProps) {
  const participantNum = index + 1;
  const orderWord = index === 0 ? 'pertama' : 'kedua';
  const namePlaceholder = index === 0 ? 'Raka Pratama' : 'Salsa Nabila';
  const emailPlaceholder = index === 0 ? 'raka@email.com' : 'salsa@email.com';

  return (
    <div className="space-y-5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] text-[#737373] uppercase">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#F26B1D]"
                aria-hidden="true"
              />
              <span>
                LANGKAH 2 DARI 3<span className="hidden lg:inline"> · TIM</span>
              </span>
            </p>
            <h2 className="font-montserrat mt-1.5 text-[24px] font-black tracking-[-0.025em] text-[#111111] sm:text-[26px]">
              Data Peserta {participantNum}
            </h2>
          </div>

          <span className="hidden items-center gap-1.5 rounded-full bg-[#FDE9DD] px-3 py-1 text-[10px] font-bold tracking-[0.06em] text-[#F26B1D] uppercase lg:inline-flex">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#F26B1D]"
              aria-hidden="true"
            />
            PESERTA {participantNum} / 2
          </span>
        </div>

        <p className="mt-1 text-[13px] text-[#737373]">
          Lengkapi data peserta {orderWord}. Kamu bisa berpindah peserta kapan
          saja.
        </p>

        {/* Progress bar 2 segmen (desktop) */}
        <div className="mt-4 hidden grid-cols-2 gap-2 lg:grid">
          <span className="h-1 rounded-full bg-[#F26B1D]" />
          <span
            className={
              index === 1
                ? 'h-1 rounded-full bg-[#F26B1D]'
                : 'h-1 rounded-full bg-[#ECEBE7]'
            }
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <TextField
          id={`p${participantNum}-nama`}
          label="Nama Lengkap"
          value={data.namaLengkap}
          onChange={(val) => onChange(index, 'namaLengkap', val)}
          placeholder={namePlaceholder}
          error={errors.namaLengkap}
        />

        <TextField
          id={`p${participantNum}-nim`}
          label="NIM"
          inputMode="numeric"
          value={data.nim}
          onChange={(val) => onChange(index, 'nim', val)}
          placeholder="0091234567"
          error={errors.nim}
        />

        <SelectField
          id={`p${participantNum}-jenjang`}
          label="Jenjang"
          value={data.jenjang}
          onChange={(val) => onChange(index, 'jenjang', val)}
          options={JENJANG_OPTIONS}
          placeholder="S1 / D3 / D4"
          error={errors.jenjang}
        />

        <SelectField
          id={`p${participantNum}-semester`}
          label="Semester"
          value={data.semester}
          onChange={(val) => onChange(index, 'semester', val)}
          options={SEMESTER_OPTIONS}
          placeholder="4"
          error={errors.semester}
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <TextField
          id={`p${participantNum}-tgl`}
          label="Tanggal Lahir"
          value={data.tanggalLahir}
          onChange={(val) => onChange(index, 'tanggalLahir', val)}
          placeholder="12 Mei 2008"
          error={errors.tanggalLahir}
        />

        <SelectField
          id={`p${participantNum}-gender`}
          label="Jenis Kelamin"
          value={data.jenisKelamin}
          onChange={(val) => onChange(index, 'jenisKelamin', val)}
          options={GENDER_OPTIONS}
          placeholder="Laki-laki"
          error={errors.jenisKelamin}
        />

        <TextField
          id={`p${participantNum}-email`}
          label="Email Peserta"
          type="email"
          inputMode="email"
          value={data.email}
          onChange={(val) => onChange(index, 'email', val)}
          placeholder={emailPlaceholder}
          error={errors.email}
        />

        <TextField
          id={`p${participantNum}-wa`}
          label="No. WhatsApp Peserta"
          type="tel"
          inputMode="tel"
          value={data.noWhatsapp}
          onChange={(val) => onChange(index, 'noWhatsapp', val)}
          placeholder="0812 9876 5432"
          error={errors.noWhatsapp}
        />
      </div>

      <FileUpload
        id={`p${participantNum}-identitas`}
        title={`Upload Bukti Nomor Identitas Peserta ${participantNum}`}
        subtitle="JPG, PNG, atau PDF · Maks 3 MB"
        rightBadgeText="Maks 3 MB"
        value={data.buktiIdentitas}
        onChange={(file) => onChange(index, 'buktiIdentitas', file)}
        error={errors.buktiIdentitas}
      />

      {/* Desktop info box */}
      <div className="hidden items-center gap-2.5 rounded-2xl border border-[#E6E5E1] bg-[#FAFAF8] px-4 py-3 text-[12px] text-[#525252] lg:flex">
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F26B1D]"
          aria-hidden="true"
        />
        <p>
          Pastikan nama dan NIM sama dengan kartu identitas yang akan
          diverifikasi panitia.
        </p>
      </div>

      {/* Mobile checkbox */}
      <div className="lg:hidden">
        <CheckboxField
          id={`p${participantNum}-syarat`}
          label="Saya menyetujui syarat & ketentuan MISSION 19th serta kebijakan privasi panitia."
          checked={data.setujuSyarat}
          onChange={(checked) => onChange(index, 'setujuSyarat', checked)}
        />
      </div>
    </div>
  );
}
