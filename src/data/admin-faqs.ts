
import type { AdminFAQ } from '@/types';

export const adminFaqs: AdminFAQ[] = [
  {
    id: 'faq-admin-1',
    priority: 5,
    question: '¿Cuál es el costo de una consulta?',
    answer: 'El costo de una consulta dental puede variar dependiendo del tipo de servicio y del profesional. En general, una consulta inicial puede costar alrededor de S/ 50.00. Este costo generalmente incluye una evaluación general y recomendaciones iniciales de tratamiento. Para tratamientos específicos, como limpiezas profundas, empastes o procedimientos quirúrgicos, es posible que se apliquen tarifas adicionales.',
    serviceId: 'general-checkups',
    status: 'Activo',
    createdAt: '26/06/2025',
    updatedAt: '29/06/2025',
  },
  {
    id: 'faq-admin-2',
    priority: 4,
    question: '¿Qué cuidados debo tener después de una cirugía oral?',
    answer: 'Después de una cirugía oral es importante seguir las indicaciones del cirujano: aplicar hielo para reducir la inflamación, tomar los medicamentos prescritos, evitar enjuagues vigorosos las primeras 24 horas, no fumar, y mantener una dieta blanda. Es normal un poco de sangrado y molestias los primeros días.',
    serviceId: 'dental-implants', // Assuming surgery is related to implants
    status: 'Inactivo',
    createdAt: '26/06/2025',
    updatedAt: '29/06/2025',
  },
  {
    id: 'faq-admin-3',
    priority: 3,
    question: '¿Duele el tratamiento de ortodoncia?',
    answer: 'Es común sentir algo de molestia o presión después de que se ajustan los brackets, pero esto generalmente desaparece en unos pocos días. Los analgésicos de venta libre pueden ayudar a aliviar cualquier incomodidad. ¡Los resultados valen la pena!',
    serviceId: 'general-checkups', // Placeholder for Orthodontics service
    status: 'Inactivo',
    createdAt: '25/06/2025',
    updatedAt: '28/06/2025',
  },
   {
    id: 'faq-admin-4',
    priority: 2,
    question: '¿Cuánto dura un blanqueamiento dental?',
    answer: 'Los resultados de un blanqueamiento dental pueden durar de varios meses a un par de años, dependiendo de sus hábitos alimenticios y de higiene. Evitar alimentos y bebidas que manchan, como café, té y vino tinto, ayudará a mantener su sonrisa brillante por más tiempo.',
    serviceId: 'teeth-cleaning', // Placeholder for whitening service
    status: 'Activo',
    createdAt: '24/06/2025',
    updatedAt: '27/06/2025',
  },
];
