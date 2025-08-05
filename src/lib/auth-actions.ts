'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

interface LoginCredentials {
  documentNumber: string;
  password?: string;
}

export async function login(credentials: LoginCredentials) {
  // In a real app, you'd verify credentials against a database.
  // This is a simulation with hardcoded values for different roles.

  const users = {
    admin: {
      password: 'password-admin',
      redirectPath: '/admin/dashboard',
      role: 'admin',
    },
    secretaria: {
      password: 'password-secretaria',
      redirectPath: '/secretaria/dashboard',
      role: 'secretaria',
    },
    paciente: {
      password: 'password-paciente',
      redirectPath: '/paciente/dashboard',
      role: 'paciente',
    }
  };

  const userKey = credentials.documentNumber as keyof typeof users;
  const user = users[userKey];

  if (user && credentials.password === user.password) {
    cookies().set('session-token', `dummy-token-for-${user.role}`, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });
    cookies().set('user-role', user.role, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });
    // Return a success response with the redirect path.
    return { success: true, redirectPath: user.redirectPath };
  }

  // If credentials don't match, return an error object.
  return { error: 'Número de documento o contraseña incorrectos.' };
}

export async function logout() {
  cookies().delete('session-token');
  cookies().delete('user-role');
  redirect('/login');
}
