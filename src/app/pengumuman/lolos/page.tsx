import { AnnouncementResultClient } from '@/components/pengumuman/hasil/AnnouncementResultClient';
import { redirect } from 'next/navigation';

interface PengumumanLolosPageProps {
  searchParams: Promise<{
    no?: string | string[];
    postal?: string | string[];
  }>;
}

export default async function PengumumanLolosPage({
  searchParams,
}: PengumumanLolosPageProps) {
  const { no, postal } = await searchParams;
  const nomor = Array.isArray(no) ? no[0] : no;
  const kodePos = Array.isArray(postal) ? postal[0] : postal;

  if (!nomor || !kodePos) {
    redirect('/pengumuman');
  }

  return (
    <AnnouncementResultClient
      expectedStatus="lolos"
      nomor={nomor}
      postal={kodePos}
    />
  );
}
