
"use client";

import React from 'react';
import type { Service } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { Edit, Trash2 } from 'lucide-react';
import ServiceEditModal from './service-edit-modal';
import ServiceDeleteAlert from './service-delete-alert';

interface AdminServiceCardProps {
  service: Service;
}

const AdminServiceCard: React.FC<AdminServiceCardProps> = ({ service }) => {
  return (
    <Card className="flex flex-col h-full shadow-lg rounded-xl overflow-hidden group relative">
      <div className="absolute top-2 right-2 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <ServiceEditModal service={service}>
            <Button size="icon" className="h-8 w-8 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-md">
                <Edit className="h-4 w-4" />
            </Button>
        </ServiceEditModal>
        <ServiceDeleteAlert serviceId={service.id}>
            <Button size="icon" className="h-8 w-8 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-md">
                <Trash2 className="h-4 w-4" />
            </Button>
        </ServiceDeleteAlert>
      </div>

      <div className="w-full h-48 relative overflow-hidden">
        <Image 
            src={service.image || "https://placehold.co/600x400.png"} 
            alt={service.title} 
            layout="fill"
            objectFit="cover"
            className="group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
      </div>
      <CardHeader>
        <CardTitle className="text-xl font-headline text-primary">{service.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription className="text-sm line-clamp-3">{service.shortDescription}</CardDescription>
      </CardContent>
    </Card>
  );
};

export default AdminServiceCard;
