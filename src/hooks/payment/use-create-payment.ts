import api from '@/lib/api';
import { ApiResponse } from '@/types/api';
import { CreatePaymentPayload, SnapPaymentData } from '@/types/omits';
import { useMutation } from '@tanstack/react-query';

export async function createPayment({
  payload,
  isWave1 = false,
}: {
  payload: CreatePaymentPayload;
  isWave1?: boolean;
}): Promise<SnapPaymentData> {
  const endpoint = isWave1 ? '/payment/wave1' : '/payment';
  const res = await api.post<ApiResponse<SnapPaymentData>>(endpoint, payload);
  return res.data.data;
}

export function useCreatePayment() {
  return useMutation({
    mutationFn: createPayment,
  });
}
