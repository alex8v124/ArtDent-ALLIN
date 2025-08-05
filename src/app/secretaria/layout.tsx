
import type { Metadata } from 'next';
import SecretariaLayoutClient from './secretaria-layout-client';

export const metadata: Metadata = {
  title: {
    template: '%s | Panel de Secretaria - ArtDent',
    default: 'Panel de Secretaria - ArtDent',
  },
  description: 'Panel de control para el personal de ArtDent.',
};

export default function SecretariaLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SecretariaLayoutClient>{children}</SecretariaLayoutClient>;
}
