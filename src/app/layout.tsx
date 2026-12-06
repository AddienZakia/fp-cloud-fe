import {
  CinzelDecorativeFont,
  CinzelFont,
  InterFont,
  LoraFont,
  MontserratFont,
  OZWizard,
} from '@/lib/font';
import type { Metadata } from 'next';
import './globals.css';
import Providers from './providers';

export const metadata: Metadata = {
  title: 'OMITS 19th',
  description:
    'Olimpiade Matematika ITS atau OMITS merupakan olimpiade bergengsi tingkat nasional yang diselenggarakan untuk siswa jenjang SD, SMP, dan SMA sederajat serta untuk mahasiswa.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${LoraFont.variable} ${CinzelFont.variable} ${CinzelDecorativeFont.variable} ${OZWizard.variable} ${MontserratFont.variable} ${InterFont.variable} font-Lora antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
