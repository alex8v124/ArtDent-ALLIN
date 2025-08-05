"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Bell,
  Clock,
  AlertTriangle,
  CalendarDays,
  XCircle,
  Filter,
  X,
  ChevronDown,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import NotificationCard from '@/components/admin/notification-card';
import { adminNotifications } from '@/data/notifications';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon,
  color,
}) => (
  <Card className={`${color} text-white shadow-lg`}>
    <CardContent className="p-4 flex justify-between items-center">
      <div>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-sm font-light">{title}</p>
      </div>
      <Icon className="h-8 w-8 text-white/80" />
    </CardContent>
  </Card>
);

const AdminNotificationsPage = () => {
  return (
    <div className="space-y-6 relative">
      {/* Urgent Alert */}
      <Alert className="absolute top-0 right-0 w-full max-w-sm bg-destructive text-destructive-foreground border-red-400 shadow-lg z-10">
        <AlertTriangle className="h-4 w-4 !text-destructive-foreground" />
        <AlertTitle className="flex justify-between items-center">
          Notificaciones Urgentes
          <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive-foreground hover:bg-white/20">
            <X className="h-4 w-4" />
          </Button>
        </AlertTitle>
        <AlertDescription className="flex flex-col gap-2">
          <p>Tienes notificación urgente que requieren atención inmediata.</p>
          <div className="flex items-center gap-2">
            <Button variant="link" className="p-0 h-auto text-destructive-foreground/80 hover:text-white">Actualizar</Button>
            <Button variant="link" className="p-0 h-auto text-destructive-foreground/80 hover:text-white">
              Filtros Rápidos <ChevronDown className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </AlertDescription>
      </Alert>

      {/* Header */}
      <div className="flex items-center gap-3">
        <Bell className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold">Centro de Notificaciones</h1>
        <Badge className="bg-primary text-primary-foreground text-sm">2</Badge>
        <Badge className="bg-red-500 text-white text-sm">1</Badge>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Recientes"
          value="2"
          icon={Clock}
          color="bg-purple-600"
        />
        <StatCard
          title="Urgentes"
          value="1"
          icon={AlertTriangle}
          color="bg-red-600"
        />
        <StatCard
          title="Hoy"
          value="2"
          icon={CalendarDays}
          color="bg-green-600"
        />
        <StatCard
          title="Canceladas"
          value="1"
          icon={XCircle}
          color="bg-yellow-500"
        />
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center gap-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-grow">
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Tipo de Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="new">Nueva Reserva</SelectItem>
                <SelectItem value="cancelled">Reserva Cancelada</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Prioridad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las prioridades</SelectItem>
                <SelectItem value="alta">Alta</SelectItem>
                <SelectItem value="urgente">Urgente</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Período" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Última semana</SelectItem>
                <SelectItem value="today">Hoy</SelectItem>
                <SelectItem value="month">Último mes</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2">
            <Button className="bg-primary hover:bg-primary/90">
              <Filter className="mr-2 h-4 w-4" />
              Aplicar
            </Button>
            <Button variant="outline">
              <X className="mr-2 h-4 w-4" />
              Limpiar
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Notifications List */}
      <div className="space-y-4">
        {adminNotifications.map(notification => (
          <NotificationCard key={notification.id} notification={notification} />
        ))}
      </div>
    </div>
  );
};

export default AdminNotificationsPage;
