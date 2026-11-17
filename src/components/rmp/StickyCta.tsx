'use client';

import { useEffect, useState } from 'react';

/** Mobile-only bar that appears once the hero form has scrolled out of view. */
export default function StickyCta({ whatsappHref }: { whatsappHref: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const form = document.getElementById('enquire');
      setShow(!!form && form.getBoundingClientRect().bottom < 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className={`sticky-cta${show ? ' show' : ''}`}>
      <a href="#enquire" className="btn btn-navy" data-cta="sticky">Get Investor Pack</a>
      <a href={whatsappHref} target="_blank" rel="noopener" className="btn btn-gold" data-cta="sticky-whatsapp">WhatsApp</a>
    </div>
  );
}
