export type WizardStep = 1 | 2 | 3;

export type RegistrationScheme = 'bundle' | 'individu';

export type SubSectionId =
  | 'pendaftar'
  | 'participant-1'
  | 'participant-2'
  | 'participant-3'
  | 'participant-4'
  | 'participant-5'
  | 'payment';

export type PaymentMethodId = 'va' | 'qris' | 'ewallet';

export interface FileMetadata {
  name: string;
  size: number;
  type: string;
}

export interface PendaftarData {
  skema: RegistrationScheme;
  namaLengkap: string;
  email: string;
  noWhatsapp: string;
  sekolah: string;
  provinsi: string;
  kota: string;
  kodePos: string;
  jenjang: string;
  buktiIdentitas: FileMetadata | null;
  setujuSyarat: boolean;
}

export interface ParticipantData {
  namaLengkap: string;
  nisn: string;
  jenjang: string;
  kelas: string;
  tanggalLahir: string;
  jenisKelamin: string;
  email: string;
  noWhatsapp: string;
  buktiNisn: FileMetadata | null;
  setujuSyarat: boolean;
}

export interface PaymentData {
  metode: PaymentMethodId;
  kodePromo: string;
  promoApplied: boolean;
  buktiPembayaran: FileMetadata | null;
  setujuPernyataan: boolean;
}

export interface OmitsRegistrationFormState {
  pendaftar: PendaftarData;
  participants: ParticipantData[];
  payment: PaymentData;
}

export type FieldErrors = Record<string, string>;
