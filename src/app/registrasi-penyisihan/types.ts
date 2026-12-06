import type { ParticipantData } from '@/types/omits';

export type StatusVerifikasi = 'terverifikasi' | 'menunggu';

export interface PesertaPenyisihan {
  id: number;
  nomorPeserta: string;
  nama: string;
  inisial: string;
  email: string;
  telepon: string;
  studentId: string;
  sekolah: string;
  region: string;
  jenjang: string;
  status: StatusVerifikasi;
  teregistrasi: boolean;
  tahap: string;
  raw: ParticipantData;
}

export interface AktivitasVerifikasi {
  id: string;
  inisial: string;
  namaSingkat: string;
  nomorPeserta: string;
  status: StatusVerifikasi;
}
