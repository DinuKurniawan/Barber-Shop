'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import { testimonials } from '@/data/testimonials';

const TestimonialsSection: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1);

  const total = testimonials.length;

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  const getVisibleIndices = (center: number): number[] => {
    const left = (center - 1 + total) % total;
    const right = (center + 1) % total;
    return [left, center, right];
  };

  const visibleIndices = getVisibleIndices(current);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        className={i < rating ? 'text-primary fill-primary' : 'text-muted/30'}
      />
    ));
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Testimonials"
          title="What Our Clients Say"
          description="Don't take our word for it — hear from the gentlemen who trust us with their look."
        />

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Desktop: 3 cards */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {visibleIndices.map((idx, cardPos) => {
              const testimonial = testimonials[idx];
              const isCenter = cardPos === 1;
              return (
                <motion.div
                  key={`${testimonial.id}-${cardPos}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: cardPos * 0.1 }}
                  className={`relative bg-dark border rounded-lg p-6 md:p-8 transition-all duration-300 ${
                    isCenter
                      ? 'border-primary/30 shadow-lg shadow-primary/5 scale-105'
                      : 'border-muted/10 opacity-80'
                  }`}
                >
                  <Quote
                    size={32}
                    className="text-primary/10 absolute top-4 right-4"
                  />
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center text-primary font-heading font-bold text-sm">
                      {getInitials(testimonial.name)}
                    </div>
                    <div>
                      <h4 className="text-light font-heading font-bold text-sm">
                        {testimonial.name}
                      </h4>
                      <div className="flex gap-0.5 mt-0.5">
                        {renderStars(testimonial.rating)}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted text-sm leading-relaxed mb-4 font-body">
                    &ldquo;{testimonial.comment}&rdquo;
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted/60 font-body">
                    <span className="text-primary/70">{testimonial.service}</span>
                    <span>{testimonial.date}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile: Single card carousel */}
          <div className="md:hidden relative overflow-hidden min-h-[260px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="bg-dark border border-muted/10 rounded-lg p-6"
              >
                <Quote size={28} className="text-primary/10 mb-3" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-heading font-bold text-xs">
                    {getInitials(testimonials[current].name)}
                  </div>
                  <div>
                    <h4 className="text-light font-heading font-bold text-sm">
                      {testimonials[current].name}
                    </h4>
                    <div className="flex gap-0.5 mt-0.5">
                      {renderStars(testimonials[current].rating)}
                    </div>
                  </div>
                </div>
                <p className="text-muted text-sm leading-relaxed mb-4 font-body">
                  &ldquo;{testimonials[current].comment}&rdquo;
                </p>
                <span className="text-primary/70 text-xs font-body">
                  {testimonials[current].service}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              suppressHydrationWarning
              className="w-10 h-10 rounded-full border border-muted/20 flex items-center justify-center text-muted hover:text-primary hover:border-primary/40 transition-all duration-300"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > current ? 1 : -1);
                    setCurrent(idx);
                  }}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  suppressHydrationWarning
                  className={`rounded-full transition-all duration-300 ${
                    idx === current
                      ? 'w-6 h-2 bg-primary'
                      : 'w-2 h-2 bg-muted/30 hover:bg-muted/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              suppressHydrationWarning
              className="w-10 h-10 rounded-full border border-muted/20 flex items-center justify-center text-muted hover:text-primary hover:border-primary/40 transition-all duration-300"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
