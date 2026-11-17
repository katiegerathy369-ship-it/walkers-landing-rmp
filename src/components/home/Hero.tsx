import Link from 'next/link';

export default function Hero() {
  return (
    <section id="home" aria-label="Hero">
      <div className="hero-overlay" aria-hidden="true"></div>
      <div className="hero-content">
        <h1 className="hero-headline">Build a Professionally Managed US Property Portfolio</h1>
        <p className="hero-location">Walker's Landing · Warner Robins, Georgia</p>
        <p className="hero-desc">159 brand-new townhomes minutes from Robins Air Force Base.</p>
        <p className="hero-price">From US$240,000</p>
        <div className="hero-btns">
          <Link href="/construction-updates" className="btn-primary-gold">► Watch September 2026 Construction Update</Link>
          {' '}
          <a href="#contact" className="btn-outline-white">Download Investor Pack</a>
          {' '}
          <a href="#features" className="btn-outline-white">View Current Availability</a>
        </div>
      </div>
      <a href="#construction" className="scroll-indicator" aria-label="Scroll to construction proof">↓</a>
    </section>
  );
}
