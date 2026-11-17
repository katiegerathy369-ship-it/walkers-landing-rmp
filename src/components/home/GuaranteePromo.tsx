'use client';

import { useEffect, useState } from 'react';
import NetlifyForm from '@/components/shared/NetlifyForm';

const inputStyle: React.CSSProperties = { width: '100%', padding: 14, border: '2px solid #E8E8E8', borderRadius: 4, fontSize: 16, marginBottom: 12 };
const SEEN_KEY = 'wl_exit_popup_seen';

/**
 * Two promos for the 6% rental guarantee:
 * - a slim banner that slides in under the navbar after 600px of scroll (dismissible)
 * - an exit-intent popup (desktop: cursor leaves through the top of the window), once per session
 */
export default function GuaranteePromo() {
  const [bannerVisible, setBannerVisible] = useState(false);
  const [bannerClosed, setBannerClosed] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  useEffect(() => {
    if (bannerClosed) return;
    const onScroll = () => setBannerVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [bannerClosed]);

  useEffect(() => {
    const onLeave = (e: MouseEvent) => {
      if (e.clientY >= 0) return;
      try { if (sessionStorage.getItem(SEEN_KEY)) return; sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* storage blocked */ }
      setPopupOpen(true);
    };
    document.addEventListener('mouseleave', onLeave);
    return () => document.removeEventListener('mouseleave', onLeave);
  }, []);

  useEffect(() => {
    if (!popupOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPopupOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [popupOpen]);

  const shown = bannerVisible && !bannerClosed;

  return (
    <>
      <div
        id="guaranteeBanner"
        aria-hidden={!shown}
        style={{ position: 'fixed', top: 80, left: 0, right: 0, background: 'linear-gradient(90deg, #2C4C6B 0%, #3C5C7B 100%)', padding: '10px 20px', zIndex: 999, boxShadow: '0 4px 12px rgba(0,0,0,0.15)', transform: shown ? 'translateY(0)' : 'translateY(-100%)', opacity: shown ? 1 : 0, pointerEvents: shown ? 'auto' : 'none', transition: 'transform 0.4s ease, opacity 0.4s ease' }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ flex: 1, minWidth: 200, display: 'flex', alignItems: 'center', gap: 16 }}>
            <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: 'white' }}>🔒 6% Rental Guarantee for 3 Years</p>
            <p className="banner-sub" style={{ margin: 0, fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>Minimum 6% net, paid monthly. Terms apply.</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button onClick={() => setPopupOpen(true)} tabIndex={shown ? 0 : -1} style={{ background: '#C4A77D', color: '#2C4C6B', padding: '8px 24px', border: 'none', borderRadius: 4, fontSize: 14, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap' }}>
              Learn More →
            </button>
            <button onClick={() => setBannerClosed(true)} tabIndex={shown ? 0 : -1} aria-label="Dismiss banner" style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', fontSize: 20, cursor: 'pointer', padding: '0 4px', lineHeight: 1 }}>×</button>
          </div>
        </div>
      </div>

      {popupOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="popup-heading" onClick={() => setPopupOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'white', maxWidth: 600, width: '100%', borderRadius: 12, padding: 40, position: 'relative' }}>
            <button onClick={() => setPopupOpen(false)} aria-label="Close" style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', fontSize: 32, cursor: 'pointer', color: '#999' }}>×</button>
            <h2 id="popup-heading" style={{ fontSize: 28, color: '#2C4C6B', margin: '0 0 12px 0' }}>Before you go</h2>
            <div style={{ background: '#C4A77D', padding: 16, borderRadius: 8, marginBottom: 24 }}>
              <p style={{ margin: 0, fontSize: 18, fontWeight: 600, color: 'white', textAlign: 'center' }}>🔒 6% Rental Guarantee for 3 Years</p>
            </div>
            <p style={{ fontSize: 16, color: '#666', lineHeight: 1.6, marginBottom: 24 }}>
              Walker's Landing comes with a minimum 6% net rental return, paid monthly for your first 3 years, under Austplan's Rental Guarantee Agreement. Leave your details and we'll send the full terms and current availability.
            </p>
            <NetlifyForm
              name="guarantee-popup"
              id="popupForm"
              success={<p style={{ fontSize: 18, fontWeight: 600, color: '#2C4C6B', padding: '10px 0' }}>Thank you. The guarantee details are on their way to your inbox.</p>}
            >
              <input type="text" name="name" placeholder="First Name" required style={inputStyle} autoFocus />
              <input type="email" name="email" placeholder="Enter your email" required style={inputStyle} />
              <button type="submit" style={{ width: '100%', background: '#2C4C6B', color: 'white', padding: 16, border: 'none', borderRadius: 4, fontSize: 18, fontWeight: 600, cursor: 'pointer' }}>Send Me the Guarantee Details</button>
            </NetlifyForm>
            <p style={{ fontSize: 10, color: '#999', marginTop: 16, textAlign: 'center' }}>No spam. Unsubscribe anytime. The guarantee is subject to the Rental Guarantee Agreement.</p>
          </div>
        </div>
      )}
    </>
  );
}
