import api from '@/lib/api';
import { ApiResponse } from '@/types/api';
import { FileDownloadData } from '@/types/omits';
import { useMutation } from '@tanstack/react-query';

export async function downloadFile(key: string): Promise<FileDownloadData> {
  const res = await api.post<ApiResponse<FileDownloadData>>('/files/download', {
    key,
  });
  return res.data.data;
}

export function useDownloadFile() {
  return useMutation({
    mutationFn: downloadFile,
  });
}
