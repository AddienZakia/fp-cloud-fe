import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pengumuman Semi Final | OMITS 19th',
  description:
    'Cek hasil pengumuman babak semi final Olimpiade Matematika dan Ilmu Pengetahuan Sosial ke-19 (OMITS 19th).',
};

export default function PengumumanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="font-inter min-h-screen overflow-x-clip bg-[#F5F5F3] text-[#141414]">
      {children}
    </div>
  );
}
