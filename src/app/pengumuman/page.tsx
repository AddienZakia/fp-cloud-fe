import { FaqAccordion } from '@/components/pengumuman/FaqAccordion';
import { Footer } from '@/components/pengumuman/Footer';
import { HeroPengumuman } from '@/components/pengumuman/HeroPengumuman';
import { JadwalTahapan } from '@/components/pengumuman/JadwalTahapan';
import { Navbar } from '@/components/pengumuman/Navbar';
import { PanduanCepat } from '@/components/pengumuman/PanduanCepat';

export default function PengumumanPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroPengumuman />
        <JadwalTahapan />
        <PanduanCepat />
        <FaqAccordion />
      </main>
      <Footer variant="main" />
    </div>
  );
}
