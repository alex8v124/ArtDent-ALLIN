
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard,
  Users,
  User, 
  Stethoscope,
  Clock,
  Download,
  Plus,
  MessageSquare,
  UserPlus,
  CalendarCheck
} from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Pie, PieChart, Cell, Legend } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import UserNewModal from '@/components/admin/user-new-modal';
import PatientNewModal from '@/components/admin/patient-new-modal';
import ServiceNewModal from '@/components/admin/service-new-modal';
import FaqNewModal from '@/components/admin/faq-new-modal';
import { users } from '@/data/users';
import { patients } from '@/data/patients';
import { services } from '@/data/services';
import { adminFaqs } from '@/data/admin-faqs';
import { appointmentRequests } from '@/data/requests';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  borderColor: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, borderColor }) => (
  <Card className={`border-l-4 ${borderColor} shadow-sm`}>
    <CardContent className="p-4 flex justify-between items-center">
      <div>
        <p className="text-xs font-bold uppercase text-muted-foreground">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
      <Icon className="h-8 w-8 text-muted-foreground" />
    </CardContent>
  </Card>
);

const AdminDashboardPage = () => {
  const totalUsers = users.length;
  const totalPatients = patients.length;
  const totalServices = services.length;
  const totalFaqs = adminFaqs.length;
  const pendingRequests = appointmentRequests.length;

  const donutData = [
    { name: 'Usuarios', value: totalUsers, fill: 'hsl(var(--chart-1))' },
    { name: 'Pacientes', value: totalPatients, fill: 'hsl(var(--chart-2))' },
    { name: 'Servicios', value: totalServices, fill: 'hsl(var(--chart-3))' },
    { name: 'FAQs', value: totalFaqs, fill: 'hsl(var(--chart-4))' },
  ];

  const activityData = [
    { name: 'Usuarios', value: totalUsers, fill: 'hsl(var(--chart-1))' },
    { name: 'Pacientes', value: totalPatients, fill: 'hsl(var(--chart-2))' },
    { name: 'Servicios', value: totalServices, fill: 'hsl(var(--chart-3))' },
    { name: 'Reservas', value: pendingRequests, fill: 'hsl(var(--chart-4))' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <LayoutDashboard className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Dashboard Administrador</h1>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Exportar Datos
        </Button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Usuarios" value={totalUsers.toString()} icon={Users} borderColor="border-blue-500" />
        <StatCard title="Total Pacientes" value={totalPatients.toString()} icon={User} borderColor="border-green-500" />
        <StatCard title="Servicios Activos" value={totalServices.toString()} icon={Stethoscope} borderColor="border-cyan-500" />
        <StatCard title="Reservas Pendientes" value={pendingRequests.toString()} icon={Clock} borderColor="border-yellow-500" />
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader className="bg-primary py-3">
          <CardTitle className="text-lg text-primary-foreground flex items-center gap-2">
            <CalendarCheck className="h-5 w-5" />
            Acciones Rápidas
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <UserNewModal>
            <Button variant="outline" className="h-24 flex flex-col gap-2 justify-center text-base border-2 hover:border-primary/50 hover:bg-accent border-blue-200 dark:border-blue-800 w-full">
              <UserPlus className="h-8 w-8 text-primary" />
              Nuevo Usuario
            </Button>
          </UserNewModal>
          <PatientNewModal>
             <Button variant="outline" className="h-24 flex flex-col gap-2 justify-center text-base border-2 hover:border-primary/50 hover:bg-accent border-green-200 dark:border-green-800 w-full">
              <UserPlus className="h-8 w-8 text-primary" />
              Nuevo Paciente
            </Button>
          </PatientNewModal>
          <ServiceNewModal>
             <Button variant="outline" className="h-24 flex flex-col gap-2 justify-center text-base border-2 hover:border-primary/50 hover:bg-accent border-cyan-200 dark:border-cyan-800 w-full">
              <Plus className="h-8 w-8 text-primary" />
              Nuevo Servicio
            </Button>
          </ServiceNewModal>
          <FaqNewModal>
             <Button variant="outline" className="h-24 flex flex-col gap-2 justify-center text-base border-2 hover:border-primary/50 hover:bg-accent border-yellow-200 dark:border-yellow-800 w-full">
              <MessageSquare className="h-8 w-8 text-primary" />
              Nueva FAQ
            </Button>
          </FaqNewModal>
        </CardContent>
      </Card>
      
      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Distribución por Tipo</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                  <Pie data={donutData} dataKey="value" nameKey="name" innerRadius={60} strokeWidth={5}>
                     {donutData.map((entry) => (
                      <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Actividad del Sistema</CardTitle>
          </CardHeader>
          <CardContent>
             <ChartContainer config={{}} className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activityData} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                        <XAxis dataKey="name" tickLine={false} axisLine={false} />
                        <YAxis tickLine={false} axisLine={false} />
                        <Tooltip cursor={{ fill: 'hsl(var(--accent))', radius: 4 }} content={<ChartTooltipContent />} />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                            {activityData.map((entry) => (
                                <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

    </div>
  );
};

export default AdminDashboardPage;
