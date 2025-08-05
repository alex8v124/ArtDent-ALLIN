"use client";

import React, { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Mail, Loader2, User, Phone, Lock, CreditCard, UserPlus, LogIn } from 'lucide-react';

const registerSchema = z.object({
  nombre: z.string()
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(50, "El nombre no debe exceder los 50 caracteres.")
    .regex(/^[a-zA-Z\s]+$/, "El nombre solo puede contener letras y espacios."),
  apellido: z.string()
    .min(2, "El apellido debe tener al menos 2 caracteres.")
    .max(50, "El apellido no debe exceder los 50 caracteres.")
    .regex(/^[a-zA-Z\s]+$/, "El apellido solo puede contener letras y espacios."),
  dni: z.string()
    .length(8, "El DNI debe tener exactamente 8 dígitos.")
    .regex(/^[0-9]+$/, "El DNI solo puede contener números."),
  telefono: z.string()
    .max(9, "El teléfono no debe exceder los 9 dígitos.")
    .regex(/^[0-9]+$/, "El teléfono solo puede contener números.")
    .optional()
    .or(z.literal('')),
  email: z.string().email("Correo electrónico inválido."),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres."),
  confirmPassword: z.string(),
  dniAnverso: z.any(),
  dniReverso: z.any(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden.",
  path: ["confirmPassword"],
});

type RegisterFormData = z.infer<typeof registerSchema>;

const RegisterForm: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      nombre: "",
      apellido: "",
      dni: "",
      telefono: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit: SubmitHandler<RegisterFormData> = async (data) => {
    setIsLoading(true);
    console.log("Registration data:", data);

    // Simulación de llamada a API
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast({
      title: "Registro Exitoso",
      description: "Su cuenta ha sido creada. Ahora puede iniciar sesión.",
    });
    form.reset();
    setIsLoading(false);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-2xl rounded-xl">
      <CardHeader className="text-center bg-primary/90 text-primary-foreground rounded-t-xl py-8">
        <div className="flex justify-center items-center mb-4">
          <UserPlus size={48} />
        </div>
        <CardTitle className="text-3xl font-semibold">Registro de Paciente</CardTitle>
        <CardDescription className="text-primary-foreground/80">Crea tu cuenta para agendar citas</CardDescription>
      </CardHeader>
      <CardContent className="p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="nombre"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre *</FormLabel>
                     <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <FormControl><Input placeholder="Ingrese su nombre" {...field} className="pl-10" /></FormControl>
                     </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="apellido"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Apellido *</FormLabel>
                     <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <FormControl><Input placeholder="Ingrese su apellido" {...field} className="pl-10" /></FormControl>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField
                    control={form.control}
                    name="dni"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>DNI *</FormLabel>
                        <div className="relative">
                            <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <FormControl><Input placeholder="12345678" {...field} className="pl-10" /></FormControl>
                        </div>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="telefono"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Teléfono</FormLabel>
                         <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <FormControl><Input placeholder="987654321" {...field} className="pl-10" /></FormControl>
                        </div>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Correo Electrónico *</FormLabel>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <FormControl><Input type="email" placeholder="ejemplo@correo.com" {...field} className="pl-10" /></FormControl>
                    </div>
                  <FormMessage />
                </FormItem>
              )}
            />
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Contraseña *</FormLabel>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <FormControl><Input type="password" placeholder="Mínimo 6 caracteres" {...field} className="pl-10" /></FormControl>
                        </div>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Confirmar Contraseña *</FormLabel>
                         <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <FormControl><Input type="password" placeholder="Repita la contraseña" {...field} className="pl-10" /></FormControl>
                        </div>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="dniAnverso"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>DNI - Anverso *</FormLabel>
                    <FormControl>
                      <Input type="file" {...form.register('dniAnverso')} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="dniReverso"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>DNI - Reverso *</FormLabel>
                    <FormControl>
                      <Input type="file" {...form.register('dniReverso')} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>


            <Button type="submit" className="w-full text-lg py-6 bg-gradient-to-r from-primary to-accent text-white" disabled={isLoading}>
              {isLoading ? <Loader2 className="animate-spin" /> : <UserPlus />}
              {isLoading ? "Registrando..." : "Registrarse"}
            </Button>
          </form>
        </Form>
      </CardContent>
      <CardContent className="mt-2 text-center">
        <p className="text-sm text-muted-foreground mb-3">¿Ya tienes cuenta?</p>
        <Button asChild variant="outline" className="w-full max-w-xs mx-auto">
          <Link href="/login">
            <LogIn className="mr-2 h-4 w-4" />
            Iniciar Sesión
          </Link>
        </Button>
         <Button asChild variant="link" className="mt-4 text-primary">
            <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al sitio web
            </Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export default RegisterForm;
