'use client';

import { cn } from '@/lib/utils';
import { Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { RegistrationScheme, SubSectionId } from '../types';

interface SectionDropdownProps {
  activeSection: SubSectionId;
  completedSections: SubSectionId[];
  scheme: RegistrationScheme;
  canNavigateTo: (target: SubSectionId) => boolean;
  onNavigate: (target: SubSectionId) => void;
}

const SECTION_LABELS: Record<SubSectionId, { code: string; label: string }> = {
  pendaftar: { code: '01', label: 'Informasi Pendaftar' },
  'participant-1': { code: '01', label: 'Peserta 1' },
  'participant-2': { code: '02', label: 'Peserta 2' },
  'participant-3': { code: '03', label: 'Peserta 3' },
  'participant-4': { code: '04', label: 'Peserta 4' },
  'participant-5': { code: '05', label: 'Peserta 5' },
  payment: { code: '03', label: 'Ringkasan Pendaftaran' },
};

export function SectionDropdown({
  activeSection,
  completedSections,
  scheme,
  canNavigateTo,
  onNavigate,
}: SectionDropdownProps) {
  const [open, setOpen] = useState(false);
  const current = SECTION_LABELS[activeSection];

  const availableSections: SubSectionId[] =
    scheme === 'bundle'
      ? [
          'pendaftar',
          'participant-1',
          'participant-2',
          'participant-3',
          'participant-4',
          'participant-5',
          'payment',
        ]
      : ['pendaftar', 'participant-1', 'payment'];

  return (
    <div className="relative mb-5 lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between rounded-2xl border border-[#F26B1D] bg-white px-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B1D]"
      >
        <span className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F26B1D] text-[11px] font-bold text-white">
            {current.code}
          </span>
          <span className="text-[14px] font-bold text-[#141414]">
            {current.label}
          </span>
        </span>
        <ChevronDown
          className={cn(
            'h-4 w-4 text-[#737373] transition-transform',
            open ? 'rotate-180' : '',
          )}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div className="absolute right-0 left-0 z-20 mt-2 rounded-2xl border border-[#E6E5E1] bg-white p-2 shadow-lg">
          {availableSections.map((id) => {
            const meta = SECTION_LABELS[id];
            const isActive = id === activeSection;
            const isDone = completedSections.includes(id);
            const allowed = canNavigateTo(id);

            return (
              <button
                key={id}
                type="button"
                disabled={!allowed}
                onClick={() => {
                  onNavigate(id);
                  setOpen(false);
                }}
                className={cn(
                  'flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13px]',
                  isActive
                    ? 'bg-[#FDE9DD]/60 font-bold text-[#141414]'
                    : allowed
                      ? 'font-medium text-[#525252] hover:bg-[#F5F5F3]'
                      : 'cursor-not-allowed text-[#A3A39E]',
                )}
              >
                <span>{meta.label}</span>
                {isDone ? (
                  <Check
                    className="h-4 w-4 text-[#F26B1D]"
                    aria-hidden="true"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
