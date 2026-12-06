import api from '@/lib/api';
import { ApiResponse } from '@/types/api';
import { RegionData } from '@/types/omits';
import { useQuery } from '@tanstack/react-query';

export const regionKeys = {
  byCode: (code: string | number) => ['regions', String(code)] as const,
};

export async function getRegionByCode(code: number): Promise<RegionData> {
  const res = await api.get<ApiResponse<RegionData>>(`/regions/${code}`);
  return res.data.data;
}

export function useGetRegion(
  code: string | number,
  options?: { enabled?: boolean },
) {
  const numericCode = Number(code);
  const isValidPostal = /^\d{5}$/.test(String(code).trim()) && numericCode > 0;

  return useQuery({
    queryKey: regionKeys.byCode(code),
    queryFn: () => getRegionByCode(numericCode),
    enabled: (options?.enabled ?? true) && isValidPostal,
    retry: false,
  });
}
