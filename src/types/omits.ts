export type CompetitionType = 'OMITS' | 'MISSION';
export type SubCompetitionType = 'SD' | 'SMP' | 'SMA' | 'MISSION';

export type ParticipantStatusType =
  | 'PAYMENT'
  | 'PENDING'
  | 'VERIFIED'
  | 'REJECTED'
  | 'NEED_REVISION'
  | 'SEMI_FINAL'
  | 'FINAL'
  | 'REGISTERED';

export type RegionData = {
  code: number;
  district: string;
  regency: string;
  province: string;
  region: string;
};

export type ParticipantDetailData = {
  id: number;
  participant_id: number;
  guardian_phone: string;
  student_id: string;
  student_id_url: string;
  status: ParticipantStatusType | string;
  type: CompetitionType;
  sub_type: SubCompetitionType;
};

export type ParticipantData = {
  id: number;
  name: string;
  user_id: number | null;
  creator_id: number;
  participant_number: string;
  email: string;
  is_omits_class: boolean;
  my_its_pass: string;
  postal: number;
  phone: string;
  instance_name: string;
  instance_address: string;
  participant_detail: ParticipantDetailData;
  postal_detail: RegionData;
  payment_url: string;
  payment_date: string | null;
  whatsapp_group_link: string;
};

export type ParticipantQueryParams = {
  order_by?: string;
  sort_by?: 'asc' | 'desc';
  page?: number;
  limit?: number;
  search?: string;
  participant_number?: string;
  status?: ParticipantStatusType;
  type?: CompetitionType;
  sub_type?: SubCompetitionType;
  is_omits_class?: boolean;
  start_date?: string;
  end_date?: string;
};

export type ParticipantCreatePayload = {
  name: string;
  user_id?: number | null;
  email: string;
  postal: number;
  is_omits_class?: boolean;
  my_its_pass?: string;
  phone: string;
  instance_name: string;
  instance_address: string;
  participant_detail: {
    guardian_phone?: string;
    student_id: string;
    student_id_url?: string;
    status: ParticipantStatusType;
    type: CompetitionType;
    sub_type: SubCompetitionType;
  };
};

export type ParticipantBulkCreatePayload = {
  postal: number;
  instance_name: string;
  instance_address: string;
  status: ParticipantStatusType;
  type: CompetitionType;
  sub_type: SubCompetitionType;
  participants: Array<{
    name: string;
    user_id?: number | null;
    email: string;
    phone: string;
    is_omits_class?: boolean;
    my_its_pass?: string;
    participant_detail: {
      student_id: string;
      student_id_url?: string;
      guardian_phone?: string;
    };
  }>;
};

export type BulkParticipantCreatedData = {
  message: string;
  created_participants: ParticipantData[];
};

export type ParticipantUpdatePayload = {
  id?: number;
  name: string;
  user_id?: number | null;
  email: string;
  postal: number;
  is_omits_class?: boolean;
  my_its_pass?: string;
  phone: string;
  instance_name: string;
  instance_address: string;
  participant_detail: {
    id?: number;
    participant_id?: number;
    guardian_phone?: string;
    student_id: string;
    student_id_url?: string;
    status: ParticipantStatusType;
    type: CompetitionType;
    sub_type: SubCompetitionType;
  };
};

export type AnnouncementQueryParams = {
  participant_number: string;
  postal: number | string;
};

export type AnnouncementData = {
  participant_number: string;
  name: string;
  instance_name: string;
  region: string;
  type: CompetitionType;
  sub_type: SubCompetitionType;
  status: ParticipantStatusType | string;
  result: 'Lolos' | 'Tidak Lolos';
  group_semi_final: string;
  sk_link: string;
  score_link: string;
};

export type FileUploadData = {
  key: string;
};

export type FileDownloadData = {
  presigned_url: string;
};

export type PaymentMethodType = 'VA' | 'QRIS';

export type CreatePaymentPayload = {
  payment_method: PaymentMethodType;
  competition_type: CompetitionType;
  competition_sub_type: SubCompetitionType;
  details: Array<{
    participant_id: number;
    participant_name: string;
    participant_student_id: string;
  }>;
};

export type SnapPaymentData = {
  invoice_number: string;
  token: string;
  redirect_url: string;
};

export type ShortlinkData = {
  id: number;
  name: string;
  shorten_link: string;
  original_link: string;
  visits: number;
};

export type UserMeData = {
  id: number;
  name: string;
  email: string;
  is_verified: boolean;
};

export type AuthUserData = UserMeData & {
  role: 'user' | 'admin' | 'participant';
};

export type AuthResponseData = {
  token: string;
  user: AuthUserData;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};
