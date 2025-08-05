"use client";

import React, { useState, useMemo } from 'react';
import { faqs } from '@/data/faqs';
import { services } from '@/data/services';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { motion } from 'framer-motion';
import { Input } from './ui/input';
import { Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};

const InteractiveFAQ: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedService, setSelectedService] = useState('all');

  const categories = useMemo(() => {
    const uniqueCategories = new Set(faqs.map(faq => faq.category));
    return ['all', ...Array.from(uniqueCategories)];
  }, []);

  const serviceOptions = useMemo(() => {
      return ['all', ...services.map(s => ({ id: s.id, title: s.title }))];
  }, []);

  const filteredFaqs = useMemo(() => {
    let faqsToFilter = faqs;

    if (selectedCategory !== 'all') {
      faqsToFilter = faqsToFilter.filter(faq => faq.category === selectedCategory);
    }

    if (selectedService !== 'all') {
      faqsToFilter = faqsToFilter.filter(faq => faq.serviceId === selectedService);
    }
    
    if (searchTerm) {
      faqsToFilter = faqsToFilter.filter(faq =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return faqsToFilter;
  }, [searchTerm, selectedCategory, selectedService]);

  return (
    <section id="faq">
      <div className="container mx-auto px-4">
        <div className="w-full max-w-4xl mx-auto">
          <div className="mb-12 flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <Input 
                type="text"
                placeholder="Buscar en preguntas frecuentes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-6 text-base h-12"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
             <Select onValueChange={setSelectedCategory} defaultValue="all">
                <SelectTrigger className="w-full md:w-[240px] h-12">
                    <SelectValue placeholder="Filtrar por categoría" />
                </SelectTrigger>
                <SelectContent>
                    {categories.map((category) => (
                        <SelectItem key={category} value={category} className="capitalize">
                            {category === 'all' ? 'Todas las categorías' : category}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <Select onValueChange={setSelectedService} defaultValue="all">
                <SelectTrigger className="w-full md:w-[240px] h-12">
                    <SelectValue placeholder="Filtrar por servicio" />
                </SelectTrigger>
                <SelectContent>
                    {serviceOptions.map((service) => (
                        typeof service === 'string' ? (
                             <SelectItem key={service} value={service} className="capitalize">
                                Todos los servicios
                            </SelectItem>
                        ) : (
                            <SelectItem key={service.id} value={service.id} className="capitalize">
                                {service.title}
                            </SelectItem>
                        )
                    ))}
                </SelectContent>
            </Select>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            key={`${searchTerm}-${selectedCategory}-${selectedService}`} // Re-trigger animation on filter change
          >
            {filteredFaqs.length > 0 ? (
              <Accordion type="single" collapsible className="space-y-3">
                {filteredFaqs.map((faqItem) => (
                  <motion.div
                    key={faqItem.id}
                    variants={itemVariants}
                    whileHover={{ y: -5, boxShadow: "0px 10px 30px -5px rgba(0, 0, 0, 0.1)" }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <AccordionItem value={faqItem.id} className="border-b-0 mb-2 rounded-lg shadow-sm bg-card overflow-hidden">
                      <AccordionTrigger className="p-6 text-left font-medium text-lg hover:bg-accent/10 transition-colors focus:bg-accent/20">
                        <span className="flex-1">{faqItem.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="p-6 pt-0 text-muted-foreground leading-relaxed">
                        {faqItem.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
            ) : (
                <div className="text-center py-16">
                    <p className="text-xl text-muted-foreground">No se encontraron preguntas que coincidan con su búsqueda.</p>
                </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveFAQ;
