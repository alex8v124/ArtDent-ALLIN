import type { AdminNotification } from '@/types';

export const adminNotifications: AdminNotification[] = [
  {
    id: 'notif-1',
    type: 'new-booking',
    title: 'Nueva Reserva Registrada',
    description: 'Nueva cita registrada para TEST PRUEBA el 06/08/2025 a las 09:00:00 - Cirugía Oral',
    patientName: 'TEST PRUEBA',
    dateTime: '06/08/2025 09:00:00',
    service: 'Cirugía Oral',
    doctor: 'Dr. Ruben Fernando Cuadros Mieses',
    priority: 'ALTA',
    isNew: true,
    timestamp: 'hace 5 minutos',
    updatedAt: '04/08 19:32',
  },
  {
    id: 'notif-2',
    type: 'cancellation',
    title: 'Reserva Cancelada',
    description: 'La cita de TEST PRUEBA del 18/07/2025 ha sido cancelada',
    priority: 'URGENTE',
    isNew: true,
    timestamp: 'hace 1 hora',
    updatedAt: '04/08 18:45',
  },
];
