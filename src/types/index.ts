

import type React from 'react';

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  icon: React.ReactNode;
  image?: string; // Optional image URL for detail view
  dataAiHint?: string; // Optional hint for AI image generation
  price: number; // Price of the service
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  serviceId?: string; // Optional service ID
}

export interface AdminFAQ {
  id: string;
  priority: number;
  question: string;
  answer: string;
  serviceId: string;
  status: 'Activo' | 'Inactivo';
  createdAt: string; // "dd/MM/yyyy"
  updatedAt: string; // "dd/MM/yyyy"
}


export interface Appointment {
  id: string;
  patientName: string;
  patientDni: string;
  date: string; // "dd/MM/yyyy"
  time: string; // "HH:mm:ss"
  endTime: string; // "HH:mm:ss"
  reason: string;
  description: string;
  assignedDoctor: string;
  additionalNotes?: string;
  doctorObservations?: string;
  status: 'Completed' | 'Pending' | 'Cancelled';
  action: 'details' | 'reschedule';
  color: string;
}

export interface AppointmentRequest {
  id: string;
  patientName: string;
  service: string;
  requestedDate: string;
  requestedTime: string; // "HH:mm"
}

export interface AdminNotification {
  id: string;
  type: 'new-booking' | 'cancellation' | 'reschedule-request' | 'system-alert';
  title: string;
  description: string;
  patientName?: string;
  dateTime?: string;
  service?: string;
  doctor?: string;
  priority: 'ALTA' | 'MEDIA' | 'BAJA' | 'URGENTE';
  isNew: boolean;
  timestamp: string;
  updatedAt: string;
}

export type UserRole = 'Administrador' | 'Secretaria' | 'Odontólogo';

export interface User {
  id: string;
  fullName: string;
  address: string;
  dni: string;
  email: string;
  phone: string;
  role: UserRole;
  birthDate: string;
  avatarUrl?: string;
}

export interface Patient {
  id: string;
  fullName: string;
  dni: string;
  email: string;
  phone: string;
  birthDate: string;
  address: string;
}

export interface Specialization {
    id: string;
    userId: string; // Odontólogo ID
    serviceId: string; // Servicio ID
    status: 'Disponible' | 'No Disponible';
}

export interface PatientAppointment {
    id: string;
    date: string; // "18/07/2025"
    dayOfWeek: string; // "viernes"
    time: string; // "14:30"
    service: string;
    doctorName: string;
    doctorSpecialty: string;
    status: 'Cancelada' | 'Confirmada' | 'Pendiente' | 'Completada';
    token: string;
}
