
"use client";

import React from 'react';
import Link from 'next/link';
import StatCard from '@/components/secretaria/stat-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Bell, 
  CheckCircle, 
  XCircle, 
  CalendarOff, 
  History, 
  LineChart, 
  Users, 
  CalendarDays,
  FileText,
  Clock,
  Briefcase
} from 'lucide-react';
import { appointmentRequests } from '@/data/requests';
import { format, parse } from 'date-fns';
import { es } from 'date-fns/locale';

const DashboardPage = () => {
  const today = format(new Date(), "EEEE, dd 'de' MMMM 'de' yyyy", { locale: es });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Dashboard</h1>
          <p className="text-muted-foreground">Resumen general del sistema de gestión dental</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="h-4 w-4" />
          <span className="capitalize">{today}</span>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Solicitudes Pendientes"
          value="6"
          icon={Bell}
          color="orange"
        />
        <StatCard
          title="Citas Confirmadas"
          value="4"
          icon={CheckCircle}
          color="green"
        />
        <StatCard
          title="Citas Completadas"
          value="1"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Citas Canceladas"
          value="6"
          icon={XCircle}
          color="red"
        />
      </div>

      {/* Quick Actions */}
      <Card className="bg-primary text-primary-foreground">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Clock className="h-5 w-5" />
            Acciones Rápidas
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <Button asChild variant="secondary" className="bg-white/90 text-primary hover:bg-white">
            <Link href="/secretaria/requests"><FileText className="mr-2 h-4 w-4" />Gestionar Solicitudes</Link>
          </Button>
          <Button asChild variant="secondary" className="bg-white/90 text-primary hover:bg-white">
            <Link href="/secretaria/today-appointments"><CalendarDays className="mr-2 h-4 w-4" />Ver Citas de Hoy</Link>
          </Button>
          <Button asChild variant="secondary" className="bg-white/90 text-primary hover:bg-white">
            <Link href="/secretaria/calendar"><CalendarDays className="mr-2 h-4 w-4" />Ver Calendario</Link>
          </Button>
          <Button asChild variant="secondary" className="bg-white/90 text-primary hover:bg-white">
            <Link href="/secretaria/history"><History className="mr-2 h-4 w-4" />Historial de Citas</Link>
          </Button>
          <Button asChild variant="secondary" className="bg-white/90 text-primary hover:bg-white">
            <Link href="/secretaria/reports"><LineChart className="mr-2 h-4 w-4" />Ver Reportes</Link>
          </Button>
        </CardContent>
      </Card>

      {/* Today's Appointments & Pending Requests */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="bg-primary text-primary-foreground">
            <CardTitle className="flex items-center gap-2 text-xl">
              <CalendarDays className="h-5 w-5" />
              Citas de Hoy
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="text-center text-muted-foreground flex flex-col items-center justify-center h-48">
              <CalendarOff className="h-12 w-12 mb-4" />
              <p className="font-semibold">No hay citas programadas para hoy</p>
              <p className="text-sm">Las citas aparecerán aquí cuando sean confirmadas.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="bg-primary text-primary-foreground">
            <CardTitle className="flex items-center gap-2 text-xl">
              <FileText className="h-5 w-5" />
              Solicitudes Pendientes
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            {appointmentRequests.slice(0, 2).map(req => (
              <div key={req.id} className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <p className="font-semibold text-gray-800 dark:text-white">{req.patientName}</p>
                <div className="text-sm text-muted-foreground flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    <span>{req.requestedDate}</span>
                    <Clock className="h-4 w-4 ml-2" />
                    <span>{format(parse(req.requestedTime, 'HH:mm', new Date()), 'hh:mm a')}</span>
                  </div>
                  <div className="flex items-center gap-2 font-medium">
                      <Briefcase className="h-4 w-4" />
                      <span>{req.service}</span>
                  </div>
                </div>
              </div>
            ))}
             {appointmentRequests.length === 0 && (
                <div className="text-center text-muted-foreground flex flex-col items-center justify-center h-48">
                    <p className="font-semibold">No hay solicitudes pendientes.</p>
                </div>
             )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
