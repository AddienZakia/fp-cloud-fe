import api from '@/lib/api';
import { ApiResponse } from '@/types/api';
import { AnnouncementData, AnnouncementQueryParams } from '@/types/omits';
import { useMutation, useQuery } from '@tanstack/react-query';
import { participantKeys } from './use-get-participant';

export async function getAnnouncement(
  params: AnnouncementQueryParams,
): Promise<AnnouncementData> {
  const res = await api.get<ApiResponse<AnnouncementData>>(
    '/participants/announcement',
    {
      params: {
        participant_number: params.participant_number.trim(),
        postal: Number(params.postal),
      },
    },
  );
  return res.data.data;
}

export function useGetAnnouncement(
  params: AnnouncementQueryParams,
  options?: { enabled?: boolean },
) {
  const hasParams =
    Boolean(params.participant_number.trim()) && Number(params.postal) > 0;

  return useQuery({
    queryKey: participantKeys.announcement(
      params.participant_number.trim(),
      params.postal,
    ),
    queryFn: () => getAnnouncement(params),
    enabled: (options?.enabled ?? true) && hasParams,
    retry: false,
  });
}

export function useCheckAnnouncement() {
  return useMutation({
    mutationFn: getAnnouncement,
  });
}
