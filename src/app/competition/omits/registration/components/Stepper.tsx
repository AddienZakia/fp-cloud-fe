import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { RegistrationScheme, WizardStep } from '../types';

interface StepperProps {
  activeStep: WizardStep;
  scheme: RegistrationScheme;
}

export function Stepper({ activeStep, scheme }: StepperProps) {
  const steps: {
    step: WizardStep;
    title: string;
    subtitle: string;
    mobileLabel: string;
  }[] = [
    {
      step: 1,
      title: 'Data Pendaftar',
      subtitle: 'Akun & kontak',
      mobileLabel: 'Data',
    },
    {
      step: 2,
      title: 'Data Peserta',
      subtitle: scheme === 'bundle' ? 'Bundle 5 orang' : 'Individu 1 orang',
      mobileLabel: 'Peserta',
    },
    {
      step: 3,
      title: 'Detail & Pembayaran',
      subtitle: 'Bayar & konfirmasi',
      mobileLabel: 'Bayar',
    },
  ];

  return (
    <nav aria-label="Tahapan pendaftaran" className="mt-6">
      {/* Mobile compact stepper */}
      <div className="rounded-2xl border border-[#E6E5E1] bg-white px-5 py-4 lg:hidden">
        <ol className="grid grid-cols-3 items-center">
          {steps.map((item, idx) => {
            const isCompleted = item.step < activeStep;
            const isActive = item.step === activeStep;

            return (
              <li
                key={item.step}
                aria-current={isActive ? 'step' : undefined}
                className="relative flex flex-col items-center text-center"
              >
                {idx < steps.length - 1 ? (
                  <span
                    className="absolute top-3.5 left-[calc(50%+18px)] h-px w-[calc(100%-36px)] bg-[#E6E5E1]"
                    aria-hidden="true"
                  />
                ) : null}

                <span
                  className={cn(
                    'relative z-10 flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold',
                    isActive
                      ? 'bg-[#111111] text-white'
                      : isCompleted
                        ? 'bg-[#FDE9DD] text-[#F26B1D]'
                        : 'bg-[#F0EFEA] text-[#737373]',
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                  ) : (
                    item.step
                  )}
                </span>

                <span
                  className={cn(
                    'mt-1.5 text-[11px]',
                    isActive
                      ? 'font-bold text-[#111111]'
                      : 'font-medium text-[#737373]',
                  )}
                >
                  {item.mobileLabel}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Desktop horizontal 3-column stepper */}
      <div className="hidden overflow-hidden rounded-2xl border border-[#E6E5E1] bg-white lg:block">
        <ol className="grid grid-cols-3 divide-x divide-[#EFEFEA]">
          {steps.map((item) => {
            const isCompleted = item.step < activeStep;
            const isActive = item.step === activeStep;

            return (
              <li
                key={item.step}
                aria-current={isActive ? 'step' : undefined}
                className={cn(
                  'relative flex items-center gap-3.5 px-6 py-4',
                  isActive ? 'border-b-2 border-b-[#F26B1D]' : '',
                )}
              >
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-bold',
                    isActive
                      ? 'bg-[#111111] text-white'
                      : isCompleted
                        ? 'bg-[#FDE9DD] text-[#F26B1D]'
                        : 'bg-[#F0EFEA] text-[#737373]',
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4 stroke-[2.75]" />
                  ) : (
                    item.step
                  )}
                </span>

                <div>
                  <p
                    className={cn(
                      'text-[13px] font-bold',
                      isActive ? 'text-[#111111]' : 'text-[#525252]',
                    )}
                  >
                    {item.title}
                  </p>
                  <p className="text-[11px] text-[#8A8A86]">{item.subtitle}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
