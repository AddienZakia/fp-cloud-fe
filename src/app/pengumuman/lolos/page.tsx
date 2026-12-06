import { ResultView } from '@/components/pengumuman/hasil/ResultView';
import { cariPesertaByNomor } from '@/lib/mock-pengumuman';
import { redirect } from 'next/navigation';

interface PengumumanLolosPageProps {
  searchParams: Promise<{ no?: string | string[] }>;
}

export default async function PengumumanLolosPage({
  searchParams,
}: PengumumanLolosPageProps) {
  const { no } = await searchParams;
  const nomor = Array.isArray(no) ? no[0] : no;

  if (!nomor) {
    redirect('/pengumuman');
  }

  const peserta = cariPesertaByNomor(nomor);

  if (!peserta) {
    redirect('/pengumuman');
  }

  if (peserta.status !== 'lolos') {
    redirect(
      `/pengumuman/gagal?no=${encodeURIComponent(peserta.nomorPeserta)}`,
    );
  }

  return <ResultView status="lolos" peserta={peserta} />;
}
