import type { PaymentMethodId, RegistrationFormState } from '../types';

export const DRAFT_STORAGE_KEY = 'mission19_registration_draft_v1';

export const PRICING_CONFIG = {
  pricePerParticipant: 150000,
  participantCount: 2,
  teamDiscount: 10000,
  promoDiscount: 10000,
  adminFee: 5000,
  validPromoCodes: ['MISSION19', 'HEMAT10', 'PROMO10'],
} as const;

export const JENJANG_OPTIONS = [
  { value: 'S1', label: 'S1' },
  { value: 'D3', label: 'D3' },
  { value: 'D4', label: 'D4' },
];

export const SEMESTER_OPTIONS = Array.from({ length: 8 }, (_, idx) => ({
  value: String(idx + 1),
  label: `Semester ${idx + 1}`,
}));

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

export const INITIAL_FORM_STATE: RegistrationFormState = {
  campus: {
    namaLengkap: '',
    email: '',
    noWhatsapp: '',
    kampus: '',
    provinsi: '',
    kota: '',
    kodePos: '',
    jenjang: '',
    buktiIdentitas: null,
    setujuSyarat: false,
  },
  participants: [
    {
      namaLengkap: '',
      nim: '',
      jenjang: '',
      semester: '',
      tanggalLahir: '',
      jenisKelamin: '',
      email: '',
      noWhatsapp: '',
      buktiIdentitas: null,
      setujuSyarat: false,
    },
    {
      namaLengkap: '',
      nim: '',
      jenjang: '',
      semester: '',
      tanggalLahir: '',
      jenisKelamin: '',
      email: '',
      noWhatsapp: '',
      buktiIdentitas: null,
      setujuSyarat: false,
    },
  ],
  payment: {
    metode: 'va',
    kodePromo: '',
    promoApplied: false,
    buktiPembayaran: null,
    setujuPernyataan: false,
  },
};
