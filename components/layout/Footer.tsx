'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Share2, Video, ArrowUp, Phone, Mail, MapPin } from 'lucide-react';

const footerLinks = {
  services: [
    { label: 'Classic Haircut', href: '#services' },
    { label: 'Fade & Taper', href: '#services' },
    { label: 'Beard Trim', href: '#services' },
    { label: 'Hot Towel Shave', href: '#services' },
  ],
  company: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Team', href: '#team' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Testimonials', href: '#testimonials' },
  ],
  info: [
    { label: 'Book Appointment', href: '#booking' },
    { label: 'Location & Hours', href: '#location' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};

const socialLinks = [
  { icon: Camera, href: 'https://instagram.com/theblade.id', label: 'Instagram' },
  { icon: Share2, href: 'https://facebook.com/theblade.id', label: 'Facebook' },
  { icon: Video, href: 'https://youtube.com/@theblade.id', label: 'YouTube' },
];

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark border-t border-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 border-2 border-primary rounded-sm flex items-center justify-center">
                <span className="text-primary font-heading font-bold text-sm">B</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-light font-heading font-bold text-lg tracking-wider">
                  THE BLADE
                </span>
                <span className="text-primary text-[9px] tracking-[0.3em] uppercase font-body">
                  Barbershop
                </span>
              </div>
            </a>
            <p className="text-muted text-sm leading-relaxed mb-6 max-w-sm">
              Jakarta&apos;s premier barbershop since 2012. Where traditional craftsmanship meets modern style.
            </p>
            <div className="flex flex-col gap-2 text-sm text-muted">
              <a
                href="tel:+6281234567890"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Phone size={14} />
                +62 812-3456-7890
              </a>
              <a
                href="mailto:hello@theblade.id"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Mail size={14} />
                hello@theblade.id
              </a>
              <a
                href="#location"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <MapPin size={14} />
                Jl. Sudirman No. 88, Jakarta
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-light font-heading font-bold text-sm tracking-wider uppercase mb-4">
              Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted text-sm hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-light font-heading font-bold text-sm tracking-wider uppercase mb-4">
              Company
            </h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted text-sm hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-light font-heading font-bold text-sm tracking-wider uppercase mb-4">
              Information
            </h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.info.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted text-sm hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-muted/10 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm">
            © 2025 THE BLADE Barbershop. All rights reserved.
          </p>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-full border border-muted/20 flex items-center justify-center text-muted hover:text-primary hover:border-primary/40 transition-all duration-300"
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <motion.button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        suppressHydrationWarning
        className="fixed bottom-6 right-6 z-40 w-11 h-11 bg-primary text-dark rounded-full flex items-center justify-center shadow-lg shadow-primary/20 hover:bg-[#d4b55a] transition-colors duration-300"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowUp size={18} />
      </motion.button>
    </footer>
  );
};

export default Footer;
