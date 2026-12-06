import api from '@/lib/api';
import { ApiResponse } from '@/types/api';
import {
  BulkParticipantCreatedData,
  ParticipantBulkCreatePayload,
} from '@/types/omits';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { participantKeys } from './use-get-participant';

export async function bulkCreateParticipants(
  payload: ParticipantBulkCreatePayload,
): Promise<BulkParticipantCreatedData> {
  const res = await api.post<ApiResponse<BulkParticipantCreatedData>>(
    '/participants/bulk',
    payload,
  );
  return res.data.data;
}

export function useBulkCreateParticipants() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: bulkCreateParticipants,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: participantKeys.all });
    },
  });
}
