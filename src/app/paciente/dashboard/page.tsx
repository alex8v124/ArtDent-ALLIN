"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
    Plus,
    Calendar,
    Clock,
    CheckCircle,
    DollarSign,
    List,
    Receipt,
    History,
    CalendarX,
    ClipboardList,
    FileText,
    ArrowRight
} from "lucide-react";
import PatientStatCard from "@/components/paciente/patient-stat-card";
import Link from "next/link";

const ActionButton = ({ icon: Icon, title, subtitle, href } : {icon: React.ElementType, title: string, subtitle: string, href: string}) => (
    <Link href={href} className="flex flex-col items-center justify-center text-center gap-2 group">
        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110">
            <Icon className="h-8 w-8" />
        </div>
        <div>
            <p className="font-semibold text-foreground">{title}</p>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
    </Link>
)

export default function PacienteDashboardPage() {
    return (
        <div className="space-y-6">
            <Card className="shadow-lg">
                <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-4 bg-card rounded-lg">
                    <div>
                        <h1 className="text-3xl font-bold text-primary">¡Bienvenido, PACIENTE!</h1>
                        <p className="text-muted-foreground">Gestiona tus citas dentales de manera fácil y rápida</p>
                    </div>
                    <Button size="lg" asChild>
                        <Link href="/reservar-cita">
                            <Plus className="mr-2 h-5 w-5" />
                            Nueva Cita
                        </Link>
                    </Button>
                </CardContent>
            </Card>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <PatientStatCard 
                    title="Total de Citas" 
                    value="1" 
                    icon={Calendar} 
                    color="blue"
                />
                 <PatientStatCard 
                    title="Pendientes" 
                    value="0" 
                    icon={Clock} 
                    color="orange"
                />
                 <PatientStatCard 
                    title="Confirmadas" 
                    value="0" 
                    icon={CheckCircle} 
                    color="green"
                />
                 <PatientStatCard 
                    title="Total Gastado" 
                    value="S/ 40.00" 
                    icon={DollarSign} 
                    color="cyan"
                />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 shadow-md">
                    <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
                        <CardTitle className="flex items-center gap-2">
                            <Calendar className="h-5 w-5" />
                            Próxima Cita
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 text-center flex flex-col items-center justify-center h-48">
                         <CalendarX className="h-12 w-12 text-muted-foreground mb-4" />
                        <p className="font-semibold text-lg text-foreground">No tienes citas próximas</p>
                        <p className="text-muted-foreground text-sm">¡Agenda una nueva cita para cuidar tu salud dental!</p>
                    </CardContent>
                </Card>
                
                <div className="space-y-6">
                    <Card className="shadow-md">
                        <CardHeader>
                           <CardTitle className="flex items-center gap-2 text-base font-semibold text-foreground">
                                <ClipboardList className="h-5 w-5 text-primary" />
                                Citas Recientes
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-center flex flex-col items-center justify-center h-24">
                             <p className="text-muted-foreground text-sm">No hay citas registradas</p>
                             <p className="text-muted-foreground text-xs">¡Agenda tu primera cita!</p>
                        </CardContent>
                    </Card>
                     <Card className="shadow-md">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base font-semibold text-foreground">
                                <FileText className="h-5 w-5 text-primary" />
                                Pagos Recientes
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="bg-green-600/10 border border-green-600/20 rounded-lg p-3 text-sm">
                                <div className="flex justify-between items-center">
                                    <span className="font-bold text-green-800 dark:text-green-300">BOLETA F25-0005</span>
                                    <span className="font-mono text-green-800 dark:text-green-300">S/ 40.00</span>
                                </div>
                                <p className="text-xs text-green-700 dark:text-green-400 mt-1">17/07/2025</p>
                            </div>
                            <Button variant="link" className="p-0 h-auto mt-3 text-sm text-primary">
                                Ver todos los comprobantes
                                <ArrowRight className="ml-1 h-4 w-4" />
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        Acciones Rápidas
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-6 grid grid-cols-2 md:grid-cols-4 gap-8">
                    <ActionButton icon={Plus} title="Nueva Cita" subtitle="Agendar cita" href="/reservar-cita" />
                    <ActionButton icon={List} title="Mis Citas" subtitle="Ver todas" href="/paciente/citas" />
                    <ActionButton icon={Receipt} title="Comprobantes" subtitle="Ver pagos" href="#" />
                    <ActionButton icon={History} title="Historial" subtitle="Citas pasadas" href="#" />
                </CardContent>
            </Card>

        </div>
    )
}
