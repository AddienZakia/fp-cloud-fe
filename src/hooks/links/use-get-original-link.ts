import api from '@/lib/api';
import { ApiResponse } from '@/types/api';
import { ShortlinkData } from '@/types/omits';
import { useQuery } from '@tanstack/react-query';

export const linkKeys = {
  bySlug: (slug: string) => ['links', slug] as const,
};

export async function getOriginalLink(
  shortenLink: string,
): Promise<ShortlinkData> {
  const res = await api.get<ApiResponse<ShortlinkData>>(
    `/links/o/${encodeURIComponent(shortenLink)}`,
  );
  return res.data.data;
}

export function useGetOriginalLink(slug: string) {
  const normalized = slug.trim();
  return useQuery({
    queryKey: linkKeys.bySlug(normalized),
    queryFn: () => getOriginalLink(normalized),
    enabled: normalized.length > 0,
    retry: false,
  });
}
