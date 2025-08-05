
"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Calendar,
  Plus,
  Clock,
  CheckCircle,
  RefreshCcw,
  User,
  Eye
} from 'lucide-react';
import { patientAppointments } from '@/data/patient-appointments';
import StatCard from '@/components/paciente/citas/stat-card';
import StatusBadge from '@/components/paciente/citas/status-badge';
import AppointmentDetailsModal from '@/components/paciente/citas/appointment-details-modal';

const PatientAppointmentsPage = () => {
  return (
    <div className="space-y-6">
      <Card className="shadow-md">
        <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
                <Calendar className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Mis Citas Médicas</h1>
              <p className="text-muted-foreground">Gestiona y revisa todas tus citas dentales</p>
            </div>
          </div>
          <Button asChild>
            <Link href="/reservar-cita">
              <Plus className="mr-2 h-4 w-4" />
              Nueva Cita
            </Link>
          </Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total de Citas" value="1" icon={Calendar} color="blue" />
        <StatCard title="Pendientes" value="0" icon={Clock} color="orange" />
        <StatCard title="Confirmadas" value="0" icon={CheckCircle} color="green" />
        <StatCard title="Completadas" value="0" icon={RefreshCcw} color="cyan" />
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead>Hora</TableHead>
                <TableHead>Servicio</TableHead>
                <TableHead>Odontólogo</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Token</TableHead>
                <TableHead className="text-center">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {patientAppointments.map((appointment) => (
                <TableRow key={appointment.id}>
                  <TableCell>
                    <div className="font-medium">{appointment.date}</div>
                    <div className="text-xs text-muted-foreground capitalize">{appointment.dayOfWeek}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{appointment.time}</span>
                    </div>
                  </TableCell>
                  <TableCell>{appointment.service}</TableCell>
                  <TableCell>
                     <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={`https://i.pravatar.cc/150?u=${appointment.doctorName}`} alt={appointment.doctorName} />
                            <AvatarFallback><User className="h-5 w-5" /></AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold text-foreground">{appointment.doctorName}</p>
                            <p className="text-xs text-muted-foreground">{appointment.doctorSpecialty}</p>
                        </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={appointment.status} />
                  </TableCell>
                  <TableCell>
                    <div className="font-mono text-primary bg-primary/10 px-2 py-1 rounded-md w-fit">{appointment.token}</div>
                  </TableCell>
                  <TableCell className="text-center">
                    <AppointmentDetailsModal appointment={appointment}>
                       <Button variant="outline" size="icon" className="h-8 w-8">
                           <Eye className="h-4 w-4" />
                       </Button>
                    </AppointmentDetailsModal>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientAppointmentsPage;
