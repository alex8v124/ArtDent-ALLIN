import type { FAQItem } from '@/types';

export const faqs: FAQItem[] = [
  {
    id: 'faq-1',
    question: '¿Con qué frecuencia debo visitar al dentista para una revisión general?',
    answer: 'Recomendamos visitar al dentista para una revisión y limpieza cada seis meses. Sin embargo, su dentista puede sugerir un horario diferente según sus necesidades individuales de salud bucal.',
    category: 'Consultas Generales',
    serviceId: 'general-checkups',
  },
  {
    id: 'faq-2',
    question: '¿Cuáles son los signos de la enfermedad de las encías?',
    answer: 'Los signos comunes de la enfermedad de las encías incluyen encías rojas, hinchadas o sensibles, sangrado de encías al cepillarse o usar hilo dental, mal aliento persistente, encías retraídas y dientes flojos. Si nota alguno de estos síntomas, por favor programe una cita.',
    category: 'Consultas Generales',
  },
  {
    id: 'faq-3',
    question: '¿Aceptan seguro dental?',
    answer: 'Sí, aceptamos una amplia gama de planes de seguro dental. Por favor, contacte nuestra oficina con la información de su seguro y estaremos encantados de verificar su cobertura.',
    category: 'Pagos y Seguros',
  },
  {
    id: 'faq-4',
    question: '¿Qué debo hacer en una emergencia dental?',
    answer: 'Si tiene una emergencia dental, como un dolor de muelas intenso, un diente que se ha salido, o una mandíbula rota, por favor contacte nuestra oficina de inmediato. Ofrecemos servicios dentales de emergencia y le proporcionaremos orientación sobre cómo manejar la situación hasta que pueda ser atendido.',
    category: 'Citas y Reservas',
  },
  {
    id: 'faq-5',
    question: '¿Son seguras las radiografías dentales?',
    answer: 'Sí, las radiografías dentales son muy seguras. Utilizamos tecnología de radiografía digital, que reduce significativamente la exposición a la radiación en comparación con las radiografías de película tradicionales. Las radiografías son una herramienta de diagnóstico importante que nos ayuda a detectar problemas no visibles durante un examen regular.',
    category: 'Tratamientos Específicos',
    serviceId: 'general-checkups',
  },
  {
    id: 'faq-6',
    question: '¿Qué métodos de pago aceptan para las reservas online?',
    answer: 'Para las reservas en línea, utilizamos PayPal como nuestra plataforma de pago segura. Esto le permite pagar con su saldo de PayPal o con las principales tarjetas de crédito y débito.',
    category: 'Pagos y Seguros',
  },
  {
    id: 'faq-7',
    question: '¿Puedo cancelar o reprogramar mi cita reservada online?',
    answer: 'Según nuestros términos y condiciones actuales, las reservas realizadas y pagadas a través del sistema en línea no son reembolsables y no se pueden cancelar. Para reprogramaciones, por favor contacte a la clínica directamente con al menos 48 horas de anticipación para evaluar su caso.',
    category: 'Citas y Reservas',
  },
  {
    id: 'faq-8',
    question: '¿El blanqueamiento dental es adecuado para todos?',
    answer: 'El blanqueamiento dental es muy efectivo para la mayoría de las personas. Sin embargo, puede no ser adecuado si tiene encías sensibles, enfermedad periodontal o ciertas restauraciones dentales. Recomendamos una consulta previa para determinar si es el tratamiento adecuado para usted.',
    category: 'Tratamientos Específicos',
  },
  {
    id: 'faq-9',
    question: '¿Qué es un implante dental?',
    answer: 'Un implante dental es un poste de titanio que se coloca quirúrgicamente en el hueso maxilar para reemplazar la raíz de un diente perdido. Sirve como una base sólida y permanente para una corona, un puente o una dentadura postiza.',
    category: 'Tratamientos Específicos',
    serviceId: 'dental-implants',
  },
   {
    id: 'faq-10',
    question: '¿Necesito una referencia para ver a un especialista?',
    answer: 'No necesita una referencia para la mayoría de nuestros servicios, incluyendo ortodoncia o implantes. Puede reservar una consulta directamente. Si durante una revisión general detectamos un problema que requiere atención especializada, lo discutiremos con usted.',
    category: 'Consultas Generales',
  },
  {
    id: 'faq-11',
    question: '¿De qué material son los empastes de caries?',
    answer: 'Utilizamos principalmente empastes de composite del color del diente, que se adhieren químicamente a la estructura dental, proporcionando soporte y una apariencia natural. También son una opción libre de mercurio.',
    category: 'Tratamientos Específicos',
    serviceId: 'cavity-fillings',
  },
  {
    id: 'faq-12',
    question: '¿Duele el tratamiento de conducto?',
    answer: 'Con las técnicas y anestésicos modernos, el tratamiento de conducto no es más incómodo que hacerse un empaste. El objetivo del procedimiento es aliviar el dolor causado por la infección, no causarlo.',
    category: 'Tratamientos Específicos',
    serviceId: 'root-canal-therapy',
  },
  {
    id: 'faq-13',
    question: '¿Cuánto dura una corona dental?',
    answer: 'Con el cuidado adecuado, que incluye una buena higiene bucal y revisiones regulares, una corona dental puede durar entre 10 y 15 años, e incluso más. La longevidad depende de factores como los hábitos del paciente y el material de la corona.',
    category: 'Tratamientos Específicos',
    serviceId: 'dental-crowns',
  }
];
