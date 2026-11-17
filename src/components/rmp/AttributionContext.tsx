'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { readAttribution, type Attribution } from '@/lib/attribution';
import { trackEvent } from '@/lib/forms';

const Ctx = createContext<Attribution | null>(null);
export const useAttribution = () => useContext(Ctx);

/** Reads campaign attribution once on load, and tracks clicks on any [data-cta] element. */
export default function AttributionProvider({ children }: { children: React.ReactNode }) {
  const [attr, setAttr] = useState<Attribution | null>(null);

  useEffect(() => {
    const a = readAttribution();
    setAttr(a);
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    try { w.gtag?.('set', 'user_properties', { rmp_channel: a.channel }); } catch { /* ignore */ }

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-cta]');
      if (el) trackEvent('cta_click', { cta: el.dataset.cta, partner: 'RMP' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return <Ctx.Provider value={attr}>{children}</Ctx.Provider>;
}

/** Hero badge: shows "Referred by <agent>" when the link carries ?agent=. */
export function PresentedBadge() {
  const attr = useAttribution();
  if (attr?.agent) {
    return <p className="presented">★ Referred by {attr.agent.replace(/[-_+]/g, ' ')} · Rob Mehta × Austplan Group</p>;
  }
  return (
    <p className="presented">
      ★ Presented by <span className="notranslate" translate="no">Rob Mehta</span> × Austplan Group
    </p>
  );
}
