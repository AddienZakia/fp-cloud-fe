import api from '@/lib/api';
import { ApiResponse } from '@/types/api';
import { ParticipantData } from '@/types/omits';
import { useQuery } from '@tanstack/react-query';
import { participantKeys } from './use-get-participant';

export async function getMyParticipants(): Promise<ParticipantData[]> {
  const res = await api.get<ApiResponse<ParticipantData[]>>('/participants/me');
  return res.data.data;
}

export function useGetMyParticipants(options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: participantKeys.me(),
    queryFn: getMyParticipants,
    enabled: options?.enabled ?? true,
  });
}
