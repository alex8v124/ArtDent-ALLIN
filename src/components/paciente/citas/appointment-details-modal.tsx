
import React from 'react';
import type { PatientAppointment } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface AppointmentDetailsModalProps {
  appointment: PatientAppointment;
  children: React.ReactNode;
}

const DetailRow = ({ label, value }: { label: string; value?: string }) => (
  <>
    <div className="bg-primary/10 text-primary font-semibold p-3 rounded-l-md">{label}</div>
    <div className="bg-muted/50 p-3 rounded-r-md text-foreground">{value || 'N/A'}</div>
  </>
);

const AppointmentDetailsModal: React.FC<AppointmentDetailsModalProps> = ({ appointment, children }) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader className="flex flex-row justify-between items-center">
          <DialogTitle className="text-2xl font-bold text-primary">Detalles de la Cita</DialogTitle>
          <Badge variant="secondary">Token: {appointment.token}</Badge>
        </DialogHeader>
        <div className="grid grid-cols-[max-content_1fr] gap-x-0 gap-y-2 my-6 text-sm">
          <DetailRow label="Servicio" value={appointment.service} />
          <DetailRow label="Odontólogo" value={appointment.doctorName} />
          <DetailRow label="Fecha" value={`${appointment.date} (${appointment.dayOfWeek})`} />
          <DetailRow label="Hora" value={appointment.time} />
          <DetailRow label="Estado" value={appointment.status} />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cerrar
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AppointmentDetailsModal;
