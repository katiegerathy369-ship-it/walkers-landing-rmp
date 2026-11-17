'use client';

import { useState } from 'react';

export type FaqEntry = { q: string; a: React.ReactNode };

/** Single-open accordion matching the original `.faq-item` markup and styles. */
export default function FaqAccordion({ items }: { items: FaqEntry[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      {items.map((item, i) => (
        <div className={`faq-item${open === i ? ' open' : ''}`} key={item.q}>
          <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {item.q} <span className="faq-arrow" aria-hidden="true">▼</span>
          </button>
          <div className="faq-a" role="region">{item.a}</div>
        </div>
      ))}
    </>
  );
}
