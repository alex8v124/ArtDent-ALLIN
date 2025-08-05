import ConsultarCitaForm from '@/components/consultar-cita-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Consultar Estado de Cita - ArtDent',
  description: 'Verifique el estado de su cita dental utilizando su DNI o token de reserva.',
};

export default function ConsultarCitaPage() {
  return (
    <div className="py-12 md:py-16">
      <ConsultarCitaForm />
    </div>
  );
}
