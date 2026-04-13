'use client';

import React from 'react';
import SectionTitle from '@/components/ui/SectionTitle';
import ServiceCard from '@/components/ui/ServiceCard';
import Button from '@/components/ui/Button';
import { services } from '@/data/services';

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="What We Offer"
          title="Our Services"
          description="From classic cuts to modern styles, our expert barbers deliver precision grooming tailored to your look."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="primary" size="lg" href="#booking">
            Book a Service
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
