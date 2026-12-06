import type { Metadata } from 'next';
import { ShortlinkRedirectView } from './components/ShortlinkRedirectView';

export const metadata: Metadata = {
  title: 'Memuat Tautan | OMITS 19th',
  description: 'Mengarahkan tautan pendek resmi OMITS 19th ke halaman tujuan.',
};

export default async function ShortlinkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ShortlinkRedirectView slug={slug} />;
}
