
"use client";

import React, { useState, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import {
  Link2,
  Plus,
  X,
  Edit,
  Trash2,
  User,
} from 'lucide-react';
import { specializations } from '@/data/specializations';
import { users } from '@/data/users';
import { services } from '@/data/services';
import StatusBadge from '@/components/admin/status-badge';
import SpecializationNewModal from '@/components/admin/specialization-new-modal';
import SpecializationEditModal from '@/components/admin/specialization-edit-modal';
import SpecializationDeleteAlert from '@/components/admin/specialization-delete-alert';


const AdminSpecializationsPage = () => {
    const [odontologoFilter, setOdontologoFilter] = useState('all');
    const [serviceFilter, setServiceFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    
    const odontologos = useMemo(() => users.filter(u => u.role === 'Odontólogo'), []);

    const filteredSpecializations = useMemo(() => {
        return specializations.filter(spec => {
            const odontologoMatch = odontologoFilter === 'all' || spec.userId === odontologoFilter;
            const serviceMatch = serviceFilter === 'all' || spec.serviceId === serviceFilter;
            const statusMatch = statusFilter === 'all' || spec.status === statusFilter;
            return odontologoMatch && serviceMatch && statusMatch;
        });
    }, [odontologoFilter, serviceFilter, statusFilter]);

    const getOdontologoName = (userId: string) => {
        return users.find(u => u.id === userId)?.fullName || 'Desconocido';
    }

     const getServiceName = (serviceId: string) => {
        return services.find(s => s.id === serviceId)?.title || 'Desconocido';
    }

    const handleClearFilters = () => {
        setOdontologoFilter('all');
        setServiceFilter('all');
        setStatusFilter('all');
    }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <Link2 className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Especializaciones de Odontólogos</h1>
        </div>
         <SpecializationNewModal>
            <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nueva Especialización
            </Button>
        </SpecializationNewModal>
      </div>

      {/* Filter Section */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center gap-4">
            <Select value={odontologoFilter} onValueChange={setOdontologoFilter}>
                <SelectTrigger className="w-full md:w-[250px]">
                    <SelectValue placeholder="Todos los odontólogos" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Todos los odontólogos</SelectItem>
                    {odontologos.map(odon => (
                        <SelectItem key={odon.id} value={odon.id}>{odon.fullName}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <Select value={serviceFilter} onValueChange={setServiceFilter}>
                <SelectTrigger className="w-full md:w-[250px]">
                    <SelectValue placeholder="Todos los servicios" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Todos los servicios</SelectItem>
                     {services.map(service => (
                        <SelectItem key={service.id} value={service.id}>{service.title}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
             <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-[150px]">
                    <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    <SelectItem value="Disponible">Disponible</SelectItem>
                    <SelectItem value="No Disponible">No Disponible</SelectItem>
                </SelectContent>
            </Select>
          <Button variant="outline" onClick={handleClearFilters}>
            <X className="mr-2 h-4 w-4" />
            Limpiar
          </Button>
        </CardContent>
      </Card>

      {/* Specializations Table */}
      <Card>
        <CardHeader className="bg-primary py-3">
          <CardTitle className="text-lg text-primary-foreground flex items-center gap-2">
            Lista de Especializaciones ({filteredSpecializations.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Odontólogo</TableHead>
                <TableHead>Servicio/Especialización</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSpecializations.map((spec) => (
                <TableRow key={spec.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                       <div className="flex items-center justify-center h-8 w-8 rounded-full bg-muted text-muted-foreground">
                            <User className="h-5 w-5" />
                        </div>
                      <div>
                        <p className="font-semibold text-foreground">{getOdontologoName(spec.userId)}</p>
                        <p className="text-xs text-muted-foreground">ID: {spec.userId}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-primary hover:underline cursor-pointer font-medium">
                    {getServiceName(spec.serviceId)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={spec.status} />
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                     <SpecializationEditModal specialization={spec}>
                        <Button variant="outline" size="icon" className="h-8 w-8 text-yellow-600 border-yellow-600 hover:bg-yellow-100 hover:text-yellow-700">
                           <Edit className="h-4 w-4" />
                        </Button>
                    </SpecializationEditModal>
                     <SpecializationDeleteAlert specializationId={spec.id}>
                        <Button variant="outline" size="icon" className="h-8 w-8 text-red-600 border-red-600 hover:bg-red-100 hover:text-red-700">
                           <Trash2 className="h-4 w-4" />
                        </Button>
                    </SpecializationDeleteAlert>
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

export default AdminSpecializationsPage;

