import { ResultView } from '@/components/pengumuman/hasil/ResultView';
import { cariPesertaByNomor } from '@/lib/mock-pengumuman';
import { redirect } from 'next/navigation';

interface PengumumanGagalPageProps {
  searchParams: Promise<{ no?: string | string[] }>;
}

export default async function PengumumanGagalPage({
  searchParams,
}: PengumumanGagalPageProps) {
  const { no } = await searchParams;
  const nomor = Array.isArray(no) ? no[0] : no;

  if (!nomor) {
    redirect('/pengumuman');
  }

  const peserta = cariPesertaByNomor(nomor);

  if (!peserta) {
    redirect('/pengumuman');
  }

  if (peserta.status !== 'gagal') {
    redirect(
      `/pengumuman/lolos?no=${encodeURIComponent(peserta.nomorPeserta)}`,
    );
  }

  return <ResultView status="gagal" peserta={peserta} />;
}
