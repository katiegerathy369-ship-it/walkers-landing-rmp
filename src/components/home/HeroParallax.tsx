'use client';

import { useEffect } from 'react';

/** Subtle background parallax on the home hero (#home). Disabled for reduced-motion users. */
export default function HeroParallax() {
  useEffect(() => {
    const hero = document.getElementById('home');
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onScroll = () => {
      if (window.scrollY < window.innerHeight) hero.style.backgroundPositionY = `${window.scrollY * 0.4}px`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return null;
}
