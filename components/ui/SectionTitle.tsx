'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  label?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  label,
  title,
  description,
  align = 'center',
  light = false,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}
    >
      {label && (
        <span className="inline-block mb-3 text-sm font-semibold tracking-[0.2em] uppercase text-primary font-body">
          {label}
        </span>
      )}
      <h2
        className={`font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight ${
          light ? 'text-dark' : 'text-light'
        }`}
      >
        {title}
      </h2>
      <div
        className={`mx-auto h-[2px] w-16 bg-primary mb-6 shimmer-line ${
          align === 'left' ? 'mx-0' : ''
        }`}
      />
      {description && (
        <p
          className={`max-w-2xl text-base md:text-lg leading-relaxed ${
            align === 'center' ? 'mx-auto' : ''
          } ${light ? 'text-dark/70' : 'text-muted'}`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SectionTitle;
