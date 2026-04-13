'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Star } from 'lucide-react';
import { Service } from '@/types';
import { formatPrice, formatDuration } from '@/lib/utils';
import * as LucideIcons from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const IconComponent = (LucideIcons as any)[service.icon] || LucideIcons.Scissors;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group relative bg-surface border border-muted/10 rounded-lg p-6 md:p-8 transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20"
    >
      {service.isPopular && (
        <div className="absolute -top-3 right-4 bg-primary text-dark text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
          <Star size={12} fill="currentColor" />
          Popular
        </div>
      )}

      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
        <IconComponent className="text-primary" size={24} />
      </div>

      <h3 className="font-heading text-xl font-bold text-light mb-2">
        {service.name}
      </h3>

      <p className="text-muted text-sm leading-relaxed mb-5">
        {service.description}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-muted/10">
        <span className="text-primary font-heading text-xl font-bold">
          {formatPrice(service.price)}
        </span>
        <span className="text-muted text-sm flex items-center gap-1.5">
          <Clock size={14} />
          {formatDuration(service.duration)}
        </span>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
