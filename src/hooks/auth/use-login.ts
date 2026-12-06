import api from '@/lib/api';
import { setToken } from '@/lib/cookie';
import useAuthStore from '@/store/useAuthStore';
import { ApiResponse } from '@/types/api';
import { AuthResponseData, LoginPayload } from '@/types/omits';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { userKeys } from '../users/use-get-me';

export async function loginUser(
  payload: LoginPayload,
): Promise<AuthResponseData> {
  const res = await api.post<ApiResponse<AuthResponseData>>(
    '/auth/login',
    payload,
  );
  return res.data.data;
}

export function useLogin() {
  const queryClient = useQueryClient();
  const login = useAuthStore((s) => s.login);

  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      setToken(data.token);
      login({
        ...data.user,
        token: data.token,
      });
      queryClient.invalidateQueries({ queryKey: userKeys.me });
    },
  });
}
