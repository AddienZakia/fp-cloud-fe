'use client';

import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { INITIAL_AKTIVITAS, INITIAL_PESERTA_LIST } from '../lib/mock-data';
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

function formatWaktuSekarang(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}.${mm}`;
}

function getNamaSingkat(nama: string): string {
  const parts = nama.trim().split(/\s+/);
  if (parts.length <= 2) return nama;
  return `${parts[0]} ${parts[1]}`;
}

export function RegistrasiDashboard() {
  const [pesertaList, setPesertaList] =
    useState<PesertaPenyisihan[]>(INITIAL_PESERTA_LIST);
  const [activities, setActivities] =
    useState<AktivitasVerifikasi[]>(INITIAL_AKTIVITAS);
  const [selectedNomor, setSelectedNomor] = useState<string>(
    INITIAL_PESERTA_LIST[0].nomorPeserta,
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [searchError, setSearchError] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [panduanOpen, setPanduanOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [allActivitiesOpen, setAllActivitiesOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedPeserta = useMemo(
    () =>
      pesertaList.find((p) => p.nomorPeserta === selectedNomor) ??
      pesertaList[0],
    [pesertaList, selectedNomor],
  );

  const extraRegisteredCount = useMemo(
    () =>
      pesertaList.filter((p) => {
        const initial = INITIAL_PESERTA_LIST.find(
          (init) => init.nomorPeserta === p.nomorPeserta,
        );
        return p.teregistrasi && !initial?.teregistrasi;
      }).length,
    [pesertaList],
  );

  const totalTerdaftar = 1248 + extraRegisteredCount;
  const hariIniDelta = 12 + extraRegisteredCount;

  const pendingCount = useMemo(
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
    const normalized = searchQuery.trim().toLowerCase();

    if (!normalized) {
      setSearchError(
        'Masukkan nomor peserta, nama, atau sekolah terlebih dahulu.',
      );
      return;
    }

    const match = pesertaList.find(
      (item) =>
        item.nomorPeserta.toLowerCase().includes(normalized) ||
        item.nama.toLowerCase().includes(normalized) ||
        item.sekolah.toLowerCase().includes(normalized),
    );

    if (!match) {
      setSearchError(
        `Peserta dengan kata kunci "${searchQuery.trim()}" tidak ditemukan.`,
      );
      return;
    }

    setSearchError(null);
    setSelectedNomor(match.nomorPeserta);
    toast.success(`Menampilkan data ${match.nama} (${match.nomorPeserta}).`);
  };

  const handleSelectByNomor = (nomorPeserta: string) => {
    setSelectedNomor(nomorPeserta);
    setSearchError(null);
  };

  const handleToggleRegistrasi = (nomorPeserta: string) => {
    const target = pesertaList.find((p) => p.nomorPeserta === nomorPeserta);
    if (!target) return;

    const nextTeregistrasi = !target.teregistrasi;
    const waktu = formatWaktuSekarang();

    setPesertaList((prev) =>
      prev.map((item) =>
        item.nomorPeserta === nomorPeserta
          ? {
              ...item,
              status: nextTeregistrasi ? 'terverifikasi' : item.status,
              teregistrasi: nextTeregistrasi,
              waktuRegistrasi: nextTeregistrasi ? `${waktu} WIB` : undefined,
            }
          : item,
      ),
    );

    if (nextTeregistrasi) {
      const newActivity: AktivitasVerifikasi = {
        id: `act-${Date.now()}`,
        waktu,
        inisial: target.inisial,
        namaSingkat: getNamaSingkat(target.nama),
        nomorPeserta: target.nomorPeserta,
        status: 'terverifikasi',
      };
      setActivities((prev) => [
        newActivity,
        ...prev.filter((a) => a.nomorPeserta !== target.nomorPeserta),
      ]);
      toast.success(`${target.nama} berhasil ditandai telah registrasi.`);
    } else {
      toast.info(`Status registrasi ${target.nama} dibatalkan.`);
    }
  };

  const handleDownloadDaftar = () => {
    const header = [
      'Nomor Peserta',
      'Nama Lengkap',
      'Jenjang',
      'Sekolah',
      'Region',
      'Ruang Ujian',
      'Status Verifikasi',
      'Kehadiran Final',
    ];

    const rows = pesertaList.map((item) => [
      item.nomorPeserta,
      `"${item.nama}"`,
      `"${item.jenjang}"`,
      `"${item.sekolah}"`,
      `"${item.region}"`,
      `"${item.ruangUjian}"`,
      item.status === 'terverifikasi' ? 'Terverifikasi' : 'Menunggu',
      item.teregistrasi ? 'Sudah Registrasi' : 'Belum Registrasi',
    ]);

    const csvContent = [header.join(','), ...rows.map((r) => r.join(','))].join(
      '\n',
    );
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'daftar-registrasi-penyisihan-omits-19.csv';
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Daftar peserta berhasil diunduh (CSV).');
  };

  const handlePrintCard = () => {
    toast.info(`Menyiapkan cetak kartu peserta ${selectedPeserta.nama}...`);
    window.print();
  };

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
          pendingCount={pendingCount}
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
                Verifikasi dan tandai kehadiran peserta babak final.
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
            totalTerdaftar={totalTerdaftar}
            hariIniDelta={hariIniDelta}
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

          <ParticipantDetailCard
            peserta={selectedPeserta}
            onOpenProfile={() => setProfileOpen(true)}
            onPrintCard={handlePrintCard}
            onToggleRegistrasi={handleToggleRegistrasi}
          />

          <ActivityAndTipsRow
            activities={activities}
            selectedNomor={selectedPeserta.nomorPeserta}
            onSelectActivity={handleSelectByNomor}
            onOpenAllActivities={() => setAllActivitiesOpen(true)}
            onOpenPanduan={() => setPanduanOpen(true)}
          />
        </main>
      </div>

      <PanduanModal open={panduanOpen} onOpenChange={setPanduanOpen} />
      <ProfileModal
        open={profileOpen}
        onOpenChange={setProfileOpen}
        peserta={selectedPeserta}
      />
      <AllActivitiesModal
        open={allActivitiesOpen}
        onOpenChange={setAllActivitiesOpen}
        activities={activities}
        onSelectActivity={handleSelectByNomor}
      />
    </div>
  );
}
