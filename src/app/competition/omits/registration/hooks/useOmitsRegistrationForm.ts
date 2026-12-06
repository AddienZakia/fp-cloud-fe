'use client';

import { useBulkCreateParticipants } from '@/hooks/participants/use-bulk-create-participants';
import { useCreateParticipant } from '@/hooks/participants/use-create-participant';
import { useCreatePayment } from '@/hooks/payment/use-create-payment';
import type { APIResponseError } from '@/types/api';
import type {
  ParticipantData as BackendParticipantData,
  SnapPaymentData,
} from '@/types/omits';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
  DRAFT_STORAGE_KEY,
  INITIAL_FORM_STATE,
  createEmptyParticipant,
} from '../lib/constants';
import { calculateOmitsRegistrationPrice } from '../lib/pricing';
import type {
  FieldErrors,
  OmitsRegistrationFormState,
  OmitsSubType,
  ParticipantData,
  PaymentData,
  PendaftarData,
  SubSectionId,
  WizardStep,
} from '../types';

const BUNDLE_SECTIONS: SubSectionId[] = [
  'pendaftar',
  'participant-1',
  'participant-2',
  'participant-3',
  'participant-4',
  'participant-5',
  'payment',
];

const INDIVIDU_SECTIONS: SubSectionId[] = [
  'pendaftar',
  'participant-1',
  'payment',
];

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validatePendaftar(data: PendaftarData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.sekolah.trim()) {
    errors.sekolah = 'Nama sekolah wajib diisi.';
  }
  if (!data.alamatSekolah.trim()) {
    errors.alamatSekolah = 'Alamat sekolah wajib diisi.';
  }
  if (!/^\d{5}$/.test(data.kodePos.trim())) {
    errors.kodePos = 'Kode pos harus 5 digit angka.';
  }
  if (!data.jenjang) {
    errors.jenjang = 'Pilih jenjang pendidikan.';
  }
  if (!data.setujuSyarat) {
    errors.setujuSyarat = 'Anda harus menyetujui syarat & ketentuan.';
  }
  return errors;
}

function validateParticipant(data: ParticipantData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.namaLengkap.trim()) {
    errors.namaLengkap = 'Nama lengkap wajib diisi.';
  }
  if (!data.nisn.trim()) {
    errors.nisn = 'NISN wajib diisi.';
  }
  if (!validateEmail(data.email)) {
    errors.email = 'Format email tidak valid.';
  }
  if (data.noWhatsapp.replace(/\D/g, '').length < 9) {
    errors.noWhatsapp = 'Nomor WhatsApp minimal 9 digit.';
  }
  if (!data.buktiNisn?.key) {
    errors.buktiNisn = 'Unggah bukti NISN peserta.';
  }
  return errors;
}

function validatePayment(data: PaymentData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.metode) {
    errors.metode = 'Pilih metode pembayaran.';
  }
  if (!data.setujuPernyataan) {
    errors.setujuPernyataan =
      'Centang pernyataan persetujuan sebelum mengirim.';
  }
  return errors;
}

function getParticipantIndex(section: SubSectionId): number {
  if (!section.startsWith('participant-')) return -1;
  return Number(section.replace('participant-', '')) - 1;
}

export function useOmitsRegistrationForm() {
  const [form, setForm] =
    useState<OmitsRegistrationFormState>(INITIAL_FORM_STATE);
  const [activeSection, setActiveSection] = useState<SubSectionId>('pendaftar');
  const [completedSections, setCompletedSections] = useState<SubSectionId[]>(
    [],
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [draftSaved, setDraftSaved] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [paymentResult, setPaymentResult] = useState<SnapPaymentData | null>(
    null,
  );

  const createParticipantMutation = useCreateParticipant();
  const bulkCreateMutation = useBulkCreateParticipants();
  const createPaymentMutation = useCreatePayment();

  const sectionOrder = useMemo(
    () =>
      form.pendaftar.skema === 'bundle' ? BUNDLE_SECTIONS : INDIVIDU_SECTIONS,
    [form.pendaftar.skema],
  );

  const participantCount = form.pendaftar.skema === 'bundle' ? 5 : 1;

  // Hydrate draft from localStorage once on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<OmitsRegistrationFormState>;
        if (parsed.pendaftar && parsed.participants && parsed.payment) {
          const normalizedParticipants = Array.from(
            { length: 5 },
            (_, idx) => ({
              ...createEmptyParticipant(),
              ...parsed.participants?.[idx],
            }),
          );

          setForm({
            pendaftar: { ...INITIAL_FORM_STATE.pendaftar, ...parsed.pendaftar },
            participants: normalizedParticipants,
            payment: { ...INITIAL_FORM_STATE.payment, ...parsed.payment },
          });
          setDraftSaved(true);
        }
      }
    } catch {
      // Abaikan jika draft korup
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Debounced auto-save to localStorage
  useEffect(() => {
    if (!isHydrated || isSubmitted) return;

    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(form));
        setDraftSaved(true);
      } catch {
        // Abaikan jika storage penuh
      }
    }, 500);

    return () => window.clearTimeout(timer);
  }, [form, isHydrated, isSubmitted]);

  const activeStep: WizardStep = useMemo(() => {
    if (activeSection === 'pendaftar') return 1;
    if (activeSection === 'payment') return 3;
    return 2;
  }, [activeSection]);

  const pricing = useMemo(
    () =>
      calculateOmitsRegistrationPrice(
        form.pendaftar.skema,
        form.pendaftar.jenjang,
        form.payment.metode,
      ),
    [form.pendaftar.skema, form.pendaftar.jenjang, form.payment.metode],
  );

  const clearFieldError = useCallback((field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const updatePendaftar = useCallback(
    <K extends keyof PendaftarData>(key: K, value: PendaftarData[K]) => {
      setForm((prev) => ({
        ...prev,
        pendaftar: {
          ...prev.pendaftar,
          [key]: value,
        },
      }));
      clearFieldError(key);
    },
    [clearFieldError],
  );

  const updateParticipant = useCallback(
    <K extends keyof ParticipantData>(
      index: number,
      key: K,
      value: ParticipantData[K],
    ) => {
      setForm((prev) => {
        const nextParticipants = [...prev.participants];
        nextParticipants[index] = {
          ...nextParticipants[index],
          [key]: value,
        };
        return {
          ...prev,
          participants: nextParticipants,
        };
      });
      clearFieldError(key);
    },
    [clearFieldError],
  );

  const updatePayment = useCallback(
    <K extends keyof PaymentData>(key: K, value: PaymentData[K]) => {
      setForm((prev) => ({
        ...prev,
        payment: {
          ...prev.payment,
          [key]: value,
        },
      }));
      clearFieldError(key);
    },
    [clearFieldError],
  );

  const markCompleted = useCallback((section: SubSectionId) => {
    setCompletedSections((prev) =>
      prev.includes(section) ? prev : [...prev, section],
    );
  }, []);

  const handleNext = useCallback(() => {
    let validationErrors: FieldErrors = {};

    if (activeSection === 'pendaftar') {
      validationErrors = validatePendaftar(form.pendaftar);
    } else {
      const pIdx = getParticipantIndex(activeSection);
      if (pIdx >= 0) {
        validationErrors = validateParticipant(form.participants[pIdx]);
      }
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const currentIdx = sectionOrder.indexOf(activeSection);
    const nextSection = sectionOrder[currentIdx + 1];

    // Before entering payment, ensure all active participants are valid and have unique emails
    if (nextSection === 'payment') {
      const seenEmails = new Set<string>();
      for (let i = 0; i < participantCount; i += 1) {
        const pErrors = validateParticipant(form.participants[i]);
        if (Object.keys(pErrors).length > 0) {
          const targetId = `participant-${i + 1}` as SubSectionId;
          setActiveSection(targetId);
          setErrors(pErrors);
          toast.error(`Lengkapi data Peserta ${i + 1} terlebih dahulu.`);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const normalizedEmail = form.participants[i].email.trim().toLowerCase();
        if (seenEmails.has(normalizedEmail)) {
          const targetId = `participant-${i + 1}` as SubSectionId;
          setActiveSection(targetId);
          setErrors({
            email: 'Email peserta dalam 1 bundle tidak boleh sama.',
          });
          toast.error(`Email Peserta ${i + 1} duplikat.`);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        seenEmails.add(normalizedEmail);
      }
    }

    setErrors({});
    markCompleted(activeSection);

    if (nextSection) {
      setActiveSection(nextSection);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeSection, form, markCompleted, participantCount, sectionOrder]);

  const handleBack = useCallback(() => {
    setErrors({});
    const currentIdx = sectionOrder.indexOf(activeSection);
    const prevSection = sectionOrder[currentIdx - 1];
    if (prevSection) {
      setActiveSection(prevSection);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeSection, sectionOrder]);

  const canNavigateTo = useCallback(
    (target: SubSectionId) => {
      if (target === activeSection) return true;
      if (completedSections.includes(target)) return true;
      if (activeStep === 2 && target.startsWith('participant-')) {
        return sectionOrder.includes(target);
      }
      return false;
    },
    [activeSection, activeStep, completedSections, sectionOrder],
  );

  const goToSection = useCallback(
    (target: SubSectionId) => {
      if (!canNavigateTo(target)) return;
      setErrors({});
      setActiveSection(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [canNavigateTo],
  );

  const saveDraftNow = useCallback(() => {
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(form));
      setDraftSaved(true);
      toast.success('Draft pendaftaran OMITS berhasil disimpan.');
    } catch {
      // Abaikan jika storage penuh
    }
  }, [form]);

  const handleSubmit = useCallback(async () => {
    const validationErrors = validatePayment(form.payment);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const subType = form.pendaftar.jenjang as OmitsSubType;
    if (!subType) {
      toast.error('Kategori jenjang belum dipilih.');
      return;
    }

    setErrors({});

    try {
      let createdParticipants: BackendParticipantData[] = [];

      if (form.pendaftar.skema === 'bundle') {
        const bulkRes = await bulkCreateMutation.mutateAsync({
          postal: Number(form.pendaftar.kodePos),
          instance_name: form.pendaftar.sekolah.trim(),
          instance_address: form.pendaftar.alamatSekolah.trim(),
          status: 'PAYMENT',
          type: 'OMITS',
          sub_type: subType,
          participants: form.participants.slice(0, 5).map((p) => ({
            name: p.namaLengkap.trim(),
            email: p.email.trim(),
            phone: p.noWhatsapp.trim(),
            is_omits_class: false,
            my_its_pass: '',
            participant_detail: {
              student_id: p.nisn.trim(),
              student_id_url: p.buktiNisn?.key || '',
              guardian_phone: p.noWali.trim(),
            },
          })),
        });
        createdParticipants = bulkRes.created_participants;
      } else {
        const p = form.participants[0];
        const singleRes = await createParticipantMutation.mutateAsync({
          name: p.namaLengkap.trim(),
          email: p.email.trim(),
          postal: Number(form.pendaftar.kodePos),
          is_omits_class: false,
          my_its_pass: '',
          phone: p.noWhatsapp.trim(),
          instance_name: form.pendaftar.sekolah.trim(),
          instance_address: form.pendaftar.alamatSekolah.trim(),
          participant_detail: {
            guardian_phone: p.noWali.trim(),
            student_id: p.nisn.trim(),
            student_id_url: p.buktiNisn?.key || '',
            status: 'PAYMENT',
            type: 'OMITS',
            sub_type: subType,
          },
        });
        createdParticipants = [singleRes];
      }

      const paymentRes = await createPaymentMutation.mutateAsync({
        payload: {
          payment_method: form.payment.metode,
          competition_type: 'OMITS',
          competition_sub_type: subType,
          details: createdParticipants.map((created) => ({
            participant_id: created.id,
            participant_name: created.name,
            participant_student_id: created.participant_detail.student_id,
          })),
        },
      });

      markCompleted('payment');
      setPaymentResult(paymentRes);

      try {
        window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // Abaikan
      }

      setIsSubmitted(true);
      toast.success('Pendaftaran OMITS 19th berhasil dibuat!');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      const apiErr = error as APIResponseError;
      const msg =
        apiErr?.response?.data?.message ||
        'Gagal mengirim pendaftaran. Pastikan Anda sudah login dan seluruh data valid.';
      toast.error(msg);
    }
  }, [
    bulkCreateMutation,
    createParticipantMutation,
    createPaymentMutation,
    form,
    markCompleted,
  ]);

  const resetForm = useCallback(() => {
    setForm(INITIAL_FORM_STATE);
    setActiveSection('pendaftar');
    setCompletedSections([]);
    setErrors({});
    setIsSubmitted(false);
    setPaymentResult(null);
    setDraftSaved(false);
  }, []);

  return {
    form,
    activeSection,
    activeStep,
    participantCount,
    completedSections,
    errors,
    draftSaved,
    isSubmitted,
    isSubmitting:
      createParticipantMutation.isPending ||
      bulkCreateMutation.isPending ||
      createPaymentMutation.isPending,
    paymentResult,
    pricing,
    updatePendaftar,
    updateParticipant,
    updatePayment,
    handleNext,
    handleBack,
    canNavigateTo,
    goToSection,
    saveDraftNow,
    handleSubmit,
    resetForm,
  };
}
