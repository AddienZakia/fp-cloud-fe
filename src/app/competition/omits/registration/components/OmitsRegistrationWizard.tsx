'use client';

import { CheckCircle2 } from 'lucide-react';
import { useOmitsRegistrationForm } from '../hooks/useOmitsRegistrationForm';
import { PageHeading } from './PageHeading';
import { RegistrationHeader } from './RegistrationHeader';
import { SectionDropdown } from './SectionDropdown';
import { SectionSidebar } from './SectionSidebar';
import { Stepper } from './Stepper';
import { WizardFooter } from './WizardFooter';
import { ParticipantStep } from './steps/ParticipantStep';
import { PaymentStep } from './steps/PaymentStep';
import { PendaftarStep } from './steps/PendaftarStep';

export function OmitsRegistrationWizard() {
  const {
    form,
    activeSection,
    activeStep,
    participantCount,
    completedSections,
    errors,
    draftSaved,
    isSubmitted,
    promoStatus,
    pricing,
    updatePendaftar,
    updateParticipant,
    updatePayment,
    applyPromoCode,
    handleNext,
    handleBack,
    canNavigateTo,
    goToSection,
    saveDraftNow,
    handleSubmit,
    resetForm,
  } = useOmitsRegistrationForm();

  const activeParticipantIdx = activeSection.startsWith('participant-')
    ? Number(activeSection.replace('participant-', '')) - 1
    : -1;

  return (
    <div className="font-inter min-h-screen bg-[#F5F5F3] pb-16 text-[#141414]">
      <RegistrationHeader />

      <main className="mx-auto w-full max-w-[1120px] px-4 sm:px-6">
        <PageHeading />

        {isSubmitted ? (
          <section className="mt-8 rounded-3xl border border-[#E6E5E1] bg-white p-8 text-center shadow-[0_8px_30px_rgba(17,17,17,0.04)] sm:p-12">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E7F8EE] text-[#15803D]">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 className="font-montserrat mt-4 text-[24px] font-black tracking-[-0.025em] text-[#111111] sm:text-[28px]">
              Pendaftaran OMITS Berhasil Dikirim!
            </h2>
            <p className="mx-auto mt-2 max-w-[480px] text-[14px] leading-relaxed text-[#737373]">
              Terima kasih telah mendaftar OMITS 19th. Panitia akan
              memverifikasi data peserta dan bukti pembayaran Anda maksimal 1×24
              jam.
            </p>
            <button
              type="button"
              onClick={resetForm}
              className="mt-6 cursor-pointer rounded-full bg-[#F26B1D] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#DC4E0B]"
            >
              Daftarkan Peserta Lain
            </button>
          </section>
        ) : (
          <>
            <Stepper activeStep={activeStep} scheme={form.pendaftar.skema} />

            <section className="mt-5 overflow-hidden rounded-3xl border border-[#E6E5E1] bg-white shadow-[0_8px_30px_rgba(17,17,17,0.04)]">
              <div className="p-5 sm:p-8 lg:flex lg:gap-8">
                <SectionSidebar
                  activeStep={activeStep}
                  activeSection={activeSection}
                  completedSections={completedSections}
                  form={form}
                  canNavigateTo={canNavigateTo}
                  onNavigate={goToSection}
                />

                <div className="min-w-0 flex-1">
                  <SectionDropdown
                    activeSection={activeSection}
                    completedSections={completedSections}
                    scheme={form.pendaftar.skema}
                    canNavigateTo={canNavigateTo}
                    onNavigate={goToSection}
                  />

                  {activeSection === 'pendaftar' ? (
                    <PendaftarStep
                      data={form.pendaftar}
                      errors={errors}
                      draftSaved={draftSaved}
                      onChange={updatePendaftar}
                    />
                  ) : null}

                  {activeParticipantIdx >= 0 ? (
                    <ParticipantStep
                      index={activeParticipantIdx}
                      totalParticipants={participantCount}
                      scheme={form.pendaftar.skema}
                      data={form.participants[activeParticipantIdx]}
                      errors={errors}
                      onChange={updateParticipant}
                    />
                  ) : null}

                  {activeSection === 'payment' ? (
                    <PaymentStep
                      data={form.payment}
                      pricing={pricing}
                      promoStatus={promoStatus}
                      errors={errors}
                      onChange={updatePayment}
                      onApplyPromo={applyPromoCode}
                    />
                  ) : null}
                </div>
              </div>

              <WizardFooter
                activeSection={activeSection}
                scheme={form.pendaftar.skema}
                onBack={handleBack}
                onNext={handleNext}
                onSubmit={handleSubmit}
                onSaveDraft={saveDraftNow}
              />
            </section>
          </>
        )}
      </main>
    </div>
  );
}
