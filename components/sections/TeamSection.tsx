'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import { team } from '@/data/team';

const TeamSection: React.FC = () => {
  return (
    <section id="team" className="py-20 md:py-28 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Meet The Crew"
          title="Our Barbers"
          description="Skilled artisans with years of experience, each bringing their unique style and expertise to every cut."
        />

        {/* Desktop Grid / Mobile Horizontal Scroll */}
        <div className="flex lg:grid lg:grid-cols-4 gap-6 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 hide-scrollbar snap-x snap-mandatory">
          {team.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex-shrink-0 w-[280px] sm:w-[300px] lg:w-auto snap-center"
            >
              {/* Photo */}
              <div className="relative rounded-lg overflow-hidden aspect-[3/4] mb-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                {/* Instagram Button */}
                {member.instagram && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <a
                      href={`https://instagram.com/${member.instagram.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-primary text-dark flex items-center justify-center hover:bg-[#d4b55a] transform scale-75 group-hover:scale-100 transition duration-300"
                      aria-label={`${member.name} Instagram`}
                    >
                      <Camera size={20} />
                    </a>
                  </div>
                )}

                {/* Experience Badge */}
                <div className="absolute top-3 right-3 bg-dark/80 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1 rounded-full font-body">
                  {member.experience}yr exp
                </div>
              </div>

              {/* Info */}
              <div className="px-1">
                <h3 className="font-heading text-lg font-bold text-light mb-0.5">
                  {member.name}
                </h3>
                <p className="text-primary text-sm font-body font-medium mb-2">
                  {member.role}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {member.specialization.map((spec) => (
                    <span
                      key={spec}
                      className="text-[11px] font-body text-muted bg-surface px-2.5 py-1 rounded-full"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
