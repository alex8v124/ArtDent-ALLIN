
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
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  User,
  Search,
  List,
  UserPlus,
  X,
  Edit,
  Trash2,
} from 'lucide-react';
import { patients } from '@/data/patients';
import PatientStatus from '@/components/admin/patient-status';
import PatientNewModal from '@/components/admin/patient-new-modal';
import PatientEditModal from '@/components/admin/patient-edit-modal';
import PatientDeleteAlert from '@/components/admin/patient-delete-alert';


const AdminPatientsPage = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPatients = useMemo(() => {
        return patients.filter(patient => {
            return searchTerm === '' ||
                   patient.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                   patient.dni.includes(searchTerm) ||
                   patient.email.toLowerCase().includes(searchTerm.toLowerCase());
        });
    }, [searchTerm]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <User className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Gestión de Pacientes</h1>
        </div>
        <PatientNewModal>
            <Button>
                <UserPlus className="mr-2 h-4 w-4" />
                Nuevo Paciente
            </Button>
        </PatientNewModal>
      </div>

      {/* Filter and Search Section */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-grow w-full md:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
                placeholder="Buscar por nombre, DNI o correo..." 
                className="pl-10" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" onClick={() => setSearchTerm('')}>
            <X className="mr-2 h-4 w-4" />
            Limpiar
          </Button>
        </CardContent>
      </Card>

      {/* Patients Table */}
      <Card>
        <CardHeader className="bg-primary py-3">
          <CardTitle className="text-lg text-primary-foreground flex items-center gap-2">
            <List className="h-5 w-5" />
            Lista de Pacientes ({filteredPatients.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Nombre Completo</TableHead>
                <TableHead>DNI</TableHead>
                <TableHead>Correo</TableHead>
                <TableHead>Teléfono</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPatients.map((patient, index) => (
                <TableRow key={patient.id}>
                  <TableCell className="font-medium">{index + 1}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <PatientStatus />
                      <div>
                        <p className="font-semibold text-foreground">{patient.fullName}</p>
                        <p className="text-xs text-muted-foreground">Paciente</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{patient.dni}</TableCell>
                  <TableCell className="text-primary hover:underline cursor-pointer">{patient.email}</TableCell>
                  <TableCell className="text-muted-foreground">{patient.phone}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <PatientEditModal patient={patient}>
                        <Button variant="outline" size="icon" className="h-8 w-8 text-blue-600 border-blue-600 hover:bg-blue-100 hover:text-blue-700">
                           <Edit className="h-4 w-4" />
                        </Button>
                    </PatientEditModal>
                    <PatientDeleteAlert patientId={patient.id}>
                        <Button variant="outline" size="icon" className="h-8 w-8 text-red-600 border-red-600 hover:bg-red-100 hover:text-red-700">
                           <Trash2 className="h-4 w-4" />
                        </Button>
                    </PatientDeleteAlert>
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

export default AdminPatientsPage;
