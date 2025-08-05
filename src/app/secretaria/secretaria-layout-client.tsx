
"use client";

import SecretariaSidebar from '@/components/secretaria/secretaria-sidebar';
import { UserCircle, PanelLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function SecretariaLayoutClient({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen w-full bg-muted/40 dark:bg-background">
      <SecretariaSidebar />
      <div className="flex-1 flex flex-col">
          <header className="bg-background dark:bg-muted/40 shadow-sm border-b flex items-center justify-between md:justify-end h-[65px] px-6 shrink-0">
              <Sheet>
                  <SheetTrigger asChild>
                      <Button size="icon" variant="outline" className="md:hidden">
                          <PanelLeft className="h-5 w-5" />
                          <span className="sr-only">Toggle Menu</span>
                      </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="p-0 w-64 bg-primary text-primary-foreground">
                      <SecretariaSidebar />
                  </SheetContent>
              </Sheet>

              <div className="flex items-center gap-4">
                  <ThemeToggle />
                  <Button variant="ghost" size="icon" className="rounded-full">
                      <UserCircle className="h-7 w-7 text-muted-foreground" />
                  </Button>
              </div>
          </header>
          <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto">
              {children}
          </main>
      </div>
    </div>
  );
}
