export type StatusVerifikasi = 'terverifikasi' | 'menunggu';

export interface PesertaPenyisihan {
  nomorPeserta: string;
  nama: string;
  inisial: string;
  sekolah: string;
  region: string;
  jenjang: string;
  ruangUjian: string;
  status: StatusVerifikasi;
  teregistrasi: boolean;
  waktuRegistrasi?: string;
  tahap: string;
  syaratTerpenuhi: boolean;
  catatan?: string;
}

export interface AktivitasVerifikasi {
  id: string;
  waktu: string;
  inisial: string;
  namaSingkat: string;
  nomorPeserta: string;
  status: StatusVerifikasi;
}
