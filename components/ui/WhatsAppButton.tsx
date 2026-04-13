'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition';

const WhatsAppButton: React.FC = () => {
  const { scrollY } = useScrollPosition();
  const isVisible = scrollY > 400;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          href="https://wa.me/6281234567890?text=Hi%20THE%20BLADE!%20I%27d%20like%20to%20book%20an%20appointment."
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 left-6 z-40 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:bg-green-600 transition-colors duration-300 group"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={24} className="text-white" />
          
          {/* Tooltip */}
          <span className="absolute left-full ml-3 whitespace-nowrap bg-dark text-light text-xs font-body px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg">
            Chat with us
          </span>

          {/* Pulse ring */}
          <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />
        </motion.a>
      )}
    </AnimatePresence>
  );
};

export default WhatsAppButton;
