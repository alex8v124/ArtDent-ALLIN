import LoginForm from '@/components/auth/login-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Iniciar Sesión - ArtDent',
  description: 'Página de inicio de sesión para el personal y pacientes de ArtDent.',
};

export default function LoginPage() {
    return (
    <div className="flex-grow flex items-center justify-center">
      <LoginForm />
    </div>
  );
}
