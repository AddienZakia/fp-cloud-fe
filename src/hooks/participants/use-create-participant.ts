import api from '@/lib/api';
import { ApiResponse } from '@/types/api';
import { ParticipantCreatePayload, ParticipantData } from '@/types/omits';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { participantKeys } from './use-get-participant';

export async function createParticipant(
  payload: ParticipantCreatePayload,
): Promise<ParticipantData> {
  const res = await api.post<ApiResponse<ParticipantData>>(
    '/participants',
    payload,
  );
  return res.data.data;
}

export function useCreateParticipant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createParticipant,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: participantKeys.all });
    },
  });
}
