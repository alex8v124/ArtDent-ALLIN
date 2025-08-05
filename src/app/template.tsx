'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import AppHeader from '@/components/layout/app-header';
import AppFooter from '@/components/layout/app-footer';
import ChatbotWidget from '@/components/chatbot-widget';

export default function Template({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const isAuthRoute = ['/login', '/forgot-password', '/register'].includes(pathname);
    const isDashboardRoute = pathname.startsWith('/secretaria') || pathname.startsWith('/admin') || pathname.startsWith('/paciente');


    if (isAuthRoute) {
        return (
             <div className="flex flex-col min-h-screen bg-muted/40">
                <main className="flex-grow flex flex-col items-center justify-center p-4">
                    {children}
                </main>
            </div>
        )
    }

    if (isDashboardRoute) {
        return <>{children}</>;
    }

    return (
        <div className="flex flex-col min-h-screen">
            <AppHeader />
            <main className="flex-grow flex flex-col">
                {children}
            </main>
            <AppFooter />
            <ChatbotWidget />
        </div>
    );
}
