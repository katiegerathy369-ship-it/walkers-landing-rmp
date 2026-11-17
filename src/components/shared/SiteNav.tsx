'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type Page = 'home' | 'why' | 'updates' | 'legal';

/** On the home page sections are in-page anchors; elsewhere they link back to the home page. */
const SECTIONS = [
  { id: 'features', label: 'Property Features' },
  { id: 'calculator', label: 'Investment Returns' },
  { id: 'location', label: 'Location' },
  { id: 'contact', label: 'Contact' },
];

export default function SiteNav({ page }: { page: Page }) {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const isHome = page === 'home';
  const href = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  // Lock scroll while the mobile menu is open; close on Escape
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); };
  }, [open]);

  // Scroll-spy for the home page
  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight / 3;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && mid >= el.offsetTop && mid < el.offsetTop + el.offsetHeight) { setActiveSection(s.id); return; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const close = () => setOpen(false);
  const SectionLink = ({ id, label, className }: { id: string; label: string; className?: string }) =>
    isHome
      ? <a href={href(id)} className={className} onClick={close}>{label}</a>
      : <Link href={href(id)} className={className} onClick={close}>{label}</Link>;

  return (
    <>
      <nav className={`mobile-nav${open ? ' open' : ''}`} id="mobileNav" aria-label="Mobile navigation">
        {isHome && <button className="mobile-close" aria-label="Close menu" onClick={close}>✕</button>}
        {isHome
          ? <Link href="/why-choose-us" className="mobile-nav-link" onClick={close}>Why Choose Us</Link>
          : <Link href="/" onClick={close}>Home</Link>}
        <SectionLink id="features" label="Property Features" className={isHome ? 'mobile-nav-link' : undefined} />
        <Link href="/construction-updates" className={[isHome && 'mobile-nav-link', page === 'updates' && 'active'].filter(Boolean).join(' ') || undefined} onClick={close}>
          Construction Updates
        </Link>
        {SECTIONS.slice(1).map((s) => <SectionLink key={s.id} {...s} className={isHome ? 'mobile-nav-link' : undefined} />)}
        <SectionLink id="contact" label="Enquire Now" className="mobile-cta" />
      </nav>

      <header id="navbar" role="banner">
        <div className="nav-container">
          <div className="nav-left-group">
            {isHome
              ? <a href="#home" className="nav-logo" aria-label="Austplan Group, Walker's Landing home"><img src="/images/logos/austplan-logo.png" alt="Austplan Group" /></a>
              : <Link href="/" className="nav-logo" aria-label="Austplan Group, Walker's Landing home"><img src="/images/logos/austplan-logo.png" alt="Austplan Group" /></Link>}
            <Link href="/why-choose-us" className={`nav-cta-why${page === 'why' ? ' active' : ''}`}>Why Choose Us</Link>
          </div>

          <nav className="nav-links" aria-label="Main navigation">
            <SectionLink id="features" label="Property Features" className={activeSection === 'features' ? 'active' : undefined} />
            <Link href="/construction-updates" className={page === 'updates' ? 'active' : undefined}>Construction Updates</Link>
            {SECTIONS.slice(1).map((s) => (
              <SectionLink key={s.id} {...s} className={activeSection === s.id ? 'active' : undefined} />
            ))}
          </nav>

          <div className="nav-right-group">
            <SectionLink id="contact" label="Enquire Now" className="nav-cta" />
            {isHome && (
              <a href="#home" className="nav-logo-ww" aria-label="Wind & Water Homes">
                <img src="/images/logos/wind-water-homes-logo.png" alt="Wind & Water Homes" style={{ height: 50, width: 'auto' }} />
              </a>
            )}
            <button
              className={`hamburger${open ? ' open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobileNav"
              onClick={() => setOpen((v) => !v)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
