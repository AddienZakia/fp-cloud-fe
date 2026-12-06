export type WizardStep = 1 | 2 | 3;
export type SubSectionId =
  | 'campus'
  | 'participant-1'
  | 'participant-2'
  | 'payment';
export type PaymentMethodId = 'va' | 'qris' | 'ewallet';

export interface FileMetadata {
  name: string;
  size: number;
  type: string;
}

export interface CampusData {
  namaLengkap: string;
  email: string;
  noWhatsapp: string;
  kampus: string;
  provinsi: string;
  kota: string;
  kodePos: string;
  jenjang: string;
  buktiIdentitas: FileMetadata | null;
  setujuSyarat: boolean;
}

export interface ParticipantData {
  namaLengkap: string;
  nim: string;
  jenjang: string;
  semester: string;
  tanggalLahir: string;
  jenisKelamin: string;
  email: string;
  noWhatsapp: string;
  buktiIdentitas: FileMetadata | null;
  setujuSyarat: boolean;
}

export interface PaymentData {
  metode: PaymentMethodId;
  kodePromo: string;
  promoApplied: boolean;
  buktiPembayaran: FileMetadata | null;
  setujuPernyataan: boolean;
}

export interface RegistrationFormState {
  campus: CampusData;
  participants: [ParticipantData, ParticipantData];
  payment: PaymentData;
}

export type FieldErrors = Record<string, string>;
