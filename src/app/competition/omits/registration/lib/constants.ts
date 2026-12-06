import type {
  OmitsRegistrationFormState,
  ParticipantData,
  PaymentMethodId,
} from '../types';

export const DRAFT_STORAGE_KEY = 'omits19_registration_draft_v1';

export const PRICING_CONFIG = {
  pricePerParticipant: 150000,
  bundleParticipantCount: 5,
  bundleDiscount: 25000,
  promoDiscount: 10000,
  adminFee: 5000,
  validPromoCodes: ['OMITS19', 'HEMAT10', 'PROMO10'],
} as const;

export const JENJANG_OPTIONS = [
  { value: 'SD / Sederajat', label: 'SD / Sederajat' },
  { value: 'SMP / Sederajat', label: 'SMP / Sederajat' },
  { value: 'SMA / Sederajat', label: 'SMA / Sederajat' },
];

export const KELAS_BY_JENJANG: Record<
  string,
  { value: string; label: string }[]
> = {
  'SD / Sederajat': [
    { value: 'I', label: 'Kelas I' },
    { value: 'II', label: 'Kelas II' },
    { value: 'III', label: 'Kelas III' },
    { value: 'IV', label: 'Kelas IV' },
    { value: 'V', label: 'Kelas V' },
    { value: 'VI', label: 'Kelas VI' },
  ],
  'SMP / Sederajat': [
    { value: 'VII', label: 'Kelas VII' },
    { value: 'VIII', label: 'Kelas VIII' },
    { value: 'IX', label: 'Kelas IX' },
  ],
  'SMA / Sederajat': [
    { value: 'X', label: 'Kelas X' },
    { value: 'XI', label: 'Kelas XI' },
    { value: 'XII', label: 'Kelas XII' },
  ],
};

export const ALL_KELAS_OPTIONS = [
  ...KELAS_BY_JENJANG['SD / Sederajat'],
  ...KELAS_BY_JENJANG['SMP / Sederajat'],
  ...KELAS_BY_JENJANG['SMA / Sederajat'],
];

export const GENDER_OPTIONS = [
  { value: 'Laki-laki', label: 'Laki-laki' },
  { value: 'Perempuan', label: 'Perempuan' },
];

export const PROVINCE_CITY_MAP: Record<string, string[]> = {
  'Jawa Barat': ['Kota Bandung', 'Kota Bogor', 'Kota Depok', 'Kota Bekasi'],
  'Jawa Timur': [
    'Kota Surabaya',
    'Kota Malang',
    'Kota Sidoarjo',
    'Kota Kediri',
  ],
  'DKI Jakarta': [
    'Jakarta Pusat',
    'Jakarta Selatan',
    'Jakarta Timur',
    'Jakarta Barat',
  ],
  'Jawa Tengah': ['Kota Semarang', 'Kota Surakarta', 'Kota Magelang'],
  'DI Yogyakarta': ['Kota Yogyakarta', 'Kabupaten Sleman', 'Kabupaten Bantul'],
};

export const PROVINCE_OPTIONS = Object.keys(PROVINCE_CITY_MAP).map((prov) => ({
  value: prov,
  label: prov,
}));

export interface PaymentMethodOption {
  id: PaymentMethodId;
  title: string;
  desktopSubtitle: string;
  mobileSubtitle: string;
}

export const PAYMENT_METHODS: PaymentMethodOption[] = [
  {
    id: 'va',
    title: 'Transfer Virtual Account',
    desktopSubtitle: 'BCA · Mandiri · BNI · BRI',
    mobileSubtitle: 'BCA · Mandiri · BNI · BRI',
  },
  {
    id: 'qris',
    title: 'QRIS',
    desktopSubtitle: 'Scan dengan semua aplikasi pembayaran',
    mobileSubtitle: 'Semua aplikasi pembayaran',
  },
  {
    id: 'ewallet',
    title: 'E-Wallet',
    desktopSubtitle: 'GoPay · OVO · DANA · ShopeePay',
    mobileSubtitle: 'GoPay · OVO · DANA',
  },
];

export function createEmptyParticipant(): ParticipantData {
  return {
    namaLengkap: '',
    nisn: '',
    jenjang: '',
    kelas: '',
    tanggalLahir: '',
    jenisKelamin: '',
    email: '',
    noWhatsapp: '',
    buktiNisn: null,
    setujuSyarat: false,
  };
}

export const INITIAL_FORM_STATE: OmitsRegistrationFormState = {
  pendaftar: {
    skema: 'bundle',
    namaLengkap: '',
    email: '',
    noWhatsapp: '',
    sekolah: '',
    provinsi: '',
    kota: '',
    kodePos: '',
    jenjang: '',
    buktiIdentitas: null,
    setujuSyarat: false,
  },
  participants: Array.from({ length: 5 }, () => createEmptyParticipant()),
  payment: {
    metode: 'va',
    kodePromo: '',
    promoApplied: false,
    buktiPembayaran: null,
    setujuPernyataan: false,
  },
};
