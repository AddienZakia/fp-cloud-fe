'use client';

import { BrandLogo } from '@/components/pengumuman/BrandLogo';
import { useLogin } from '@/hooks/auth/use-login';
import { useRegister } from '@/hooks/auth/use-register';
import { cn } from '@/lib/utils';
import type { APIResponseError } from '@/types/api';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

type AuthMode = 'login' | 'register';

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loginMutation = useLogin();
  const registerMutation = useRegister();
  const isSubmitting = loginMutation.isPending || registerMutation.isPending;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (mode === 'register' && !name.trim()) {
      setErrorMsg('Nama lengkap wajib diisi.');
      return;
    }
    if (!email.trim() || !password) {
      setErrorMsg('Email dan kata sandi wajib diisi.');
      return;
    }

    try {
      if (mode === 'login') {
        const res = await loginMutation.mutateAsync({
          email: email.trim(),
          password,
        });
        toast.success(`Selamat datang, ${res.user.name}!`);
        router.push(
          res.user.role === 'admin'
            ? '/registrasi-penyisihan'
            : '/competition/omits/registration',
        );
      } else {
        await registerMutation.mutateAsync({
          name: name.trim(),
          email: email.trim(),
          password,
        });
        toast.success('Akun berhasil dibuat!');
        router.push('/competition/omits/registration');
      }
    } catch (err) {
      const apiErr = err as APIResponseError;
      const msg =
        apiErr?.response?.data?.message ||
        'Autentikasi gagal. Periksa kembali email dan kata sandi Anda.';
      setErrorMsg(msg);
    }
  };

  return (
    <div className="font-inter flex min-h-screen flex-col justify-between bg-[#F5F5F3] text-[#141414]">
      <header className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
        <BrandLogo size="sm" />

        <Link
          href="/pengumuman"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#737373] transition-colors hover:text-[#141414]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Pengumuman</span>
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center px-5 py-10">
        <section className="rounded-3xl border border-[#E6E5E1] bg-white p-7 shadow-[0_14px_40px_rgba(20,20,20,0.05)] sm:p-8">
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] text-[#737373] uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#F25C14]"
              aria-hidden="true"
            />
            <span>AKUN OMITS 19TH</span>
          </p>

          <h1 className="font-montserrat mt-2.5 text-[26px] font-black tracking-[-0.03em] text-[#141414]">
            {mode === 'login' ? 'Masuk ke Akun' : 'Daftar Akun Baru'}
          </h1>
          <p className="mt-1 text-[13px] text-[#737373]">
            {mode === 'login'
              ? 'Masuk untuk mendaftarkan peserta OMITS & MISSION.'
              : 'Buat akun pendaftar untuk memulai pendaftaran kompetisi.'}
          </p>

          <div className="mt-5 grid grid-cols-2 rounded-2xl bg-[#F5F5F3] p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg(null);
              }}
              className={cn(
                'cursor-pointer rounded-xl py-2 text-[13px] font-semibold transition-colors',
                mode === 'login'
                  ? 'bg-white text-[#141414] shadow-xs'
                  : 'text-[#737373] hover:text-[#141414]',
              )}
            >
              Masuk
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setErrorMsg(null);
              }}
              className={cn(
                'cursor-pointer rounded-xl py-2 text-[13px] font-semibold transition-colors',
                mode === 'register'
                  ? 'bg-white text-[#141414] shadow-xs'
                  : 'text-[#737373] hover:text-[#141414]',
              )}
            >
              Daftar
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            {mode === 'register' ? (
              <div>
                <label
                  htmlFor="auth-name"
                  className="mb-1.5 block text-[12px] font-semibold text-[#141414]"
                >
                  Nama Lengkap
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nadia Putri Ramadhani"
                  className="w-full rounded-xl border border-[#E6E5E1] bg-[#F7F7F5] px-4 py-3 text-[14px] text-[#141414] placeholder:text-[#A3A39E] focus:border-[#F25C14] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F25C14]/15"
                />
              </div>
            ) : null}

            <div>
              <label
                htmlFor="auth-email"
                className="mb-1.5 block text-[12px] font-semibold text-[#141414]"
              >
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nadia@omits.id"
                className="w-full rounded-xl border border-[#E6E5E1] bg-[#F7F7F5] px-4 py-3 text-[14px] text-[#141414] placeholder:text-[#A3A39E] focus:border-[#F25C14] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F25C14]/15"
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="mb-1.5 block text-[12px] font-semibold text-[#141414]"
              >
                Kata Sandi
              </label>
              <input
                id="auth-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full rounded-xl border border-[#E6E5E1] bg-[#F7F7F5] px-4 py-3 text-[14px] text-[#141414] placeholder:text-[#A3A39E] focus:border-[#F25C14] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F25C14]/15"
              />
            </div>

            {errorMsg ? (
              <div
                role="alert"
                className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-[12px] font-medium text-[#DC2626]"
              >
                {errorMsg}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full cursor-pointer items-center justify-between rounded-full bg-[#F25C14] py-2 pr-2 pl-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#DC4E0B] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span>
                {isSubmitting
                  ? 'Memproses...'
                  : mode === 'login'
                    ? 'Masuk'
                    : 'Buat Akun'}
              </span>
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20"
                aria-hidden="true"
              >
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </form>
        </section>
      </main>

      <div className="h-6 sm:h-10" aria-hidden="true" />
    </div>
  );
}
