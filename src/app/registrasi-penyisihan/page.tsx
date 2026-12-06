import type { Metadata } from 'next';
import { RegistrasiDashboard } from './components/RegistrasiDashboard';

export const metadata: Metadata = {
  title: 'Registrasi Penyisihan | OMITS 19th',
  description:
    'Dashboard verifikasi dan penandaan kehadiran peserta babak final OMITS 19th.',
};

export default function RegistrasiPenyisihanPage() {
  return <RegistrasiDashboard />;
}
