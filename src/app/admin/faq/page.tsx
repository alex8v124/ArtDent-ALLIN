
"use client";

import React, { useState, useMemo } from 'react';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  MessageSquare,
  Search,
  Plus,
  X,
} from 'lucide-react';
import { adminFaqs } from '@/data/admin-faqs';
import { services } from '@/data/services';
import FaqCard from '@/components/admin/faq-card';
import FaqNewModal from '@/components/admin/faq-new-modal';


const AdminFaqPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [serviceFilter, setServiceFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');

    const filteredFaqs = useMemo(() => {
        return adminFaqs.filter(faq => {
            const searchMatch = searchTerm === '' || 
                                faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
            const serviceMatch = serviceFilter === 'all' || faq.serviceId === serviceFilter;
            const statusMatch = statusFilter === 'all' || faq.status.toLowerCase() === statusFilter;
            return searchMatch && serviceMatch && statusMatch;
        });
    }, [searchTerm, serviceFilter, statusFilter]);

    const handleClearFilters = () => {
        setSearchTerm('');
        setServiceFilter('all');
        setStatusFilter('all');
    }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <MessageSquare className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Gestión de FAQ</h1>
        </div>
        <FaqNewModal>
            <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nueva FAQ
            </Button>
        </FaqNewModal>
      </div>

      {/* Filter and Search Section */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-grow w-full md:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
                placeholder="Buscar por pregunta o respuesta..." 
                className="pl-10" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={serviceFilter} onValueChange={setServiceFilter}>
            <SelectTrigger className="w-full md:w-[200px]">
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
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Todos los estados" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="activo">Activo</SelectItem>
              <SelectItem value="inactivo">Inactivo</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleClearFilters}>
            <X className="mr-2 h-4 w-4" />
            Limpiar
          </Button>
        </CardContent>
      </Card>

      {/* FAQ Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredFaqs.map((faq) => (
            <FaqCard key={faq.id} faq={faq} />
        ))}
      </div>
       {filteredFaqs.length === 0 && (
          <div className="text-center py-16 col-span-full">
            <p className="text-lg text-muted-foreground">No se encontraron FAQs que coincidan con su búsqueda.</p>
          </div>
        )}
    </div>
  );
};

export default AdminFaqPage;
