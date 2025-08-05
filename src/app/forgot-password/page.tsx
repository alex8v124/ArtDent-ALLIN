import ForgotPasswordForm from '@/components/auth/forgot-password-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Recuperar Contraseña - ArtDent',
  description: 'Página de recuperación de contraseña para el personal y pacientes de ArtDent.',
};

export default function ForgotPasswordPage() {
  return (
    <div className="flex-grow flex items-center justify-center">
      <ForgotPasswordForm />
    </div>
  );
}
