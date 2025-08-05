
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Bell,
  Users2,
  Stethoscope,
  Link2,
  MessageSquare,
  Globe,
  LogOut,
  User,
  Shield,
  Circle,
  AlertTriangle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { logout } from '@/lib/auth-actions';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import ToothIcon from '@/components/img/tooth-icon';
import { adminNotifications } from '@/data/notifications';
import { users } from '@/data/users';
import { patients } from '@/data/patients';
import { services } from '@/data/services';
import { specializations } from '@/data/specializations';
import { adminFaqs } from '@/data/admin-faqs';


interface AdminSidebarProps {
  isMobile?: boolean;
}

const AdminSidebar = ({ isMobile = false }: AdminSidebarProps) => {
  const pathname = usePathname();

  const navItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/notifications', label: 'Notificaciones', icon: Bell, badge: { count: adminNotifications.length, color: 'bg-red-500' }, alerts: true },
    { href: '/admin/users', label: 'Usuarios', icon: Users2, badge: { count: users.length, color: 'bg-cyan-500' } },
    { href: '/admin/patients', label: 'Pacientes', icon: User, badge: { count: patients.length, color: 'bg-green-500' } },
    { href: '/admin/services', label: 'Servicios', icon: Stethoscope, badge: { count: services.length, color: 'bg-blue-500' } },
    { href: '/admin/specializations', label: 'Especializaciones', icon: Link2, badge: { count: specializations.length, icon: Link2 } },
    { href: '/admin/faq', label: 'FAQ', icon: MessageSquare, badge: { count: adminFaqs.length, color: 'bg-yellow-500' } },
  ];

  return (
    <aside className={cn(
      "w-64 bg-card text-card-foreground flex-col border-r",
      isMobile ? "flex w-full" : "hidden md:flex"
    )}>
      <div className="p-4 flex flex-col items-center gap-3 border-b h-auto text-center py-6">
        <div className="relative">
          <ToothIcon className="h-20 w-20 text-primary p-3 bg-accent rounded-full" />
          <Shield className="absolute bottom-1 right-1 h-7 w-7 bg-primary text-primary-foreground rounded-full p-1" />
        </div>
        <span className="text-lg font-bold text-foreground">Panel Admin</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1.5">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200',
              'hover:bg-accent hover:text-accent-foreground',
              pathname === item.href
                ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <item.icon className="h-5 w-5" />
            <span className="flex-1">{item.label}</span>
            {item.alerts && (
              <div className="flex items-center gap-1.5">
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
                <Circle className="h-2 w-2 text-red-500 fill-current" />
              </div>
            )}
            {item.badge && item.badge.count && item.badge.count > 0 ? (
               <Badge style={{ backgroundColor: item.badge.color }} className="text-white text-xs px-2">
                {item.badge.count}
              </Badge>
            ) : item.badge && item.badge.icon && (
               <item.badge.icon className="h-4 w-4 text-muted-foreground" />
            )}
          </Link>
        ))}
      </nav>
      <div className="px-3 py-4 border-t space-y-2">
         <Button asChild variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground">
            <Link href="/">
                <Globe className="h-5 w-5" />
                Ver Sitio Web
            </Link>
         </Button>
        <form action={logout}>
          <Button
            type="submit"
            variant="ghost"
            className="w-full justify-start gap-3 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50"
          >
            <LogOut className="h-5 w-5" />
            Cerrar Sesión
          </Button>
        </form>
      </div>
    </aside>
  );
};

export default AdminSidebar;
