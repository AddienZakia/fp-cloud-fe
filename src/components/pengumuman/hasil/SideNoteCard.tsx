import type { StatusKelolosan } from '@/lib/mock-pengumuman';

interface SideNoteCardProps {
  status: StatusKelolosan;
}

export function SideNoteCard({ status }: SideNoteCardProps) {
  const isLolos = status === 'lolos';

  return (
    <div className="rounded-2xl border border-[#E6E5E1] bg-white p-4 lg:border-[#141414] lg:bg-[#141414] lg:p-5 lg:text-white">
      <p className="text-[10px] font-bold tracking-[0.1em] text-[#F25C14] uppercase">
        {isLolos ? 'BABAK FINAL' : 'CATATAN'}
      </p>

      <h3 className="font-montserrat mt-1.5 text-[14px] font-bold text-[#141414] lg:text-[15px] lg:text-white">
        {isLolos ? (
          <>
            12 Desember 2026
            <span className="lg:hidden"> · Jakarta</span>
          </>
        ) : (
          'Jangan berhenti di sini.'
        )}
      </h3>

      <p className="mt-1 text-[12px] leading-relaxed text-[#737373] lg:text-[#A3A3A3]">
        {isLolos
          ? 'Jakarta Convention Center'
          : 'Lihat rincian nilai dan siapkan langkah berikutnya.'}
      </p>
    </div>
  );
}
