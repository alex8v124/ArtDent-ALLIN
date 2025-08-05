
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { User } from 'lucide-react';

export default function SecretariaUsersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Usuarios Nuevos</CardTitle>
        <CardDescription>Gestión de nuevos usuarios y pacientes.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center text-muted-foreground py-16 flex flex-col items-center">
            <User className="h-12 w-12 mb-4" />
            <p className="text-lg font-semibold">Página en Construcción</p>
            <p className="text-sm">La funcionalidad para gestionar nuevos usuarios estará disponible próximamente.</p>
        </div>
      </CardContent>
    </Card>
  );
}
