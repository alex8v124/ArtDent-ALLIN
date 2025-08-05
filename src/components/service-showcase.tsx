"use client";

import React, { useState, useMemo } from 'react';
import { services } from '@/data/services';
import ServiceCard from './service-card';
import { motion } from 'framer-motion';
import { Input } from './ui/input';
import { Search } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      duration: 1,
    },
  },
};


const ServiceShowcase: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredServices = useMemo(() => {
    if (!searchTerm) {
      return services;
    }
    return services.filter(service =>
      service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.shortDescription.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);


  return (
    <section id="services" className="bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-12 max-w-lg mx-auto">
            <div className="relative">
                <Input 
                    type="text"
                    placeholder="Buscar servicios por nombre o descripción..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 py-6 text-base"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          key={searchTerm} // Re-trigger animation on search
        >
          {filteredServices.length > 0 ? (
            filteredServices.map((service) => (
              <motion.div key={service.id} variants={itemVariants}>
                <ServiceCard service={service} />
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-16">
                <p className="text-xl text-muted-foreground">No se encontraron servicios que coincidan con su búsqueda.</p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceShowcase;
