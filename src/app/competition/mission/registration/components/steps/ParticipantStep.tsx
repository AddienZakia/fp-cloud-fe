'use client';

import type { FieldErrors, ParticipantData } from '../../types';
import { CheckboxField } from '../fields/CheckboxField';
import { FileUpload } from '../fields/FileUpload';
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
  const orderWord = index === 0 ? 'pertama (Ketua)' : 'kedua (Anggota)';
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
          value={data.nim}
          onChange={(val) => onChange(index, 'nim', val)}
          placeholder="5002221001"
          error={errors.nim}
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
          placeholder="081234567890"
          error={errors.noWhatsapp}
        />
      </div>

      <TextField
        id={`p${participantNum}-wali`}
        label="No. HP Kontak Darurat / Wali (Opsional)"
        type="tel"
        inputMode="tel"
        value={data.noWali}
        onChange={(val) => onChange(index, 'noWali', val)}
        placeholder="081298765432"
        error={errors.noWali}
      />

      <FileUpload
        id={`p${participantNum}-identitas`}
        title={`Upload Bukti KTM / Nomor Identitas Peserta ${participantNum}`}
        subtitle="JPG, PNG, atau PDF · Maks 3 MB"
        rightBadgeText="Maks 3 MB"
        value={data.buktiIdentitas}
        onChange={(file) => onChange(index, 'buktiIdentitas', file)}
        error={errors.buktiIdentitas}
      />

      <div className="hidden items-center gap-2.5 rounded-2xl border border-[#E6E5E1] bg-[#FAFAF8] px-4 py-3 text-[12px] text-[#525252] lg:flex">
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F26B1D]"
          aria-hidden="true"
        />
        <p>
          Pastikan nama dan NIM sama dengan kartu identitas mahasiswa yang akan
          diverifikasi panitia.
        </p>
      </div>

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
