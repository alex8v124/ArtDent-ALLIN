"use client"

import React from 'react';
import type { AdminNotification } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Calendar, Clock, Eye } from 'lucide-react';

const priorityStyles = {
    ALTA: 'border-yellow-500 bg-yellow-50 text-yellow-600',
    MEDIA: 'border-blue-500 bg-blue-50 text-blue-600',
    BAJA: 'border-gray-500 bg-gray-50 text-gray-600',
    URGENTE: 'border-red-500 bg-red-50 text-red-600',
}

const typeStyles = {
    'new-booking': 'border-l-4 border-green-500',
    'cancellation': 'border-l-4 border-red-500',
    'reschedule-request': 'border-l-4 border-yellow-500',
    'system-alert': 'border-l-4 border-blue-500',
}

interface NotificationCardProps {
  notification: AdminNotification;
}

const NotificationCard: React.FC<NotificationCardProps> = ({ notification }) => {
  const isUrgent = notification.priority === 'URGENTE';
  const isNewBooking = notification.type === 'new-booking';
  const isCancellation = notification.type === 'cancellation';

  return (
    <Card className={`overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 ${typeStyles[notification.type]}`}>
      <CardHeader className="flex flex-row items-center justify-between p-4 bg-muted/30">
        <div className="flex items-center gap-2">
            <CardTitle className={`text-lg font-semibold ${isCancellation ? 'text-red-600' : 'text-foreground'}`}>{notification.title}</CardTitle>
            {notification.isNew && <Badge variant="default" className="bg-green-600">NUEVO</Badge>}
            {isUrgent && <Badge variant="destructive" className="bg-red-600">URGENTE</Badge>}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {isUrgent ? (
                <Badge variant="destructive" className="bg-red-500/10 text-red-600 border-red-500/50">
                    <AlertTriangle className="h-4 w-4 mr-1"/>{notification.priority}
                </Badge>
            ) : (
                <Badge variant="outline" className={priorityStyles[notification.priority]}>
                    {notification.priority}
                </Badge>
            )}
            <Clock className="h-4 w-4"/>
            <span>{notification.timestamp}</span>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        <p className="text-muted-foreground">{notification.description}</p>
        {isNewBooking && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm bg-green-50/50 p-4 rounded-md border border-green-200/50">
                <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-green-600"/>
                    <div>
                        <p className="font-semibold text-muted-foreground text-xs">Paciente</p>
                        <p className="text-foreground font-medium">{notification.patientName}</p>
                    </div>
                </div>
                 <div>
                    <p className="font-semibold text-muted-foreground text-xs">Fecha y Hora</p>
                    <p className="text-foreground font-medium">{notification.dateTime}</p>
                </div>
                 <div>
                    <p className="font-semibold text-muted-foreground text-xs">Servicio</p>
                    <p className="text-foreground font-medium">{notification.service}</p>
                </div>
                 <div>
                    <p className="font-semibold text-muted-foreground text-xs">Odontólogo</p>
                    <p className="text-foreground font-medium">{notification.doctor}</p>
                </div>
            </div>
        )}
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 bg-muted/30">
        <div className="flex items-center gap-2">
            {isNewBooking && <Badge variant="secondary" className="bg-green-100 text-green-700">Nueva Reserva</Badge>}
            <p className="text-xs text-muted-foreground">Actualizado: {notification.updatedAt}</p>
        </div>
        <Button variant="outline" size="sm">
            <Eye className="h-4 w-4"/>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default NotificationCard;
