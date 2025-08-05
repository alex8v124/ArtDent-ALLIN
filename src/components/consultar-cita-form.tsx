"use client";

import React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Search, Phone, Mail, Ticket, User } from 'lucide-react';
import { motion } from 'framer-motion';

const searchSchema = z.object({
  token: z.string().optional(),
  dni: z.string().optional(),
}).superRefine((data, ctx) => {
  if (!data.token && !data.dni) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Debe ingresar un DNI o un token de consulta.',
      path: ['token'],
    });
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Debe ingresar un DNI o un token de consulta.',
      path: ['dni'],
    });
  }
   if (data.token && data.token.length > 0 && data.token.length < 5) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'El token debe tener al menos 5 caracteres.',
      path: ['token'],
    });
  }
  if (data.dni && data.dni.length > 0 && data.dni.length < 8) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'El DNI debe tener 8 dígitos.',
      path: ['dni'],
    });
  }
});


type SearchFormData = z.infer<typeof searchSchema>;

const ConsultarCitaForm: React.FC = () => {
  const { toast } = useToast();

  const form = useForm<SearchFormData>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      token: "",
      dni: "",
    },
  });

  const onSubmit: SubmitHandler<SearchFormData> = (data) => {
    // Aquí iría la lógica para buscar la cita en la base de datos
    console.log("Buscando cita con:", data);
    toast({
      title: "Búsqueda Iniciada",
      description: "Estamos buscando su cita... (Simulación)",
    });
    // En un caso real, aquí se mostrarían los resultados o un mensaje de no encontrado.
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="container mx-auto px-4 max-w-2xl"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Consultar Estado de Cita</h1>
        <p className="text-lg text-muted-foreground mt-2">Ingresa tu token o DNI para verificar tus citas</p>
      </div>

      <Card className="w-full shadow-lg">
        <CardHeader className="bg-primary text-primary-foreground">
          <div className="flex items-center gap-3">
            <Search className="h-6 w-6" />
            <CardTitle className="text-2xl">Buscar Citas</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="token"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Token de Consulta</FormLabel>
                    <div className="relative">
                       <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <FormControl>
                          <Input placeholder="Ingresa tu token" {...field} className="pl-10 py-6" />
                        </FormControl>
                    </div>
                    <FormMessage />
                    <p className="text-xs text-muted-foreground pt-1">El token te fue proporcionado al momento de hacer la reserva.</p>
                  </FormItem>
                )}
              />

              <div className="flex items-center space-x-4">
                <hr className="flex-grow border-border" />
                <span className="text-sm text-muted-foreground">- O -</span>
                <hr className="flex-grow border-border" />
              </div>

              <FormField
                control={form.control}
                name="dni"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>DNI del Paciente</FormLabel>
                     <div className="relative">
                       <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <FormControl>
                          <Input placeholder="Ingresa tu número de DNI" {...field} className="pl-10 py-6" />
                        </FormControl>
                    </div>
                    <FormMessage />
                     <p className="text-xs text-muted-foreground pt-1">Ingresa tu número de DNI de 8 dígitos.</p>
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full text-lg py-6 mt-4">
                <Search className="mr-2 h-5 w-5" />
                Buscar Citas
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card className="mt-8 bg-muted/50 border-dashed">
         <CardHeader>
          <CardTitle className="text-xl text-center text-primary">¿Necesitas Ayuda?</CardTitle>
        </CardHeader>
        <CardContent className="text-center text-muted-foreground">
           <p>Si tienes problemas para encontrar tu cita o necesitas hacer cambios, contáctanos:</p>
           <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
                <Button asChild variant="outline">
                    <a href="tel:+51999888777">
                        <Phone className="mr-2 h-4 w-4" />
                        +51 999 888 777
                    </a>
                </Button>
                 <Button asChild variant="outline">
                    <a href="mailto:info@artdent.com">
                        <Mail className="mr-2 h-4 w-4" />
                        info@artdent.com
                    </a>
                </Button>
           </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ConsultarCitaForm;
