'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import type { AktivitasVerifikasi, PesertaPenyisihan } from '../types';

const PANDUAN_STEPS = [
  {
    nomor: '01',
    judul: 'Cari data peserta',
    deskripsi:
      'Masukkan nomor peserta, nama lengkap, atau nama sekolah pada kolom pencarian untuk menampilkan kartu verifikasi.',
  },
  {
    nomor: '02',
    judul: 'Cocokkan identitas fisik',
    deskripsi:
      'Periksa kesesuaian nama lengkap, nomor peserta, asal sekolah, dan NISN/NIM dengan kartu identitas.',
  },
  {
    nomor: '03',
    judul: 'Tandai telah registrasi',
    deskripsi:
      'Tekan tombol "Tandai Telah Registrasi" jika seluruh data valid untuk memperbarui status peserta di database.',
  },
];

interface PanduanModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PanduanModal({ open, onOpenChange }: PanduanModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl border border-[#EAEAE6] bg-white p-6 sm:max-w-lg">
        <DialogHeader>
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.12em] text-[#737373] uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#F25C14]"
              aria-hidden="true"
            />
            PANDUAN VERIFIKASI
          </p>
          <DialogTitle className="font-montserrat mt-1 text-[20px] font-extrabold text-[#141414]">
            Prosedur Registrasi Ulang Peserta
          </DialogTitle>
          <DialogDescription className="text-[13px] text-[#737373]">
            Ikuti tiga langkah berikut saat memverifikasi kehadiran peserta di
            meja registrasi.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-3">
          {PANDUAN_STEPS.map((step) => (
            <div
              key={step.nomor}
              className="flex items-start gap-3.5 rounded-2xl border border-[#EFEFEA] bg-[#FAFAF8] p-4"
            >
              <span className="font-montserrat flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#141414] text-[11px] font-extrabold text-white">
                {step.nomor}
              </span>
              <div>
                <p className="text-[13px] font-bold text-[#141414]">
                  {step.judul}
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-[#737373]">
                  {step.deskripsi}
                </p>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface ProfileModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  peserta: PesertaPenyisihan;
}

export function ProfileModal({
  open,
  onOpenChange,
  peserta,
}: ProfileModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl border border-[#EAEAE6] bg-white p-6 sm:max-w-md">
        <DialogHeader>
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.12em] text-[#737373] uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#F25C14]"
              aria-hidden="true"
            />
            PROFIL PESERTA
          </p>
          <DialogTitle className="font-montserrat mt-1 text-[20px] font-extrabold text-[#141414]">
            {peserta.nama}
          </DialogTitle>
          <DialogDescription className="text-[13px] text-[#737373]">
            {peserta.sekolah} · {peserta.region}
          </DialogDescription>
        </DialogHeader>

        <dl className="mt-2 space-y-2.5 text-[13px]">
          <div className="flex items-center justify-between rounded-xl bg-[#FAFAF8] px-4 py-2.5">
            <dt className="text-[#737373]">Nomor Peserta</dt>
            <dd className="font-bold text-[#141414] tabular-nums">
              {peserta.nomorPeserta}
            </dd>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-[#FAFAF8] px-4 py-2.5">
            <dt className="text-[#737373]">Jenjang</dt>
            <dd className="font-bold text-[#141414]">{peserta.jenjang}</dd>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-[#FAFAF8] px-4 py-2.5">
            <dt className="text-[#737373]">NISN / NIM</dt>
            <dd className="font-bold text-[#141414]">{peserta.studentId}</dd>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-[#FAFAF8] px-4 py-2.5">
            <dt className="text-[#737373]">Email</dt>
            <dd className="font-bold text-[#141414]">{peserta.email}</dd>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-[#FAFAF8] px-4 py-2.5">
            <dt className="text-[#737373]">No. WhatsApp</dt>
            <dd className="font-bold text-[#141414]">{peserta.telepon}</dd>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-[#FAFAF8] px-4 py-2.5">
            <dt className="text-[#737373]">Status</dt>
            <dd
              className={cn(
                'font-bold',
                peserta.status === 'terverifikasi'
                  ? 'text-[#15803D]'
                  : 'text-[#B45309]',
              )}
            >
              {peserta.tahap}
            </dd>
          </div>
        </dl>
      </DialogContent>
    </Dialog>
  );
}

interface AllActivitiesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activities: AktivitasVerifikasi[];
  onSelectActivity: (nomorPeserta: string) => void;
}

export function AllActivitiesModal({
  open,
  onOpenChange,
  activities,
  onSelectActivity,
}: AllActivitiesModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl border border-[#EAEAE6] bg-white p-6 sm:max-w-lg">
        <DialogHeader>
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.12em] text-[#737373] uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#F25C14]"
              aria-hidden="true"
            />
            DAFTAR PESERTA
          </p>
          <DialogTitle className="font-montserrat mt-1 text-[20px] font-extrabold text-[#141414]">
            Semua Peserta Terdaftar
          </DialogTitle>
          <DialogDescription className="text-[13px] text-[#737373]">
            Pilih salah satu peserta untuk membuka detail registrasinya.
          </DialogDescription>
        </DialogHeader>

        <ul className="mt-2 max-h-[340px] divide-y divide-[#EFEFEA] overflow-y-auto pr-1">
          {activities.map((item) => {
            const isTerverifikasi = item.status === 'terverifikasi';
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectActivity(item.nomorPeserta);
                    onOpenChange(false);
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-2 py-3 text-left transition-colors hover:bg-[#FAFAF8]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5F5F3] text-[10px] font-bold text-[#525252]"
                      aria-hidden="true"
                    >
                      {item.inisial}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-[#141414]">
                        {item.namaSingkat}
                      </p>
                      <p className="text-[11px] text-[#8A8A86] tabular-nums">
                        {item.nomorPeserta}
                      </p>
                    </div>
                  </div>

                  <span
                    className={cn(
                      'inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold',
                      isTerverifikasi
                        ? 'bg-[#E7F8EE] text-[#15803D]'
                        : 'bg-[#FEF6D8] text-[#B45309]',
                    )}
                  >
                    <span
                      className={cn(
                        'h-1.5 w-1.5',
                        isTerverifikasi
                          ? 'rounded-full bg-[#22C55E]'
                          : 'rounded-[2px] bg-[#D97706]',
                      )}
                      aria-hidden="true"
                    />
                    {isTerverifikasi ? 'Terverifikasi' : 'Menunggu'}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
