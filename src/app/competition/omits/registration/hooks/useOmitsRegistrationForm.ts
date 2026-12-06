'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
  DRAFT_STORAGE_KEY,
  INITIAL_FORM_STATE,
  PRICING_CONFIG,
  createEmptyParticipant,
} from '../lib/constants';
import { calculateOmitsRegistrationPrice } from '../lib/pricing';
import type {
  FieldErrors,
  OmitsRegistrationFormState,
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
  if (!data.namaLengkap.trim()) {
    errors.namaLengkap = 'Nama lengkap wajib diisi.';
  }
  if (!validateEmail(data.email)) {
    errors.email = 'Format email tidak valid.';
  }
  if (data.noWhatsapp.replace(/\D/g, '').length < 9) {
    errors.noWhatsapp = 'Nomor WhatsApp minimal 9 digit.';
  }
  if (!data.sekolah.trim()) {
    errors.sekolah = 'Nama sekolah wajib diisi.';
  }
  if (!data.provinsi) {
    errors.provinsi = 'Pilih provinsi terlebih dahulu.';
  }
  if (!data.kota) {
    errors.kota = 'Pilih kota/kabupaten terlebih dahulu.';
  }
  if (!/^\d{5}$/.test(data.kodePos.trim())) {
    errors.kodePos = 'Kode pos harus 5 digit angka.';
  }
  if (!data.jenjang) {
    errors.jenjang = 'Pilih jenjang pendidikan.';
  }
  if (!data.buktiIdentitas) {
    errors.buktiIdentitas = 'Unggah bukti nomor identitas.';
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
  if (!data.jenjang) {
    errors.jenjang = 'Pilih jenjang pendidikan.';
  }
  if (!data.kelas) {
    errors.kelas = 'Pilih kelas saat ini.';
  }
  if (!data.tanggalLahir.trim()) {
    errors.tanggalLahir = 'Tanggal lahir wajib diisi.';
  }
  if (!data.jenisKelamin) {
    errors.jenisKelamin = 'Pilih jenis kelamin.';
  }
  if (!validateEmail(data.email)) {
    errors.email = 'Format email tidak valid.';
  }
  if (data.noWhatsapp.replace(/\D/g, '').length < 9) {
    errors.noWhatsapp = 'Nomor WhatsApp minimal 9 digit.';
  }
  if (!data.buktiNisn) {
    errors.buktiNisn = 'Unggah bukti NISN peserta.';
  }
  return errors;
}

function validatePayment(data: PaymentData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.metode) {
    errors.metode = 'Pilih metode pembayaran.';
  }
  if (!data.buktiPembayaran) {
    errors.buktiPembayaran = 'Unggah bukti pembayaran terlebih dahulu.';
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
  const [promoStatus, setPromoStatus] = useState<
    'idle' | 'loading' | 'valid' | 'invalid'
  >('idle');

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
          if (parsed.payment.promoApplied) {
            setPromoStatus('valid');
          }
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
        form.payment.promoApplied,
      ),
    [form.pendaftar.skema, form.payment.promoApplied],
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
          ...(key === 'provinsi' ? { kota: '' } : {}),
        },
      }));
      clearFieldError(key);
      if (key === 'provinsi') clearFieldError('kota');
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
          ...(key === 'jenjang' ? { kelas: '' } : {}),
        };
        return {
          ...prev,
          participants: nextParticipants,
        };
      });
      clearFieldError(key);
      if (key === 'jenjang') clearFieldError('kelas');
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
      if (key === 'kodePromo') {
        setPromoStatus('idle');
      }
    },
    [clearFieldError],
  );

  const applyPromoCode = useCallback(() => {
    const code = form.payment.kodePromo.trim().toUpperCase();
    if (!code) {
      setPromoStatus('invalid');
      setForm((prev) => ({
        ...prev,
        payment: { ...prev.payment, promoApplied: false },
      }));
      return;
    }

    setPromoStatus('loading');
    window.setTimeout(() => {
      const isValid = (
        PRICING_CONFIG.validPromoCodes as readonly string[]
      ).includes(code);
      setPromoStatus(isValid ? 'valid' : 'invalid');
      setForm((prev) => ({
        ...prev,
        payment: { ...prev.payment, promoApplied: isValid },
      }));
    }, 250);
  }, [form.payment.kodePromo]);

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

    // Before entering payment, ensure all active participants are valid
    if (nextSection === 'payment') {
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

  const handleSubmit = useCallback(() => {
    const validationErrors = validatePayment(form.payment);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    markCompleted('payment');

    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Abaikan
    }

    setIsSubmitted(true);
    toast.success('Pendaftaran OMITS 19th berhasil dikirim!');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [form.payment, markCompleted]);

  const resetForm = useCallback(() => {
    setForm(INITIAL_FORM_STATE);
    setActiveSection('pendaftar');
    setCompletedSections([]);
    setErrors({});
    setPromoStatus('idle');
    setIsSubmitted(false);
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
  };
}
