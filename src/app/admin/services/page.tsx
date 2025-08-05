
"use client";

import React, { useState, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Stethoscope,
  Search,
  Plus,
  X,
} from 'lucide-react';
import { services } from '@/data/services';
import AdminServiceCard from '@/components/admin/service-card';
import ServiceNewModal from '@/components/admin/service-new-modal';


const AdminServicesPage = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredServices = useMemo(() => {
        return services.filter(service =>
            service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            service.shortDescription.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <Stethoscope className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Gestión de Servicios</h1>
        </div>
        <ServiceNewModal>
            <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nuevo Servicio
            </Button>
        </ServiceNewModal>
      </div>

      {/* Filter and Search Section */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-grow w-full md:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
                placeholder="Buscar por nombre o descripción..." 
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

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredServices.map((service) => (
            <AdminServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
};

export default AdminServicesPage;
