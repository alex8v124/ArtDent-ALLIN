
"use client";

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { Specialization } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { users } from '@/data/users';
import { services } from '@/data/services';
import { Input } from '../ui/input';
import { Label } from '@/components/ui/label';

const specializationSchema = z.object({
  status: z.enum(['Disponible', 'No Disponible']),
});

type SpecializationFormData = z.infer<typeof specializationSchema>;

interface SpecializationEditModalProps {
  specialization: Specialization;
  children: React.ReactNode;
}

const SpecializationEditModal: React.FC<SpecializationEditModalProps> = ({ specialization, children }) => {
  const { toast } = useToast();
  const form = useForm<SpecializationFormData>({
    resolver: zodResolver(specializationSchema),
    defaultValues: {
      status: specialization.status,
    },
  });

  const onSubmit = (data: SpecializationFormData) => {
    console.log("Updating specialization:", specialization.id, data);
    toast({
      title: "Especialización Actualizada",
      description: "El estado de la especialización ha sido actualizado.",
    });
  };

  const odontologo = users.find(u => u.id === specialization.userId);
  const service = services.find(s => s.id === specialization.serviceId);

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-primary">
            Editar Especialización
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
            <div className="space-y-2">
                <Label>Odontólogo</Label>
                <Input readOnly disabled value={odontologo?.fullName || 'N/A'} />
            </div>
             <div className="space-y-2">
                <Label>Servicio</Label>
                <Input readOnly disabled value={service?.title || 'N/A'} />
            </div>

            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Estado</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex gap-4"
                    >
                      <FormItem className="flex items-center space-x-2">
                        <FormControl>
                          <RadioGroupItem value="Disponible" id="s-disponible" />
                        </FormControl>
                        <FormLabel htmlFor="s-disponible" className="font-normal">Disponible</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2">
                        <FormControl>
                          <RadioGroupItem value="No Disponible" id="s-no-disponible" />
                        </FormControl>
                        <FormLabel htmlFor="s-no-disponible" className="font-normal">No Disponible</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter className="pt-4">
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Cancelar
                </Button>
              </DialogClose>
              <Button type="submit">Guardar Cambios</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default SpecializationEditModal;
