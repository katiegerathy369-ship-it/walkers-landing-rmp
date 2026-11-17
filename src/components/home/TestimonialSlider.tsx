'use client';

import { Children, useCallback, useEffect, useRef, useState } from 'react';

/** Auto-rotating slider (6s), pauses on hover. Children are the `.testimonial-slide` elements. */
export default function TestimonialSlider({ children }: { children: React.ReactNode }) {
  const slides = Children.toArray(children);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number>();

  const restart = useCallback(() => {
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
  }, [slides.length]);

  useEffect(() => {
    if (paused) { window.clearInterval(timer.current); return; }
    restart();
    return () => window.clearInterval(timer.current);
  }, [paused, restart]);

  return (
    <div className="testimonial-slider reveal" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="testimonial-track" style={{ transform: `translateX(-${current * 100}%)` }}>{slides}</div>
      <div className="testimonial-dots" role="tablist" aria-label="Testimonial navigation">
        {slides.map((_, i) => (
          <button key={i} className={`dot${i === current ? ' active' : ''}`} role="tab" aria-selected={i === current} aria-label={`Testimonial ${i + 1}`} onClick={() => { setCurrent(i); restart(); }} />
        ))}
      </div>
    </div>
  );
}
