import api from '@/lib/api';
import { ApiResponse } from '@/types/api';
import { FileUploadData } from '@/types/omits';
import { useMutation } from '@tanstack/react-query';

export async function uploadFile(file: File): Promise<FileUploadData> {
  const formData = new FormData();
  formData.append('file', file);

  const res = await api.post<ApiResponse<FileUploadData>>(
    '/files/upload',
    formData,
  );
  return res.data.data;
}

export function useUploadFile() {
  return useMutation({
    mutationFn: uploadFile,
  });
}
