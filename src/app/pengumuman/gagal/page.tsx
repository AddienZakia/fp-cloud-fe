import { AnnouncementResultClient } from '@/components/pengumuman/hasil/AnnouncementResultClient';
import { redirect } from 'next/navigation';

interface PengumumanGagalPageProps {
  searchParams: Promise<{
    no?: string | string[];
    postal?: string | string[];
  }>;
}

export default async function PengumumanGagalPage({
  searchParams,
}: PengumumanGagalPageProps) {
  const { no, postal } = await searchParams;
  const nomor = Array.isArray(no) ? no[0] : no;
  const kodePos = Array.isArray(postal) ? postal[0] : postal;

  if (!nomor || !kodePos) {
    redirect('/pengumuman');
  }

  return (
    <AnnouncementResultClient
      expectedStatus="gagal"
      nomor={nomor}
      postal={kodePos}
    />
  );
}
