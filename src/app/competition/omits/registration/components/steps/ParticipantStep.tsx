'use client';

import { CheckboxField } from '@/app/competition/mission/registration/components/fields/CheckboxField';
import { FileUpload } from '@/app/competition/mission/registration/components/fields/FileUpload';
import { SelectField } from '@/app/competition/mission/registration/components/fields/SelectField';
import { TextField } from '@/app/competition/mission/registration/components/fields/TextField';
import { cn } from '@/lib/utils';
import {
  ALL_KELAS_OPTIONS,
  GENDER_OPTIONS,
  JENJANG_OPTIONS,
  KELAS_BY_JENJANG,
} from '../../lib/constants';
import type {
  FieldErrors,
  ParticipantData,
  RegistrationScheme,
} from '../../types';

interface ParticipantStepProps {
  index: number;
  totalParticipants: number;
  scheme: RegistrationScheme;
  data: ParticipantData;
  errors: FieldErrors;
  onChange: <K extends keyof ParticipantData>(
    index: number,
    key: K,
    value: ParticipantData[K],
  ) => void;
}

const ORDER_WORDS = ['pertama', 'kedua', 'ketiga', 'keempat', 'kelima'];
const SAMPLE_NAMES = [
  'Raka Pratama',
  'Salsa Nabila',
  'Nadia Putri',
  'Dimas Arya',
  'Aulia Rahma',
];
const SAMPLE_EMAILS = [
  'raka@email.com',
  'salsa@email.com',
  'nadia@email.com',
  'dimas@email.com',
  'aulia@email.com',
];

export function ParticipantStep({
  index,
  totalParticipants,
  scheme,
  data,
  errors,
  onChange,
}: ParticipantStepProps) {
  const participantNum = index + 1;
  const orderWord = ORDER_WORDS[index] ?? `ke-${participantNum}`;
  const namePlaceholder = SAMPLE_NAMES[index] ?? `Peserta ${participantNum}`;
  const emailPlaceholder =
    SAMPLE_EMAILS[index] ?? `peserta${participantNum}@email.com`;

  const kelasOptions = data.jenjang
    ? (KELAS_BY_JENJANG[data.jenjang] ?? ALL_KELAS_OPTIONS)
    : ALL_KELAS_OPTIONS;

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
                LANGKAH 2 DARI 3
                <span className="hidden lg:inline">
                  {' '}
                  · {scheme === 'bundle' ? 'BUNDLE' : 'INDIVIDU'}
                </span>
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
            PESERTA {participantNum} / {totalParticipants}
          </span>
        </div>

        <p className="mt-1 text-[13px] text-[#737373]">
          Lengkapi data peserta {orderWord}. Kamu bisa berpindah peserta kapan
          saja.
        </p>

        {/* Progress bar segmen peserta (desktop) */}
        <div
          className={cn(
            'mt-4 hidden gap-2 lg:grid',
            totalParticipants === 5 ? 'grid-cols-5' : 'grid-cols-1',
          )}
        >
          {Array.from({ length: totalParticipants }, (_, segIdx) => (
            <span
              key={segIdx}
              className={
                segIdx <= index
                  ? 'h-1 rounded-full bg-[#F26B1D]'
                  : 'h-1 rounded-full bg-[#ECEBE7]'
              }
            />
          ))}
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
          id={`p${participantNum}-nisn`}
          label="NISN"
          inputMode="numeric"
          value={data.nisn}
          onChange={(val) => onChange(index, 'nisn', val)}
          placeholder="0091234567"
          error={errors.nisn}
        />

        <SelectField
          id={`p${participantNum}-jenjang`}
          label="Jenjang"
          value={data.jenjang}
          onChange={(val) => onChange(index, 'jenjang', val)}
          options={JENJANG_OPTIONS}
          placeholder="SMA / Sederajat"
          error={errors.jenjang}
        />

        <SelectField
          id={`p${participantNum}-kelas`}
          label="Kelas"
          value={data.kelas}
          onChange={(val) => onChange(index, 'kelas', val)}
          options={kelasOptions}
          placeholder="XII"
          error={errors.kelas}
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
        id={`p${participantNum}-nisn-file`}
        title={`Upload Bukti NISN Peserta ${participantNum}`}
        subtitle="JPG, PNG, atau PDF · Maks 3 MB"
        rightBadgeText="Maks 3 MB"
        value={data.buktiNisn}
        onChange={(file) => onChange(index, 'buktiNisn', file)}
        error={errors.buktiNisn}
      />

      {/* Desktop info box */}
      <div className="hidden items-center gap-2.5 rounded-2xl border border-[#E6E5E1] bg-[#FAFAF8] px-4 py-3 text-[12px] text-[#525252] lg:flex">
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F26B1D]"
          aria-hidden="true"
        />
        <p>
          Pastikan nama dan NISN sama dengan kartu pelajar yang akan
          diverifikasi panitia.
        </p>
      </div>

      {/* Mobile checkbox */}
      <div className="lg:hidden">
        <CheckboxField
          id={`p${participantNum}-syarat`}
          label="Saya menyetujui syarat & ketentuan OMITS 19th serta kebijakan privasi panitia."
          checked={data.setujuSyarat}
          onChange={(checked) => onChange(index, 'setujuSyarat', checked)}
        />
      </div>
    </div>
  );
}
