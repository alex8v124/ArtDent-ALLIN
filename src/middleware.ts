import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const sessionToken = request.cookies.get('session-token');
  const userRole = request.cookies.get('user-role')?.value;
  const { pathname } = request.nextUrl;

  // Si no hay token y se intenta acceder a una ruta protegida, redirigir a login
  if (!sessionToken && (pathname.startsWith('/secretaria') || pathname.startsWith('/admin') || pathname.startsWith('/paciente'))) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  // Si hay token, verificar roles
  if (sessionToken) {
    if (pathname.startsWith('/secretaria') && userRole !== 'secretaria') {
        const url = request.nextUrl.clone();
        url.pathname = '/login';
        return NextResponse.redirect(url);
    }
    if (pathname.startsWith('/admin') && userRole !== 'admin') {
         const url = request.nextUrl.clone();
        url.pathname = '/login';
        return NextResponse.redirect(url);
    }
    if (pathname.startsWith('/paciente') && userRole !== 'paciente') {
         const url = request.nextUrl.clone();
        url.pathname = '/login';
        return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/secretaria/:path*', '/admin/:path*', '/paciente/:path*'],
};
