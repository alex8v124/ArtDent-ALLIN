
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  CalendarClock,
  CalendarDays,
  History,
  LineChart,
  Users,
  Globe,
  LogOut,
} from 'lucide-react';
import artDentLogo from '@/components/img/img_logo.png';
import { cn } from '@/lib/utils';
import { logout } from '@/lib/auth-actions';
import { Button } from '../ui/button';

const navItems = [
  { href: '/secretaria/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/secretaria/requests', label: 'Solicitudes', icon: FileText },
  { href: '/secretaria/today-appointments', label: 'Citas de Hoy', icon: CalendarClock },
  { href: '/secretaria/calendar', label: 'Calendario', icon: CalendarDays },
  { href: '/secretaria/history', label: 'Historial de Citas', icon: History },
  { href: '/secretaria/reports', label: 'Reportes', icon: LineChart },
  { href: '/secretaria/users', label: 'Usuarios Nuevos', icon: Users },
];

const SecretariaSidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-primary text-primary-foreground flex flex-col hidden md:flex">
      <div className="p-4 flex items-center gap-3 border-b border-white/20 h-[65px]">
        <Image src={artDentLogo} alt="ArtDent Logo" width={36} height={36} className="bg-white rounded-full p-1" />
        <div className="flex flex-col">
            <span className="text-xl font-bold text-white">ArtDent</span>
            <span className="text-xs text-white/80 -mt-1">Panel de Secretaria</span>
        </div>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1.5">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200',
              'hover:bg-white/20',
              pathname === item.href
                ? 'bg-white text-primary font-semibold shadow-md'
                : 'text-white/90'
            )}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="px-3 py-4 border-t border-white/20 space-y-2">
         <Button asChild variant="ghost" className="w-full justify-start gap-3 text-white/90 hover:bg-white/20 hover:text-white">
            <Link href="/">
                <Globe className="h-5 w-5" />
                Ver Sitio Web
            </Link>
         </Button>
        <form action={logout}>
          <Button
            type="submit"
            variant="ghost"
            className="w-full justify-start gap-3 text-red-300 hover:bg-red-500/50 hover:text-white"
          >
            <LogOut className="h-5 w-5" />
            Cerrar Sesión
          </Button>
        </form>
      </div>
    </aside>
  );
};

export default SecretariaSidebar;
