'use client';

import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { RegistrationFormState, SubSectionId, WizardStep } from '../types';
import { TeamDiscountCard } from './TeamDiscountCard';

interface SectionSidebarProps {
  activeStep: WizardStep;
  activeSection: SubSectionId;
  completedSections: SubSectionId[];
  form: RegistrationFormState;
  canNavigateTo: (target: SubSectionId) => boolean;
  onNavigate: (target: SubSectionId) => void;
}

export function SectionSidebar({
  activeStep,
  activeSection,
  completedSections,
  form,
  canNavigateTo,
  onNavigate,
}: SectionSidebarProps) {
  if (activeStep === 3) {
    const p1Name = form.participants[0].namaLengkap.trim() || 'Raka';
    const p2Name = form.participants[1].namaLengkap.trim() || 'Salsa';

    const summaryItems: { id: SubSectionId; label: string }[] = [
      { id: 'campus', label: 'Data Kampus' },
      { id: 'participant-1', label: `Peserta 1 · ${p1Name}` },
      { id: 'participant-2', label: `Peserta 2 · ${p2Name}` },
    ];

    return (
      <aside className="hidden w-[290px] shrink-0 flex-col justify-between rounded-2xl border border-[#E6E5E1] bg-[#FAFAF8] p-5 lg:flex">
        <div>
          <p className="text-[10px] font-bold tracking-[0.12em] text-[#8A8A86] uppercase">
            RINGKASAN PENDAFTARAN
          </p>

          <ul className="mt-4 space-y-2.5">
            {summaryItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2 py-1.5 text-left text-[13px] font-medium text-[#141414] transition-colors hover:bg-white"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FDE9DD] text-[#F26B1D]">
                    <Check className="h-3 w-3 stroke-[2.75]" />
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <dl className="mt-5 space-y-2 rounded-2xl border border-[#E6E5E1] bg-white p-4 text-[12px]">
            <div className="flex items-center justify-between">
              <dt className="text-[#737373]">Kategori</dt>
              <dd className="font-bold text-[#141414]">Mahasiswa</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#737373]">Jumlah peserta</dt>
              <dd className="font-bold text-[#141414]">2 orang</dd>
            </div>
          </dl>
        </div>

        <div className="mt-6">
          <TeamDiscountCard description="Diskon bundle otomatis diterapkan." />
        </div>
      </aside>
    );
  }

  const navItems: { id: SubSectionId; code: string; label: string }[] = [
    {
      id: 'campus',
      code: '01',
      label: activeStep === 1 ? 'Informasi Pendaftar' : 'Data Kampus',
    },
    {
      id: 'participant-1',
      code: '02',
      label: 'Peserta 1',
    },
    {
      id: 'participant-2',
      code: '03',
      label: 'Peserta 2',
    },
  ];

  return (
    <aside className="hidden w-[290px] shrink-0 flex-col justify-between rounded-2xl border border-[#E6E5E1] bg-[#FAFAF8] p-5 lg:flex">
      <div>
        <p className="text-[10px] font-bold tracking-[0.12em] text-[#8A8A86] uppercase">
          SUB-BAGIAN
        </p>

        <ul className="mt-4 space-y-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            const isCompleted = completedSections.includes(item.id);
            const clickable = canNavigateTo(item.id);

            return (
              <li key={item.id}>
                <button
                  type="button"
                  disabled={!clickable}
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-[13px] transition-colors',
                    isActive
                      ? 'border-[#F26B1D] bg-white font-bold text-[#141414]'
                      : clickable
                        ? 'cursor-pointer border-transparent font-medium text-[#525252] hover:bg-white'
                        : 'cursor-not-allowed border-transparent font-medium text-[#A3A39E]',
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold',
                        isActive
                          ? 'bg-[#F26B1D] text-white'
                          : isCompleted
                            ? 'bg-[#FDE9DD] text-[#F26B1D]'
                            : 'bg-[#ECEBE7] text-[#8A8A86]',
                      )}
                    >
                      {isCompleted && !isActive ? (
                        <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                      ) : (
                        item.code
                      )}
                    </span>
                    <span>{item.label}</span>
                  </span>

                  {isActive ? (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#F26B1D]"
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-8">
        <TeamDiscountCard />
      </div>
    </aside>
  );
}
