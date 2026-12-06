import api from '@/lib/api';
import { ApiResponse, BackendPaginatedItems } from '@/types/api';
import { ParticipantData, ParticipantQueryParams } from '@/types/omits';
import { useQuery } from '@tanstack/react-query';

export const participantKeys = {
  all: ['participants'] as const,
  list: (params?: ParticipantQueryParams) =>
    ['participants', 'list', params ?? {}] as const,
  me: () => ['participants', 'me'] as const,
  announcement: (participantNumber: string, postal: string | number) =>
    [
      'participants',
      'announcement',
      participantNumber,
      String(postal),
    ] as const,
};

export async function getParticipants(
  params?: ParticipantQueryParams,
): Promise<BackendPaginatedItems<{ participants: ParticipantData[] }>> {
  const res = await api.get<
    ApiResponse<BackendPaginatedItems<{ participants: ParticipantData[] }>>
  >('/participants', { params });
  return res.data.data;
}

export function useGetParticipants(
  params?: ParticipantQueryParams,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: participantKeys.list(params),
    queryFn: () => getParticipants(params),
    enabled: options?.enabled ?? true,
  });
}
