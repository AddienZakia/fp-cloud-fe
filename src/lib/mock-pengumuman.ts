export type StatusKelolosan = 'lolos' | 'gagal';

export interface PesertaPengumuman {
  nomorPeserta: string;
  kodePos: string;
  nama: string;
  sekolah: string;
  region: string;
  ruangUjian: string;
  skor: number;
  peringkat: number;
  totalPeserta: number;
  status: StatusKelolosan;
}

export const THRESHOLD = 75.0;

export const MOCK_PESERTA: PesertaPengumuman[] = [
  {
    nomorPeserta: '180101001',
    kodePos: '40123',
    nama: 'Nadia Putri Ramadhani',
    sekolah: 'SMAN 1 Bandung',
    region: 'Jawa Barat',
    ruangUjian: 'B-204',
    skor: 92.4,
    peringkat: 12,
    totalPeserta: 1248,
    status: 'lolos',
  },
  {
    nomorPeserta: '180101002',
    kodePos: '40124',
    nama: 'Nadia Putri Ramadhani',
    sekolah: 'SMAN 1 Bandung',
    region: 'Jawa Barat',
    ruangUjian: 'B-204',
    skor: 61.8,
    peringkat: 512,
    totalPeserta: 1248,
    status: 'gagal',
  },
  {
    nomorPeserta: '180101003',
    kodePos: '60111',
    nama: 'Raka Pratama Wijaya',
    sekolah: 'SMAN 5 Surabaya',
    region: 'Jawa Timur',
    ruangUjian: 'A-108',
    skor: 88.6,
    peringkat: 27,
    totalPeserta: 1248,
    status: 'lolos',
  },
];

/**
 * Mencari data peserta berdasarkan nomor peserta dan kode pos.
 * TODO: ganti dengan API call ke endpoint pengumuman resmi saat backend siap.
 */
export function cariPeserta(
  nomor: string,
  kodePos: string,
): PesertaPengumuman | null {
  const normalizedNomor = nomor.trim();
  const normalizedKodePos = kodePos.trim();

  // TODO: ganti dengan API call (fetch / axios ke backend)
  const found = MOCK_PESERTA.find(
    (item) =>
      item.nomorPeserta === normalizedNomor &&
      item.kodePos === normalizedKodePos,
  );

  return found ?? null;
}

/**
 * Mencari data peserta hanya berdasarkan nomor peserta.
 * TODO: ganti dengan API call ke endpoint detail hasil peserta saat backend siap.
 */
export function cariPesertaByNomor(nomor: string): PesertaPengumuman | null {
  const normalizedNomor = nomor.trim();

  // TODO: ganti dengan API call (fetch / axios ke backend)
  const found = MOCK_PESERTA.find(
    (item) => item.nomorPeserta === normalizedNomor,
  );

  return found ?? null;
}
