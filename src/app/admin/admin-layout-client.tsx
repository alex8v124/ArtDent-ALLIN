"use client";

import AdminSidebar from '@/components/admin/admin-sidebar';
import { User, ChevronDown, PanelLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import ToothIcon from '@/components/img/tooth-icon';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { logout } from '@/lib/auth-actions';

export default function AdminLayoutClient({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AdminSidebar />
      <div className="flex-1 flex flex-col">
          <header className="bg-card shadow-sm border-b flex items-center justify-between h-[65px] px-6 shrink-0">
              <div className="flex items-center gap-4">
                  <Sheet>
                      <SheetTrigger asChild>
                          <Button size="icon" variant="outline" className="md:hidden">
                              <PanelLeft className="h-5 w-5" />
                              <span className="sr-only">Toggle Menu</span>
                          </Button>
                      </SheetTrigger>
                      <SheetContent side="left" className="p-0 w-64 bg-card">
                          <AdminSidebar isMobile={true} />
                      </SheetContent>
                  </Sheet>
                  <div className="hidden md:flex items-center gap-2">
                    <ToothIcon className="h-7 w-7 text-primary" />
                    <h1 className="text-xl font-bold text-foreground">ArtDent Admin</h1>
                  </div>
              </div>

              <div className="flex items-center gap-4">
                  <ThemeToggle />
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                       <Button variant="ghost" className="flex items-center gap-2">
                          <User className="h-5 w-5 text-muted-foreground" />
                          <span>Juan Alexander Miranda Quispe</span>
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Perfil</DropdownMenuItem>
                      <DropdownMenuItem>Configuración</DropdownMenuItem>
                      <DropdownMenuSeparator />
                       <form action={logout} className="w-full">
                          <DropdownMenuItem asChild>
                           <button type="submit" className="w-full text-left">
                              Cerrar Sesión
                            </button>
                          </DropdownMenuItem>
                      </form>
                    </DropdownMenuContent>
                  </DropdownMenu>
              </div>
          </header>
          <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto bg-muted/50">
              {children}
          </main>
      </div>
    </div>
  );
}
