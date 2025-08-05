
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

interface FaqDeactivateAlertProps {
    faqId: string;
    children: React.ReactNode;
}

const FaqDeactivateAlert: React.FC<FaqDeactivateAlertProps> = ({ faqId, children }) => {
    const { toast } = useToast();

    const handleDeactivate = () => {
        console.log("Deactivating FAQ:", faqId);
        toast({
            variant: "destructive",
            title: "FAQ Desactivada",
            description: "La pregunta frecuente ha sido desactivada.",
        });
    }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {children}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>¿Está seguro de que desea desactivar esta FAQ?</AlertDialogTitle>
          <AlertDialogDescription>
            Esta acción no eliminará la FAQ, pero la ocultará de la vista pública. Podrá reactivarla en cualquier momento.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction onClick={handleDeactivate} className="bg-yellow-500 hover:bg-yellow-600">
            Sí, desactivar
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default FaqDeactivateAlert;
