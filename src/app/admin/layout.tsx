import type { Metadata } from 'next';
import AdminLayoutClient from './admin-layout-client';

export const metadata: Metadata = {
  title: {
    template: '%s | Panel de Administrador - ArtDent',
    default: 'Panel de Administrador - ArtDent',
  },
  description: 'Panel de administración de ArtDent.',
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AdminLayoutClient>{children}</AdminLayoutClient>;
}
