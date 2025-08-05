
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, CheckCircle, Edit, Power, Star, Trash2, XCircle } from 'lucide-react';
import type { AdminFAQ } from '@/types';
import { services } from '@/data/services';
import FaqEditModal from './faq-edit-modal';
import FaqDeleteAlert from './faq-delete-alert';
import FaqActivateAlert from './faq-activate-alert';
import FaqDeactivateAlert from './faq-deactivate-alert';

interface FaqCardProps {
  faq: AdminFAQ;
}

const FaqCard: React.FC<FaqCardProps> = ({ faq }) => {
  const service = services.find(s => s.id === faq.serviceId);
  const isActivo = faq.status === 'Activo';

  return (
    <Card className="flex flex-col h-full shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader className={`p-3 ${isActivo ? 'bg-yellow-400' : 'bg-gray-400'} text-gray-900 rounded-t-lg`}>
        <div className="flex justify-between items-center text-sm font-semibold">
            <div className="flex items-center gap-2">
                <Badge variant="secondary" className="bg-gray-800 text-white">#{faq.id.split('-').pop()}</Badge>
                <Star className="h-4 w-4" />
                <span>Prioridad: {faq.priority}</span>
            </div>
            <div className="flex items-center gap-2">
                {service && <Badge variant="secondary" className="bg-cyan-100 text-cyan-800">{service.title}</Badge>}
                <Badge variant={isActivo ? 'default' : 'destructive'} className={`${isActivo ? 'bg-green-600' : 'bg-red-600'} text-white`}>
                    {isActivo ? <CheckCircle className="h-4 w-4 mr-1"/> : <XCircle className="h-4 w-4 mr-1"/>}
                    {faq.status}
                </Badge>
            </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <h4 className="font-bold text-lg mb-2 text-primary">? {faq.question}</h4>
        <p className="text-sm text-muted-foreground leading-relaxed">
            <span className="font-semibold text-foreground">Respuesta: </span>{faq.answer}
        </p>
      </CardContent>
      <CardFooter className="p-3 bg-muted/50 border-t flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                <span>Creado: {faq.createdAt}</span>
            </div>
            <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                <span>Actualizado: {faq.updatedAt}</span>
            </div>
        </div>
        <div className="flex items-center gap-2">
            <FaqEditModal faq={faq}>
                <Button variant="outline" size="sm" className="text-blue-600 border-blue-600 hover:bg-blue-100 hover:text-blue-700">
                    <Edit className="h-4 w-4 mr-2"/>Editar
                </Button>
            </FaqEditModal>
            
            {isActivo ? (
                <FaqDeactivateAlert faqId={faq.id}>
                    <Button variant="outline" size="sm" className="text-yellow-600 border-yellow-600 hover:bg-yellow-100 hover:text-yellow-700">
                        <Power className="h-4 w-4 mr-2"/>Desactivar
                    </Button>
                </FaqDeactivateAlert>
            ) : (
                <FaqActivateAlert faqId={faq.id}>
                     <Button variant="outline" size="sm" className="text-green-600 border-green-600 hover:bg-green-100 hover:text-green-700">
                        <Power className="h-4 w-4 mr-2"/>Activar
                    </Button>
                </FaqActivateAlert>
            )}

            <FaqDeleteAlert faqId={faq.id}>
                <Button variant="outline" size="sm" className="text-red-600 border-red-600 hover:bg-red-100 hover:text-red-700">
                    <Trash2 className="h-4 w-4 mr-2"/>Eliminar
                </Button>
            </FaqDeleteAlert>
        </div>
      </CardFooter>
    </Card>
  );
};

export default FaqCard;
