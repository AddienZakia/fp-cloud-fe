export type WizardStep = 1 | 2 | 3;
export type SubSectionId =
  | 'campus'
  | 'participant-1'
  | 'participant-2'
  | 'payment';
export type PaymentMethodId = 'VA' | 'QRIS';

export interface FileMetadata {
  name: string;
  size: number;
  type: string;
  key?: string;
}

export interface CampusData {
  kampus: string;
  alamatKampus: string;
  kodePos: string;
  setujuSyarat: boolean;
}

export interface ParticipantData {
  namaLengkap: string;
  nim: string;
  email: string;
  noWhatsapp: string;
  noWali: string;
  buktiIdentitas: FileMetadata | null;
  setujuSyarat: boolean;
}

export interface PaymentData {
  metode: PaymentMethodId;
  setujuPernyataan: boolean;
}

export interface RegistrationFormState {
  campus: CampusData;
  participants: [ParticipantData, ParticipantData];
  payment: PaymentData;
}

export type FieldErrors = Record<string, string>;
