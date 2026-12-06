'use client';

import { useGetAnnouncement } from '@/hooks/participants/use-get-announcement';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { type StatusKelolosan } from './HasilHero';
import { ResultView } from './ResultView';

interface AnnouncementResultClientProps {
  expectedStatus: StatusKelolosan;
  nomor: string;
  postal: string;
}

export function AnnouncementResultClient({
  expectedStatus,
  nomor,
  postal,
}: AnnouncementResultClientProps) {
  const router = useRouter();
  const { data, isLoading, isError } = useGetAnnouncement({
    participant_number: nomor,
    postal,
  });

  useEffect(() => {
    if (!nomor || !postal) {
      router.replace('/pengumuman');
      return;
    }

    if (data) {
      const actualStatus: StatusKelolosan =
        data.result === 'Lolos' ? 'lolos' : 'gagal';
      if (actualStatus !== expectedStatus) {
        const query = `no=${encodeURIComponent(data.participant_number)}&postal=${encodeURIComponent(postal)}`;
        router.replace(`/pengumuman/${actualStatus}?${query}`);
      }
    }
  }, [data, expectedStatus, nomor, postal, router]);

  if (isLoading || !nomor || !postal) {
    return (
      <div className="flex min-h-screen items-center justify-center px-5">
        <div className="rounded-3xl border border-[#E6E5E1] bg-white px-8 py-7 text-center shadow-xs">
          <p className="font-montserrat text-[16px] font-bold text-[#141414]">
            Memuat hasil pengumuman...
          </p>
          <p className="mt-1 text-[13px] text-[#737373]">
            Mengambil data resmi peserta {nomor}.
          </p>
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center px-5">
        <div className="max-w-md rounded-3xl border border-[#E6E5E1] bg-white p-8 text-center shadow-xs">
          <h1 className="font-montserrat text-[20px] font-black text-[#141414]">
            Data Tidak Ditemukan
          </h1>
          <p className="mt-2 text-[13px] text-[#737373]">
            Pastikan nomor peserta dan kode pos yang dimasukkan sudah sesuai.
          </p>
          <Link
            href="/pengumuman"
            className="mt-5 inline-flex rounded-full bg-[#F25C14] px-6 py-2.5 text-[13px] font-semibold text-white hover:bg-[#DC4E0B]"
          >
            Kembali ke Pengumuman
          </Link>
        </div>
      </div>
    );
  }

  return <ResultView status={expectedStatus} peserta={data} />;
}
