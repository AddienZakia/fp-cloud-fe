import type {
  OmitsRegistrationFormState,
  OmitsSubType,
  ParticipantData,
  PaymentMethodId,
} from '../types';

export const DRAFT_STORAGE_KEY = 'omits19_registration_draft_v2';

export const PRICING_CONFIG = {
  prices: {
    SD: 75000,
    SMP: 80000,
    SMA: 85000,
  } as Record<OmitsSubType, number>,
  bundleParticipantCount: 5,
  bundleDiscount: 25000,
  vaAdminFee: 4400,
  qrisTaxRate: 0.02,
} as const;

export const JENJANG_OPTIONS: { value: OmitsSubType; label: string }[] = [
  { value: 'SD', label: 'SD / Sederajat' },
  { value: 'SMP', label: 'SMP / Sederajat' },
  { value: 'SMA', label: 'SMA / Sederajat' },
];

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

export function createEmptyParticipant(): ParticipantData {
  return {
    namaLengkap: '',
    nisn: '',
    email: '',
    noWhatsapp: '',
    noWali: '',
    buktiNisn: null,
    setujuSyarat: false,
  };
}

export const INITIAL_FORM_STATE: OmitsRegistrationFormState = {
  pendaftar: {
    skema: 'bundle',
    sekolah: '',
    alamatSekolah: '',
    kodePos: '',
    jenjang: '',
    setujuSyarat: false,
  },
  participants: Array.from({ length: 5 }, () => createEmptyParticipant()),
  payment: {
    metode: 'VA',
    setujuPernyataan: false,
  },
};
