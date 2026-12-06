import type { PaymentMethodId, RegistrationFormState } from '../types';

export const DRAFT_STORAGE_KEY = 'mission19_registration_draft_v2';

export const PRICING_CONFIG = {
  teamPrice: 150000,
  vaAdminFee: 4400,
  qrisTaxRate: 0.02,
} as const;

export interface PaymentMethodOption {
  id: PaymentMethodId;
  title: string;
  desktopSubtitle: string;
  mobileSubtitle: string;
}

export const PAYMENT_METHODS: PaymentMethodOption[] = [
  {
    id: 'VA',
    title: 'Transfer Virtual Account',
    desktopSubtitle: 'Biaya admin Rp4.400 · BCA · Mandiri · BNI · BRI',
    mobileSubtitle: 'Admin Rp4.400',
  },
  {
    id: 'QRIS',
    title: 'QRIS',
    desktopSubtitle: 'Biaya layanan 2% · Scan dengan semua aplikasi pembayaran',
    mobileSubtitle: 'Biaya layanan 2%',
  },
];

export const INITIAL_FORM_STATE: RegistrationFormState = {
  campus: {
    kampus: '',
    alamatKampus: '',
    kodePos: '',
    setujuSyarat: false,
  },
  participants: [
    {
      namaLengkap: '',
      nim: '',
      email: '',
      noWhatsapp: '',
      noWali: '',
      buktiIdentitas: null,
      setujuSyarat: false,
    },
    {
      namaLengkap: '',
      nim: '',
      email: '',
      noWhatsapp: '',
      noWali: '',
      buktiIdentitas: null,
      setujuSyarat: false,
    },
  ],
  payment: {
    metode: 'VA',
    setujuPernyataan: false,
  },
};
