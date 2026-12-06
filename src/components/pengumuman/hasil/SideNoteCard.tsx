import type { StatusKelolosan } from './HasilHero';

interface SideNoteCardProps {
  status: StatusKelolosan;
}

export function SideNoteCard({ status }: SideNoteCardProps) {
  const isLolos = status === 'lolos';

  return (
    <div className="rounded-2xl border border-[#E6E5E1] bg-white p-4 lg:border-[#141414] lg:bg-[#141414] lg:p-5 lg:text-white">
      <p className="text-[10px] font-bold tracking-[0.1em] text-[#F25C14] uppercase">
        {isLolos ? 'TAHAP BERIKUTNYA' : 'CATATAN'}
      </p>

      <h3 className="font-montserrat mt-1.5 text-[14px] font-bold text-[#141414] lg:text-[15px] lg:text-white">
        {isLolos
          ? 'Gabung grup dan unduh SK resmi.'
          : 'Tetap semangat dan terus berlatih.'}
      </h3>

      <p className="mt-1 text-[12px] leading-relaxed text-[#737373] lg:text-[#A3A3A3]">
        {isLolos
          ? 'Gunakan tautan di bawah untuk informasi teknis babak final.'
          : 'Lihat dokumen nilai dan nantikan kesempatan berikutnya.'}
      </p>
    </div>
  );
}
