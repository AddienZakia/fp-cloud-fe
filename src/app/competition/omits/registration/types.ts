export type WizardStep = 1 | 2 | 3;

export type RegistrationScheme = 'bundle' | 'individu';
export type OmitsSubType = 'SD' | 'SMP' | 'SMA';

export type SubSectionId =
  | 'pendaftar'
  | 'participant-1'
  | 'participant-2'
  | 'participant-3'
  | 'participant-4'
  | 'participant-5'
  | 'payment';

export type PaymentMethodId = 'VA' | 'QRIS';

export interface FileMetadata {
  name: string;
  size: number;
  type: string;
  key?: string;
}

export interface PendaftarData {
  skema: RegistrationScheme;
  sekolah: string;
  alamatSekolah: string;
  kodePos: string;
  jenjang: OmitsSubType | '';
  setujuSyarat: boolean;
}

export interface ParticipantData {
  namaLengkap: string;
  nisn: string;
  email: string;
  noWhatsapp: string;
  noWali: string;
  buktiNisn: FileMetadata | null;
  setujuSyarat: boolean;
}

export interface PaymentData {
  metode: PaymentMethodId;
  setujuPernyataan: boolean;
}

export interface OmitsRegistrationFormState {
  pendaftar: PendaftarData;
  participants: ParticipantData[];
  payment: PaymentData;
}

export type FieldErrors = Record<string, string>;
