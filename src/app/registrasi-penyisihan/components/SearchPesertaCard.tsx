'use client';

import { ArrowRight, Search } from 'lucide-react';
import type { RefObject } from 'react';

interface SearchPesertaCardProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  inputRef: RefObject<HTMLInputElement>;
  errorMessage?: string | null;
}

export function SearchPesertaCard({
  query,
  onQueryChange,
  onSubmit,
  inputRef,
  errorMessage,
}: SearchPesertaCardProps) {
  return (
    <section
      aria-labelledby="cari-peserta-heading"
      className="rounded-[22px] border border-[#EAEAE6] bg-white p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2
            id="cari-peserta-heading"
            className="font-montserrat text-[16px] font-extrabold tracking-[-0.02em] text-[#141414]"
          >
            Cari peserta
          </h2>
          <p className="mt-0.5 hidden text-[12px] text-[#737373] sm:block">
            Cari berdasarkan nomor peserta, nama, atau sekolah.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E7F8EE] px-2.5 py-1 text-[10px] font-bold tracking-[0.06em] text-[#15803D] uppercase sm:px-3">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#22C55E]"
            aria-hidden="true"
          />
          <span className="sm:hidden">REAL-TIME</span>
          <span className="hidden sm:inline">DATA REAL-TIME</span>
        </span>
      </div>

      <form
        onSubmit={onSubmit}
        noValidate
        className="mt-3.5 flex flex-col gap-3 sm:mt-4 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#8A8A86]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Nomor peserta (ex: 180101001)"
            aria-label="Cari peserta berdasarkan nomor peserta, nama, atau sekolah"
            className="h-12 w-full rounded-full border border-[#E6E5E1] bg-[#FAFAF8] pr-4 pl-11 text-[13px] font-medium text-[#141414] transition-colors placeholder:text-[#8A8A86] focus:border-[#F25C14] focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex h-12 w-full shrink-0 items-center justify-between gap-3 rounded-full bg-[#F25C14] py-1.5 pr-1.5 pl-6 text-[13px] font-semibold text-white transition-colors hover:bg-[#DC4E0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] sm:w-auto sm:justify-center"
        >
          <span>Cari Peserta</span>
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20"
            aria-hidden="true"
          >
            <ArrowRight className="h-4 w-4" />
          </span>
        </button>
      </form>

      {errorMessage ? (
        <p className="mt-2.5 text-[12px] font-medium text-[#DC2626]">
          {errorMessage}
        </p>
      ) : null}
    </section>
  );
}
