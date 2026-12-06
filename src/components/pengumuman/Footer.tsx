import Link from 'next/link';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  variant?: 'main' | 'result';
}

const MENU_LINKS = [
  { label: 'Beranda', href: '/' },
  { label: 'Pengumuman', href: '/pengumuman' },
  { label: 'Panduan', href: '/pengumuman#panduan' },
  { label: 'FAQ', href: '/pengumuman#faq' },
];

const KOMPETISI_LINKS = [
  { label: 'OMITS', href: '/competition/omits/registration' },
  { label: 'MISSION', href: '/competition/mission/registration' },
  { label: 'Jadwal', href: '/pengumuman#jadwal' },
  { label: 'Region', href: '/pengumuman#jadwal' },
];

const BANTUAN_LINKS = [
  { label: 'WhatsApp', href: 'https://wa.me/6281234567890' },
  { label: 'Email', href: 'mailto:halo@omits.id' },
  { label: 'Instagram', href: '#instagram' },
  { label: 'Kebijakan privasi', href: '#privasi' },
];

const SOCIALS = [
  { label: 'IG', name: 'Instagram', href: '#instagram' },
  { label: 'YT', name: 'YouTube', href: '#youtube' },
  { label: 'in', name: 'LinkedIn', href: '#linkedin' },
  { label: 'X', name: 'X', href: '#x' },
];

export function Footer({ variant = 'main' }: FooterProps) {
  return (
    <footer className="print:hidden">
      {/* Desktop Footer */}
      <div className="hidden border-t border-[#E6E5E1] bg-white md:block">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-12 gap-8 py-14">
            <div className="col-span-5 pr-8">
              <BrandLogo />
              <p className="mt-4 max-w-[300px] text-[13px] leading-relaxed text-[#737373]">
                Platform resmi Olimpiade Matematika dan Ilmu Pengetahuan Sosial
                ke-19. Dipercaya 48 region di seluruh Indonesia.
              </p>
              <div className="mt-6 flex items-center gap-2.5">
                {SOCIALS.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6E5E1] text-[11px] font-bold text-[#141414] transition-colors hover:border-[#F25C14] hover:text-[#F25C14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F25C14]"
                  >
                    {social.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="col-span-7 grid grid-cols-3 gap-8">
              <div>
                <h3 className="text-[11px] font-bold tracking-[0.12em] text-[#141414] uppercase">
                  MENU
                </h3>
                <ul className="mt-4 space-y-3 text-[13px] text-[#737373]">
                  {MENU_LINKS.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-[#141414]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-bold tracking-[0.12em] text-[#141414] uppercase">
                  KOMPETISI
                </h3>
                <ul className="mt-4 space-y-3 text-[13px] text-[#737373]">
                  {KOMPETISI_LINKS.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-[#141414]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-bold tracking-[0.12em] text-[#141414] uppercase">
                  BANTUAN
                </h3>
                <ul className="mt-4 space-y-3 text-[13px] text-[#737373]">
                  {BANTUAN_LINKS.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-[#141414]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#EFEFEA] py-6 text-[12px] text-[#8A8A86]">
            <p>© 2026 OMITS 19th. Seluruh hak cipta dilindungi.</p>
            <p>Dibuat untuk para finalis Indonesia.</p>
          </div>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className="bg-[#141414] px-5 py-8 text-white md:hidden">
        <BrandLogo variant="dark" size="sm" />

        {variant === 'main' ? (
          <>
            <p className="mt-3.5 text-[12px] leading-relaxed text-[#9CA3AF]">
              Platform resmi Olimpiade Matematika dan Ilmu Pengetahuan Sosial
              ke-19. Dipercaya 48 region di seluruh Indonesia.
            </p>
            <nav
              aria-label="Navigasi footer seluler"
              className="mt-5 flex items-center gap-6 text-[12px] font-medium text-[#D4D4D4]"
            >
              <Link href="/" className="hover:text-white">
                Beranda
              </Link>
              <Link href="/pengumuman" className="hover:text-white">
                Pengumuman
              </Link>
              <Link href="/pengumuman#faq" className="hover:text-white">
                FAQ
              </Link>
            </nav>
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-[11px] text-[#737373]">
              <p>© 2026 OMITS 19th</p>
              <p>Dibuat untuk para finalis Indonesia.</p>
            </div>
          </>
        ) : (
          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-[11px] text-[#737373]">
            <p>© 2026 OMITS 19th</p>
            <p>Semi final · 2026</p>
          </div>
        )}
      </div>
    </footer>
  );
}
