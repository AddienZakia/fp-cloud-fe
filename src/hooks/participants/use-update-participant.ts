import api from '@/lib/api';
import { ApiResponse } from '@/types/api';
import { ParticipantData, ParticipantUpdatePayload } from '@/types/omits';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { participantKeys } from './use-get-participant';

export async function updateParticipant({
  id,
  payload,
}: {
  id: number;
  payload: ParticipantUpdatePayload;
}): Promise<ParticipantData> {
  const res = await api.put<ApiResponse<ParticipantData>>(
    `/participants/${id}`,
    payload,
  );
  return res.data.data;
}

export function useUpdateParticipant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateParticipant,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: participantKeys.all });
    },
  });
}
