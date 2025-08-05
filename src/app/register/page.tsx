import RegisterForm from '@/components/auth/register-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Registro de Paciente - ArtDent',
  description: 'Cree una cuenta para agendar citas en ArtDent.',
};

export default function RegisterPage() {
  return (
    <div className="flex-grow flex items-center justify-center py-12">
      <RegisterForm />
    </div>
  );
}
