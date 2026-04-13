'use client';

import { useState, useEffect, useCallback } from 'react';

interface ScrollPosition {
  scrollY: number;
  isScrolled: boolean;
  scrollDirection: 'up' | 'down';
}

export function useScrollPosition(): ScrollPosition {
  const [scrollY, setScrollY] = useState(0);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up');
  const isScrolled = scrollY > 80;

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    setScrollDirection(currentScrollY > lastScrollY ? 'down' : 'up');
    setLastScrollY(currentScrollY);
    setScrollY(currentScrollY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return { scrollY, isScrolled, scrollDirection };
}
