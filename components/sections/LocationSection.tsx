'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Camera,
} from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import { getTodayDayIndex } from '@/lib/utils';

interface HoursEntry {
  day: string;
  hours: string;
  dayIndex: number[];
}

const operatingHours: HoursEntry[] = [
  { day: 'Monday - Friday', hours: '09:00 - 20:00', dayIndex: [1, 2, 3, 4, 5] },
  { day: 'Saturday', hours: '08:00 - 20:00', dayIndex: [6] },
  { day: 'Sunday', hours: '09:00 - 17:00', dayIndex: [0] },
  { day: 'Public Holiday', hours: 'Closed', dayIndex: [] },
];

const LocationSection: React.FC = () => {
  const [todayIndex, setTodayIndex] = useState<number | null>(null);

  useEffect(() => {
    setTodayIndex(getTodayDayIndex());
  }, []);

  return (
    <section id="location" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Find Us"
          title="Location & Hours"
          description="Visit us in the heart of Jakarta. Walk-ins welcome, but appointments are recommended."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="rounded-xl overflow-hidden border border-muted/10 aspect-[4/3] lg:aspect-auto lg:min-h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8434!3d-6.2088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMzEuNyJTIDEwNsKwNTAnMzYuMiJF!5e0!3m2!1sen!2sid!4v1710000000000!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '300px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="THE BLADE Barbershop Location"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            {/* Address */}
            <div className="bg-dark border border-muted/10 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={20} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-light font-heading font-bold text-sm mb-1">
                    Address
                  </h4>
                  <p className="text-muted text-sm font-body leading-relaxed">
                    Jl. Sudirman No. 88, Karet Tengsin,
                    <br />
                    Tanah Abang, Jakarta Selatan,
                    <br />
                    DKI Jakarta 12190
                  </p>
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="bg-dark border border-muted/10 rounded-xl p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock size={20} className="text-primary" />
                </div>
                <h4 className="text-light font-heading font-bold text-sm pt-2">
                  Operating Hours
                </h4>
              </div>
              <div className="space-y-2 ml-14">
                {operatingHours.map((entry) => {
                  const isToday =
                    todayIndex !== null && entry.dayIndex.includes(todayIndex);
                  return (
                    <div
                      key={entry.day}
                      className={`flex items-center justify-between py-2 px-3 rounded-lg text-sm font-body transition-colors ${
                        isToday
                          ? 'bg-primary/10 text-primary'
                          : 'text-muted'
                      }`}
                    >
                      <span className={isToday ? 'font-semibold' : ''}>
                        {entry.day}
                        {isToday && (
                          <span className="ml-2 text-[10px] bg-primary text-dark px-2 py-0.5 rounded-full font-bold uppercase">
                            Today
                          </span>
                        )}
                      </span>
                      <span
                        className={`${
                          entry.hours === 'Closed'
                            ? 'text-red-400'
                            : isToday
                            ? 'font-semibold'
                            : ''
                        }`}
                      >
                        {entry.hours}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Contact Links */}
            <div className="bg-dark border border-muted/10 rounded-xl p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:+6281234567890"
                  className="flex items-center gap-3 text-muted hover:text-primary transition-colors text-sm font-body group p-2 rounded-lg hover:bg-primary/5"
                >
                  <Phone
                    size={18}
                    className="group-hover:text-primary transition-colors"
                  />
                  +62 812-3456-7890
                </a>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted hover:text-primary transition-colors text-sm font-body group p-2 rounded-lg hover:bg-primary/5"
                >
                  <MessageCircle
                    size={18}
                    className="group-hover:text-primary transition-colors"
                  />
                  WhatsApp Us
                </a>
                <a
                  href="mailto:hello@theblade.id"
                  className="flex items-center gap-3 text-muted hover:text-primary transition-colors text-sm font-body group p-2 rounded-lg hover:bg-primary/5"
                >
                  <Mail
                    size={18}
                    className="group-hover:text-primary transition-colors"
                  />
                  hello@theblade.id
                </a>
                <a
                  href="https://instagram.com/theblade.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted hover:text-primary transition-colors text-sm font-body group p-2 rounded-lg hover:bg-primary/5"
                >
                  <Camera
                    size={18}
                    className="group-hover:text-primary transition-colors"
                  />
                  @theblade.id
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
