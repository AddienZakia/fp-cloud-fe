'use client';

import { useGetParticipants } from '@/hooks/participants/use-get-participant';
import { useUpdateParticipant } from '@/hooks/participants/use-update-participant';
import type { APIResponseError } from '@/types/api';
import type { ParticipantData, ParticipantStatusType } from '@/types/omits';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import type { AktivitasVerifikasi, PesertaPenyisihan } from '../types';
import { ActivityAndTipsRow } from './ActivityAndTipsRow';
import { ParticipantDetailCard } from './ParticipantDetailCard';
import {
  AllActivitiesModal,
  PanduanModal,
  ProfileModal,
} from './RegistrasiModals';
import { SearchPesertaCard } from './SearchPesertaCard';
import { Sidebar } from './Sidebar';
import { StatsGrid } from './StatsGrid';
import { TopBar } from './TopBar';

function getInitials(nama: string): string {
  return nama
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

function getNamaSingkat(nama: string): string {
  const parts = nama.trim().split(/\s+/);
  if (parts.length <= 2) return nama;
  return `${parts[0]} ${parts[1]}`;
}

function mapParticipantToPeserta(item: ParticipantData): PesertaPenyisihan {
  const rawStatus = item.participant_detail.status;
  const isTerverifikasi =
    rawStatus === 'REGISTERED' || rawStatus === 'VERIFIED';

  return {
    id: item.id,
    nomorPeserta: item.participant_number,
    nama: item.name,
    inisial: getInitials(item.name) || 'PS',
    email: item.email,
    telepon: item.phone,
    studentId: item.participant_detail.student_id,
    sekolah: item.instance_name,
    region: item.postal_detail.region,
    jenjang:
      item.participant_detail.type === 'MISSION'
        ? 'MISSION'
        : `${item.participant_detail.type} · ${item.participant_detail.sub_type}`,
    status: isTerverifikasi ? 'terverifikasi' : 'menunggu',
    teregistrasi: rawStatus === 'REGISTERED',
    tahap: rawStatus,
    raw: item,
  };
}

export function RegistrasiDashboard() {
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchError, setSearchError] = useState<string | null>(null);
  const [selectedNomor, setSelectedNomor] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [panduanOpen, setPanduanOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [allActivitiesOpen, setAllActivitiesOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const { data, isLoading, isError, error } = useGetParticipants({
    page: 1,
    limit: 50,
    order_by: 'createdAt',
    sort_by: 'desc',
    ...(submittedSearch ? { search: submittedSearch } : {}),
  });

  const updateParticipantMutation = useUpdateParticipant();

  const pesertaList = useMemo<PesertaPenyisihan[]>(() => {
    const list = data?.items?.participants ?? [];
    return list.map(mapParticipantToPeserta);
  }, [data]);

  const activities = useMemo<AktivitasVerifikasi[]>(
    () =>
      pesertaList.map((p) => ({
        id: String(p.id),
        inisial: p.inisial,
        namaSingkat: getNamaSingkat(p.nama),
        nomorPeserta: p.nomorPeserta,
        status: p.status,
      })),
    [pesertaList],
  );

  const selectedPeserta = useMemo(
    () =>
      pesertaList.find((p) => p.nomorPeserta === selectedNomor) ??
      pesertaList[0] ??
      null,
    [pesertaList, selectedNomor],
  );

  const totalTerdaftar = data?.pagination?.total_items ?? pesertaList.length;
  const sudahRegistrasi = useMemo(
    () => pesertaList.filter((p) => p.status === 'terverifikasi').length,
    [pesertaList],
  );
  const menungguCount = useMemo(
    () => pesertaList.filter((p) => p.status === 'menunggu').length,
    [pesertaList],
  );

  const handleFocusSearch = () => {
    searchInputRef.current?.focus();
    searchInputRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchError(null);
    setSubmittedSearch(trimmed);
    setSelectedNomor('');
  };

  const handleSelectByNomor = (nomorPeserta: string) => {
    setSelectedNomor(nomorPeserta);
    setSearchError(null);
  };

  const handleToggleRegistrasi = async (target: PesertaPenyisihan) => {
    const nextStatus: ParticipantStatusType = target.teregistrasi
      ? 'VERIFIED'
      : 'REGISTERED';
    const raw = target.raw;

    try {
      await updateParticipantMutation.mutateAsync({
        id: raw.id,
        payload: {
          id: raw.id,
          name: raw.name,
          user_id: raw.user_id,
          email: raw.email,
          postal: raw.postal,
          is_omits_class: raw.is_omits_class,
          my_its_pass: raw.my_its_pass,
          phone: raw.phone,
          instance_name: raw.instance_name,
          instance_address: raw.instance_address,
          participant_detail: {
            id: raw.participant_detail.id,
            participant_id: raw.participant_detail.participant_id,
            guardian_phone: raw.participant_detail.guardian_phone,
            student_id: raw.participant_detail.student_id,
            student_id_url: raw.participant_detail.student_id_url,
            status: nextStatus,
            type: raw.participant_detail.type,
            sub_type: raw.participant_detail.sub_type,
          },
        },
      });

      toast.success(
        nextStatus === 'REGISTERED'
          ? `${target.nama} berhasil ditandai telah registrasi.`
          : `Status registrasi ${target.nama} dikembalikan ke VERIFIED.`,
      );
    } catch (err) {
      const apiErr = err as APIResponseError;
      toast.error(
        apiErr?.response?.data?.message ||
          'Gagal memperbarui status registrasi peserta.',
      );
    }
  };

  const handleDownloadDaftar = () => {
    if (pesertaList.length === 0) {
      toast.info('Tidak ada data peserta untuk diunduh.');
      return;
    }

    const header = [
      'Nomor Peserta',
      'Nama Lengkap',
      'Jenjang',
      'Sekolah / Kampus',
      'Region',
      'NISN / NIM',
      'Status',
    ];

    const rows = pesertaList.map((item) => [
      item.nomorPeserta,
      `"${item.nama}"`,
      `"${item.jenjang}"`,
      `"${item.sekolah}"`,
      `"${item.region}"`,
      `"${item.studentId}"`,
      item.tahap,
    ]);

    const csvContent = [header.join(','), ...rows.map((r) => r.join(','))].join(
      '\n',
    );
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'daftar-peserta-omits-19.csv';
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Daftar peserta berhasil diunduh (CSV).');
  };

  const handlePrintCard = () => {
    if (!selectedPeserta) return;
    toast.info(`Menyiapkan cetak kartu peserta ${selectedPeserta.nama}...`);
    window.print();
  };

  const apiErrorMsg = (error as APIResponseError)?.response?.data?.message;

  return (
    <div className="font-inter flex min-h-screen bg-[#F5F5F3] text-[#141414]">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onFocusSearch={handleFocusSearch}
          pendingCount={menungguCount}
        />

        <main className="mx-auto w-full max-w-[1180px] flex-1 space-y-4 px-5 py-5 sm:space-y-5 sm:px-8 sm:py-7">
          {/* Page Heading Row */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <nav
                aria-label="Breadcrumb seluler"
                className="mb-1.5 flex items-center gap-1.5 text-[11px] lg:hidden"
              >
                <span className="font-medium text-[#8A8A86]">Dashboard</span>
                <span className="text-[#B5B5B0]" aria-hidden="true">
                  /
                </span>
                <span className="font-semibold text-[#141414]">
                  Registrasi Penyisihan
                </span>
              </nav>

              <h1 className="font-montserrat text-[28px] leading-[1.15] font-black tracking-[-0.03em] text-[#141414] sm:text-[34px]">
                Registrasi Penyisihan
              </h1>
              <p className="mt-1 text-[13px] font-medium text-[#737373]">
                Verifikasi dan tandai kehadiran peserta.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 print:hidden">
              <button
                type="button"
                onClick={handleDownloadDaftar}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[#E6E5E1] bg-white px-4 text-[12px] font-semibold text-[#141414] transition-colors hover:bg-[#FAFAF8]"
              >
                <Download
                  className="hidden h-3.5 w-3.5 text-[#525252] sm:block"
                  aria-hidden="true"
                />
                <span>Unduh Daftar</span>
                <ArrowDown
                  className="h-3.5 w-3.5 text-[#525252] sm:hidden"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => setPanduanOpen(true)}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#F25C14] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[#DC4E0B] lg:bg-[#141414] lg:hover:bg-[#2A2A2A]"
              >
                <span>Panduan</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <StatsGrid
            totalPeserta={totalTerdaftar}
            sudahRegistrasi={sudahRegistrasi}
            menungguRegistrasi={menungguCount}
            onOpenActivityModal={() => setAllActivitiesOpen(true)}
          />

          <SearchPesertaCard
            query={searchQuery}
            onQueryChange={(val) => {
              setSearchQuery(val);
              if (searchError) setSearchError(null);
            }}
            onSubmit={handleSearchSubmit}
            inputRef={searchInputRef}
            errorMessage={searchError}
          />

          {isLoading ? (
            <div className="rounded-[22px] border border-[#EAEAE6] bg-white p-8 text-center text-[13px] text-[#737373]">
              Memuat data peserta...
            </div>
          ) : isError ? (
            <div className="rounded-[22px] border border-[#FECACA] bg-[#FEF2F2] p-6 text-[13px] font-medium text-[#DC2626]">
              {apiErrorMsg ||
                'Gagal memuat daftar peserta. Pastikan Anda login sebagai admin.'}
            </div>
          ) : selectedPeserta ? (
            <ParticipantDetailCard
              peserta={selectedPeserta}
              isUpdating={updateParticipantMutation.isPending}
              onOpenProfile={() => setProfileOpen(true)}
              onPrintCard={handlePrintCard}
              onToggleRegistrasi={handleToggleRegistrasi}
            />
          ) : (
            <div className="rounded-[22px] border border-[#EAEAE6] bg-white p-8 text-center text-[13px] text-[#737373]">
              Tidak ada peserta yang ditemukan.
            </div>
          )}

          <ActivityAndTipsRow
            activities={activities}
            selectedNomor={selectedPeserta?.nomorPeserta ?? ''}
            onSelectActivity={handleSelectByNomor}
            onOpenAllActivities={() => setAllActivitiesOpen(true)}
            onOpenPanduan={() => setPanduanOpen(true)}
          />
        </main>
      </div>

      <PanduanModal open={panduanOpen} onOpenChange={setPanduanOpen} />
      {selectedPeserta ? (
        <ProfileModal
          open={profileOpen}
          onOpenChange={setProfileOpen}
          peserta={selectedPeserta}
        />
      ) : null}
      <AllActivitiesModal
        open={allActivitiesOpen}
        onOpenChange={setAllActivitiesOpen}
        activities={activities}
        onSelectActivity={handleSelectByNomor}
      />
    </div>
  );
}
