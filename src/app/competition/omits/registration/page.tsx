import type { Metadata } from 'next';
import { OmitsRegistrationWizard } from './components/OmitsRegistrationWizard';

export const metadata: Metadata = {
  title: 'Pendaftaran OMITS 19th',
  description:
    'Formulir pendaftaran individu atau bundle lima orang kompetisi OMITS 19th.',
};

export default function OmitsRegistrationPage() {
  return <OmitsRegistrationWizard />;
}
