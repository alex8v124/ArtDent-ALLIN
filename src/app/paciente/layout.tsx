
import type { Metadata } from 'next';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from '@/components/ui/button';
import { ChevronDown, Globe, LogOut, List, User } from 'lucide-react';
import ToothIcon from '@/components/img/tooth-icon';
import Link from 'next/link';
import { logout } from '@/lib/auth-actions';

export const metadata: Metadata = {
  title: {
    template: '%s | Panel de Paciente - ArtDent',
    default: 'Panel de Paciente - ArtDent',
  },
  description: 'Panel de paciente de ArtDent.',
};

export default function PacienteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen w-full bg-muted/40">
      <header className="bg-primary text-primary-foreground shadow-md sticky top-0 z-40">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/paciente/dashboard" className="flex items-center gap-2">
            <ToothIcon className="h-8 w-8 text-white" />
            <span className="text-2xl font-bold">ArtDent</span>
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild className="hidden sm:flex hover:bg-white/20">
                <Link href="/">
                    <Globe className="mr-2 h-4 w-4" />
                    Sitio Web
                </Link>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 hover:bg-white/20">
                  <span>PACIENTE</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <Link href="/paciente/citas">
                        <List className="mr-2 h-4 w-4" />
                        Mis Citas
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  Mi Perfil
                </DropdownMenuItem>
                 <DropdownMenuItem asChild className="sm:hidden">
                    <Link href="/">
                        <Globe className="mr-2 h-4 w-4" />
                        Sitio Web
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <form action={logout} className="w-full">
                    <DropdownMenuItem asChild>
                        <button type="submit" className="w-full text-left">
                            <LogOut className="mr-2 h-4 w-4" />
                            Cerrar Sesión
                        </button>
                    </DropdownMenuItem>
                </form>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
      <main className="p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
