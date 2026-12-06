'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DRAFT_STORAGE_KEY,
  INITIAL_FORM_STATE,
  PRICING_CONFIG,
} from '../lib/constants';
import { calculateRegistrationPrice } from '../lib/pricing';
import type {
  CampusData,
  FieldErrors,
  ParticipantData,
  PaymentData,
  RegistrationFormState,
  SubSectionId,
  WizardStep,
} from '../types';

const SECTION_ORDER: SubSectionId[] = [
  'campus',
  'participant-1',
  'participant-2',
  'payment',
];

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validateCampus(data: CampusData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.namaLengkap.trim())
    errors.namaLengkap = 'Nama lengkap wajib diisi.';
  if (!validateEmail(data.email)) errors.email = 'Format email tidak valid.';
  if (data.noWhatsapp.replace(/\D/g, '').length < 9) {
    errors.noWhatsapp = 'Nomor WhatsApp minimal 9 digit.';
  }
  if (!data.kampus.trim()) errors.kampus = 'Nama kampus wajib diisi.';
  if (!data.provinsi) errors.provinsi = 'Pilih provinsi terlebih dahulu.';
  if (!data.kota) errors.kota = 'Pilih kota/kabupaten terlebih dahulu.';
  if (!/^\d{5}$/.test(data.kodePos.trim())) {
    errors.kodePos = 'Kode pos harus 5 digit angka.';
  }
  if (!data.jenjang) errors.jenjang = 'Pilih jenjang pendidikan.';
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
  if (!data.namaLengkap.trim())
    errors.namaLengkap = 'Nama lengkap wajib diisi.';
  if (!data.nim.trim()) errors.nim = 'NIM wajib diisi.';
  if (!data.jenjang) errors.jenjang = 'Pilih jenjang pendidikan.';
  if (!data.semester) errors.semester = 'Pilih semester saat ini.';
  if (!data.tanggalLahir.trim()) {
    errors.tanggalLahir = 'Tanggal lahir wajib diisi.';
  }
  if (!data.jenisKelamin) errors.jenisKelamin = 'Pilih jenis kelamin.';
  if (!validateEmail(data.email)) errors.email = 'Format email tidak valid.';
  if (data.noWhatsapp.replace(/\D/g, '').length < 9) {
    errors.noWhatsapp = 'Nomor WhatsApp minimal 9 digit.';
  }
  if (!data.buktiIdentitas) {
    errors.buktiIdentitas = 'Unggah bukti nomor identitas peserta.';
  }
  return errors;
}

function validatePayment(data: PaymentData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.metode) errors.metode = 'Pilih metode pembayaran.';
  if (!data.buktiPembayaran) {
    errors.buktiPembayaran = 'Unggah bukti pembayaran terlebih dahulu.';
  }
  if (!data.setujuPernyataan) {
    errors.setujuPernyataan =
      'Centang pernyataan persetujuan sebelum mengirim.';
  }
  return errors;
}

export function useRegistrationForm() {
  const [form, setForm] = useState<RegistrationFormState>(INITIAL_FORM_STATE);
  const [activeSection, setActiveSection] = useState<SubSectionId>('campus');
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

  // Hydrate draft from localStorage once on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<RegistrationFormState>;
        if (parsed.campus && parsed.participants && parsed.payment) {
          setForm({
            campus: { ...INITIAL_FORM_STATE.campus, ...parsed.campus },
            participants: [
              {
                ...INITIAL_FORM_STATE.participants[0],
                ...parsed.participants[0],
              },
              {
                ...INITIAL_FORM_STATE.participants[1],
                ...parsed.participants[1],
              },
            ],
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
    if (activeSection === 'campus') return 1;
    if (activeSection === 'payment') return 3;
    return 2;
  }, [activeSection]);

  const pricing = useMemo(
    () => calculateRegistrationPrice(form.payment.promoApplied),
    [form.payment.promoApplied],
  );

  const clearFieldError = useCallback((field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const updateCampus = useCallback(
    <K extends keyof CampusData>(key: K, value: CampusData[K]) => {
      setForm((prev) => ({
        ...prev,
        campus: {
          ...prev.campus,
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
      index: 0 | 1,
      key: K,
      value: ParticipantData[K],
    ) => {
      setForm((prev) => {
        const nextParticipants: [ParticipantData, ParticipantData] = [
          { ...prev.participants[0] },
          { ...prev.participants[1] },
        ];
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

    if (activeSection === 'campus') {
      validationErrors = validateCampus(form.campus);
    } else if (activeSection === 'participant-1') {
      validationErrors = validateParticipant(form.participants[0]);
    } else if (activeSection === 'participant-2') {
      validationErrors = validateParticipant(form.participants[1]);
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    markCompleted(activeSection);

    const currentIdx = SECTION_ORDER.indexOf(activeSection);
    const nextSection = SECTION_ORDER[currentIdx + 1];
    if (nextSection) {
      setActiveSection(nextSection);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeSection, form, markCompleted]);

  const handleBack = useCallback(() => {
    setErrors({});
    const currentIdx = SECTION_ORDER.indexOf(activeSection);
    const prevSection = SECTION_ORDER[currentIdx - 1];
    if (prevSection) {
      setActiveSection(prevSection);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeSection]);

  const canNavigateTo = useCallback(
    (target: SubSectionId) => {
      if (target === activeSection) return true;
      return completedSections.includes(target);
    },
    [activeSection, completedSections],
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

    const payload = {
      ...form,
      pricing,
      submittedAt: new Date().toISOString(),
    };

    // biome-ignore lint/suspicious/noConsoleLog: mock submit payload
    console.log('MISSION 19th Registration Payload:', payload);

    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Abaikan
    }

    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [form, markCompleted, pricing]);

  const resetForm = useCallback(() => {
    setForm(INITIAL_FORM_STATE);
    setActiveSection('campus');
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
    completedSections,
    errors,
    draftSaved,
    isSubmitted,
    promoStatus,
    pricing,
    updateCampus,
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
