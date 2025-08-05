
"use client";

import React from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useToast } from '@/hooks/use-toast';

interface FaqActivateAlertProps {
    faqId: string;
    children: React.ReactNode;
}

const FaqActivateAlert: React.FC<FaqActivateAlertProps> = ({ faqId, children }) => {
    const { toast } = useToast();

    const handleActivate = () => {
        console.log("Activating FAQ:", faqId);
        toast({
            title: "FAQ Activada",
            description: "La pregunta frecuente ahora está activa y visible.",
        });
    }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {children}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>¿Está seguro de que desea activar esta FAQ?</AlertDialogTitle>
          <AlertDialogDescription>
            Al activar esta FAQ, volverá a ser visible para los usuarios en la página de preguntas frecuentes.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction onClick={handleActivate} className="bg-green-600 hover:bg-green-700">
            Sí, activar
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default FaqActivateAlert;
