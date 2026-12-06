import type { Metadata } from 'next';
import { RegistrationWizard } from './components/RegistrationWizard';

export const metadata: Metadata = {
  title: 'Pendaftaran MISSION 19th',
  description: 'Formulir pendaftaran tim 2 peserta kompetisi MISSION 19th.',
};

export default function MissionRegistrationPage() {
  return <RegistrationWizard />;
}
