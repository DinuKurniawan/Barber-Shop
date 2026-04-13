'use client';

import React, { useRef } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { Award, Users, Calendar } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import { useEffect } from 'react';

interface StatProps {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
}

const AnimatedStat: React.FC<StatProps & { inView: boolean }> = ({
  icon,
  value,
  suffix,
  label,
  inView,
}) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const [displayValue, setDisplayValue] = React.useState(0);

  useEffect(() => {
    if (inView) {
      const controls = animate(count, value, {
        duration: 2,
        ease: 'easeOut',
      });
      const unsubscribe = rounded.on('change', (v) => setDisplayValue(v));
      return () => {
        controls.stop();
        unsubscribe();
      };
    }
  }, [inView, count, rounded, value]);

  return (
    <div className="text-center">
      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 text-primary">
        {icon}
      </div>
      <div className="text-primary font-heading text-3xl md:text-4xl font-bold">
        {displayValue.toLocaleString()}
        {suffix}
      </div>
      <div className="text-muted text-sm font-body mt-1">{label}</div>
    </div>
  );
};

const AboutSection: React.FC = () => {
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-100px' });

  const stats: StatProps[] = [
    { icon: <Calendar size={24} />, value: 12, suffix: '+', label: 'Years Experience' },
    { icon: <Users size={24} />, value: 5000, suffix: '+', label: 'Happy Clients' },
    { icon: <Award size={24} />, value: 8, suffix: '', label: 'Expert Barbers' },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Side */}
          <div>
            <SectionTitle
              label="Our Story"
              title="Crafting Confidence Since 2012"
              align="left"
            />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 text-muted text-base leading-relaxed"
            >
              <p>
                Born in the heart of Jakarta, THE BLADE was founded with a singular vision:
                to create a space where every man walks out feeling like the best version of
                himself. What started as a single-chair operation has grown into Jakarta&apos;s
                most trusted grooming destination.
              </p>
              <p>
                Our master barbers combine traditional techniques passed down through
                generations with cutting-edge styles that define modern masculinity. Every
                cut, every shave, every detail is executed with precision and care.
              </p>
              <p>
                Step into THE BLADE and experience more than a haircut — experience a
                transformation. From the moment you sit in our chair to the final brush-off,
                you&apos;re in the hands of artisans who take pride in their craft.
              </p>
            </motion.div>
          </div>

          {/* Image / Visual Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-lg overflow-hidden aspect-[4/5]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?w=600&h=600&fit=crop"
                alt="THE BLADE Barbershop interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-6 -left-6 md:-left-8 bg-dark border border-primary/20 rounded-lg p-5 shadow-xl"
            >
              <div className="text-primary font-heading text-3xl font-bold">4.9★</div>
              <div className="text-muted text-sm font-body">Google Reviews</div>
              <div className="text-primary/60 text-xs font-body mt-1">500+ reviews</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-3 gap-8 mt-20 pt-12 border-t border-muted/10"
        >
          {stats.map((stat) => (
            <AnimatedStat key={stat.label} {...stat} inView={statsInView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
