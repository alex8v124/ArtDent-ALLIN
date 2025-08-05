
"use client"

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CalendarOff } from 'lucide-react';
import { appointments } from '@/data/appointments';
import { format, parse } from 'date-fns';
import { es } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';
import AppointmentDetailsModal from '@/components/secretaria/appointment-details-modal';
import RescheduleModal from '@/components/secretaria/reschedule-modal';

export default function TodayAppointmentsPage() {
  const todayString = format(new Date(), 'dd/MM/yyyy');
  
  const appointmentsForToday = appointments.filter(
    app => app.date === todayString
  ).sort((a, b) => a.time.localeCompare(b.time));

  const getStatusVariant = (status: 'Completed' | 'Pending' | 'Cancelled'): "default" | "secondary" | "destructive" => {
    switch (status) {
      case 'Completed':
        return 'default';
      case 'Pending':
        return 'secondary';
      case 'Cancelled':
        return 'destructive';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Citas de Hoy</CardTitle>
        <CardDescription>Todas las citas programadas para hoy, {format(new Date(), "EEEE, dd 'de' MMMM", { locale: es })}.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {appointmentsForToday.length > 0 ? (
            appointmentsForToday.map(app => (
              <div key={app.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border">
                <div className="flex-1">
                  <p className="font-bold text-lg">{format(parse(app.time, 'HH:mm:ss', new Date()), 'p', { locale: es })}</p>
                  <p className="font-medium text-foreground">{app.patientName}</p>
                  <p className="text-sm text-muted-foreground">{app.reason}</p>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={getStatusVariant(app.status)}>{app.status}</Badge>
                   {app.action === 'details' ? (
                     <AppointmentDetailsModal appointment={app} />
                  ) : (
                    <RescheduleModal appointment={app} />
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-muted-foreground py-16 flex flex-col items-center">
              <CalendarOff className="h-12 w-12 mb-4" />
              <p className="text-lg font-semibold">No hay citas programadas para hoy.</p>
              <p className="text-sm">Las citas aparecerán aquí cuando sean confirmadas.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
