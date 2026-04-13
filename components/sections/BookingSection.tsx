'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle, Loader2, MessageCircle } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';
import { services } from '@/data/services';
import { team } from '@/data/team';
import { generateTimeSlots, getMinDate, formatPrice } from '@/lib/utils';
import { BookingFormData } from '@/types';

const bookingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z
    .string()
    .regex(
      /^(\+62|62|0)8[1-9][0-9]{6,10}$/,
      'Invalid Indonesian phone number'
    ),
  email: z.string().email('Invalid email address'),
  service: z.string().min(1, 'Please select a service'),
  barber: z.string().min(1, 'Please select a barber'),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a time'),
  notes: z.string().optional(),
});

const timeSlots = generateTimeSlots();

const BookingSection: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [minDate, setMinDate] = useState<string>('');

  useEffect(() => {
    setMinDate(getMinDate());
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      barber: '',
      service: '',
      date: '',
      time: '',
    },
  });

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);

    // Build WhatsApp message
    const selectedService = services.find((s) => s.id === data.service);
    const selectedBarber = team.find((t) => t.id === data.barber);
    const message = encodeURIComponent(
      `Hi THE BLADE! I'd like to book:\n\n` +
        `👤 Name: ${data.name}\n` +
        `📧 Email: ${data.email}\n` +
        `💈 Service: ${selectedService?.name || data.service}\n` +
        `👨‍💼 Barber: ${selectedBarber?.name || 'No preference'}\n` +
        `📅 Date: ${data.date}\n` +
        `🕐 Time: ${data.time}\n` +
        (data.notes ? `📝 Notes: ${data.notes}\n` : '') +
        `\nThank you!`
    );

    // Open WhatsApp after a short delay
    setTimeout(() => {
      window.open(`https://wa.me/6281234567890?text=${message}`, '_blank');
    }, 2000);

    // Reset after showing success
    setTimeout(() => {
      setIsSuccess(false);
      reset();
    }, 5000);
  };

  const inputBaseClass =
    'w-full bg-dark border rounded-lg px-4 py-3 text-body text-sm font-body placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300';

  return (
    <section id="booking" className="py-20 md:py-28 bg-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Reserve Your Spot"
          title="Book an Appointment"
          description="Choose your service, pick your barber, and secure your slot. We'll confirm via WhatsApp."
        />

        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-surface border border-primary/20 rounded-xl p-10 text-center"
            >
              <CheckCircle size={56} className="text-primary mx-auto mb-4" />
              <h3 className="font-heading text-2xl font-bold text-light mb-2">
                Booking Confirmed!
              </h3>
              <p className="text-muted font-body mb-4">
                We&apos;ll contact you via WhatsApp to finalize your appointment.
              </p>
              <div className="flex items-center justify-center gap-2 text-primary text-sm font-body">
                <MessageCircle size={16} />
                Redirecting to WhatsApp...
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              onSubmit={handleSubmit(onSubmit)}
              className="bg-surface border border-muted/10 rounded-xl p-6 md:p-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-body font-medium text-body mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    placeholder="John Doe"
                    suppressHydrationWarning
                    {...register('name')}
                    className={`${inputBaseClass} ${
                      errors.name ? 'border-red-500' : 'border-muted/10'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-400 text-xs mt-1 font-body">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-sm font-body font-medium text-body mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    placeholder="+628123456789"
                    suppressHydrationWarning
                    {...register('phone')}
                    className={`${inputBaseClass} ${
                      errors.phone ? 'border-red-500' : 'border-muted/10'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-red-400 text-xs mt-1 font-body">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-sm font-body font-medium text-body mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    placeholder="john@example.com"
                    suppressHydrationWarning
                    {...register('email')}
                    className={`${inputBaseClass} ${
                      errors.email ? 'border-red-500' : 'border-muted/10'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1 font-body">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Service */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-sm font-body font-medium text-body mb-1.5"
                  >
                    Service *
                  </label>
                  <select
                    id="booking-service"
                    suppressHydrationWarning
                    {...register('service')}
                    className={`${inputBaseClass} ${
                      errors.service ? 'border-red-500' : 'border-muted/10'
                    }`}
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {formatPrice(s.price)}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="text-red-400 text-xs mt-1 font-body">
                      {errors.service.message}
                    </p>
                  )}
                </div>

                {/* Barber */}
                <div>
                  <label
                    htmlFor="booking-barber"
                    className="block text-sm font-body font-medium text-body mb-1.5"
                  >
                    Preferred Barber *
                  </label>
                  <select
                    id="booking-barber"
                    suppressHydrationWarning
                    {...register('barber')}
                    className={`${inputBaseClass} ${
                      errors.barber ? 'border-red-500' : 'border-muted/10'
                    }`}
                  >
                    <option value="">Select a barber</option>
                    <option value="no-preference">No preference</option>
                    {team.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} — {t.role}
                      </option>
                    ))}
                  </select>
                  {errors.barber && (
                    <p className="text-red-400 text-xs mt-1 font-body">
                      {errors.barber.message}
                    </p>
                  )}
                </div>

                {/* Date */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-body font-medium text-body mb-1.5"
                  >
                    Date *
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={minDate}
                    suppressHydrationWarning
                    {...register('date')}
                    className={`${inputBaseClass} ${
                      errors.date ? 'border-red-500' : 'border-muted/10'
                    }`}
                  />
                  {errors.date && (
                    <p className="text-red-400 text-xs mt-1 font-body">
                      {errors.date.message}
                    </p>
                  )}
                </div>

                {/* Time */}
                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-sm font-body font-medium text-body mb-1.5"
                  >
                    Time *
                  </label>
                  <select
                    id="booking-time"
                    suppressHydrationWarning
                    {...register('time')}
                    className={`${inputBaseClass} ${
                      errors.time ? 'border-red-500' : 'border-muted/10'
                    }`}
                  >
                    <option value="">Select a time</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.time && (
                    <p className="text-red-400 text-xs mt-1 font-body">
                      {errors.time.message}
                    </p>
                  )}
                </div>

                {/* Notes */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-body font-medium text-body mb-1.5"
                  >
                    Additional Notes{' '}
                    <span className="text-muted/50">(optional)</span>
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    placeholder="Any specific requests or preferences..."
                    suppressHydrationWarning
                    {...register('notes')}
                    className={`${inputBaseClass} border-muted/10 resize-none`}
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="mt-8 text-center">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                  className="min-w-[200px]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin mr-2" />
                      Booking...
                    </>
                  ) : (
                    <>
                      <Send size={16} className="mr-2" />
                      Confirm Booking
                    </>
                  )}
                </Button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default BookingSection;
