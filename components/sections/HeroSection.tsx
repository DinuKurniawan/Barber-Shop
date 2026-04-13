'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Scissors, ChevronDown } from 'lucide-react';
import Button from '@/components/ui/Button';

const HeroSection: React.FC = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark"
    >
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark/95 to-surface/30" />

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 md:right-20 opacity-[0.03]">
        <Scissors size={400} strokeWidth={0.5} className="text-primary rotate-45" />
      </div>
      <div className="absolute bottom-20 left-10 md:left-20 opacity-[0.03]">
        <Scissors size={300} strokeWidth={0.5} className="text-primary -rotate-12" />
      </div>

      {/* Gold accent lines */}
      <div className="absolute top-0 left-1/4 w-px h-32 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
      <div className="absolute top-0 right-1/3 w-px h-48 bg-gradient-to-b from-transparent via-primary/10 to-transparent" />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-body font-semibold tracking-[0.15em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Est. 2012 · Jakarta
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-light mb-6 leading-[1.05]"
        >
          Look Sharp.
          <br />
          <span className="text-gradient">Feel Sharp.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="max-w-xl mx-auto text-muted text-base sm:text-lg md:text-xl leading-relaxed mb-10 font-body"
        >
          Premium grooming experience crafted by master barbers.
          Where tradition meets modern sophistication.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button variant="primary" size="lg" href="#booking">
            Book Appointment
          </Button>
          <Button variant="outline" size="lg" href="#gallery">
            See Our Work
          </Button>
        </motion.div>

        {/* Stats Row - visible on larger screens */}
        <motion.div
          variants={itemVariants}
          className="hidden sm:flex items-center justify-center gap-8 md:gap-12 mt-16 pt-8 border-t border-muted/10"
        >
          {[
            { value: '12+', label: 'Years' },
            { value: '5K+', label: 'Clients' },
            { value: '8', label: 'Barbers' },
            { value: '4.9', label: 'Rating' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-primary font-heading text-2xl md:text-3xl font-bold">
                {stat.value}
              </div>
              <div className="text-muted text-xs tracking-wider uppercase font-body mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted hover:text-primary transition-colors"
        aria-label="Scroll down"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase font-body">Scroll</span>
        <ChevronDown size={20} className="animate-bounce_slow" />
      </motion.a>
    </section>
  );
};

export default HeroSection;
