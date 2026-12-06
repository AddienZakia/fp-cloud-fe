import api from '@/lib/api';
import { ApiResponse } from '@/types/api';
import { UserMeData } from '@/types/omits';
import { useQuery } from '@tanstack/react-query';

export const userKeys = {
  me: ['users', 'me'] as const,
};

export async function getMe(): Promise<UserMeData> {
  const res = await api.get<ApiResponse<UserMeData>>('/users/me');
  return res.data.data;
}

export function useGetMe(options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: userKeys.me,
    queryFn: getMe,
    enabled: options?.enabled ?? true,
    retry: false,
  });
}
