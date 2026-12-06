import { Footer } from '@/components/pengumuman/Footer';
import { Navbar } from '@/components/pengumuman/Navbar';
import type { AnnouncementData } from '@/types/omits';
import { Breadcrumb } from './Breadcrumb';
import { ContactStrip } from './ContactStrip';
import { HasilActions } from './HasilActions';
import { HasilHeaderMobile } from './HasilHeaderMobile';
import { HasilHero, type StatusKelolosan } from './HasilHero';
import { LangkahBerikutnya } from './LangkahBerikutnya';
import { ParticipantInfo } from './ParticipantInfo';
import { ScoreCard } from './ScoreCard';
import { SideNoteCard } from './SideNoteCard';

interface ResultViewProps {
  status: StatusKelolosan;
  peserta: AnnouncementData;
}

export function ResultView({ status, peserta }: ResultViewProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="hidden md:block">
        <Navbar />
      </div>
      <HasilHeaderMobile />

      <main className="mx-auto w-full max-w-[1240px] flex-1 px-5 pt-5 pb-14 sm:px-8 md:pt-8 md:pb-20">
        <Breadcrumb />

        <section
          aria-label="Kartu hasil pengumuman peserta"
          className="overflow-hidden rounded-3xl border border-[#E6E5E1] bg-white shadow-[0_12px_36px_rgba(20,20,20,0.05)]"
        >
          <HasilHero
            status={status}
            type={peserta.type}
            subType={peserta.sub_type}
          />

          <div className="p-6 sm:p-8 lg:px-10 lg:py-9">
            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[1fr_300px] lg:gap-8">
              <ParticipantInfo peserta={peserta} />

              <div className="space-y-3.5">
                <ScoreCard scoreLink={peserta.score_link} status={status} />
                <SideNoteCard status={status} />
              </div>
            </div>
          </div>

          <HasilActions status={status} peserta={peserta} />
        </section>

        <LangkahBerikutnya status={status} />
        <ContactStrip status={status} />
      </main>

      <Footer variant="result" />
    </div>
  );
}
