'use client';

import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { FEATURE_COLUMNS, FLOORPLANS, FLOORPLAN_IMAGES, GALLERY } from '@/data/property';

const noteStyle: React.CSSProperties = { textAlign: 'center', fontSize: 12, color: '#888', fontStyle: 'italic', fontFamily: 'var(--font-open-sans),sans-serif', maxWidth: 900, lineHeight: 1.6 };

export default function Features() {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(0); // image currently displayed (lags index during the fade)
  const [fading, setFading] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const [plan, setPlan] = useState(FLOORPLANS[0].id);
  const [thumbOffset, setThumbOffset] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback((i: number) => {
    const next = (i + GALLERY.length) % GALLERY.length;
    setIndex(next);
    setFading(true);
    window.setTimeout(() => { setShown(next); setFading(false); }, 180);
  }, []);

  const step = useCallback((dir: 1 | -1) => {
    const track = trackRef.current, vp = viewportRef.current;
    if (track && vp) {
      const max = track.scrollWidth - vp.offsetWidth;
      setThumbOffset((o) => Math.max(0, Math.min(o + dir * (vp.offsetWidth / 4), max)));
    }
    goTo(index + dir);
  }, [goTo, index]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false);
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightbox, step]);

  const current = GALLERY[shown];

  return (
    <section id="features" aria-labelledby="features-heading">
      <div className="features-container">
        <div className="feat-inner">
          <h2 className="section-header reveal" id="features-heading">Property Features</h2>
          <p className="section-sub reveal reveal-delay-1">Brand New Modern Townhomes Built for Rental Demand</p>

          {/* Photo gallery */}
          <div className="feat-gallery-section">
            <div className="feat-carousel reveal">
              <button type="button" className="feat-main-wrap" onClick={() => setLightbox(true)} aria-label="Enlarge image" style={{ display: 'block', width: '100%', padding: 0 }}>
                <img className={`features-img-main${fading ? ' fading' : ''}`} src={current.src} alt={current.alt} />
              </button>
              <div className="feat-thumbs-row">
                <button className="feat-thumb-arrow" onClick={() => step(-1)} aria-label="Previous image">←</button>
                <div className="feat-thumbs-viewport" ref={viewportRef}>
                  <div className="features-thumbs" ref={trackRef} style={{ transform: `translateX(-${thumbOffset}px)` }}>
                    {GALLERY.map((img, i) => (
                      <img
                        key={img.src}
                        className={`features-thumb${i === index ? ' active' : ''}`}
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        onClick={() => goTo(i)}
                      />
                    ))}
                  </div>
                </div>
                <button className="feat-thumb-arrow" onClick={() => step(1)} aria-label="Next image">→</button>
              </div>
            </div>

            <div className={`feat-lightbox${lightbox ? ' open' : ''}`} onClick={() => setLightbox(false)} role="dialog" aria-modal="true" aria-label="Enlarged property image">
              <button className="feat-lightbox-close" onClick={() => setLightbox(false)} aria-label="Close">×</button>
              {lightbox && <img src={current.src} alt={`${current.alt} (enlarged)`} onClick={(e) => e.stopPropagation()} />}
            </div>
          </div>
          <p style={{ ...noteStyle, margin: '0 auto 40px' }}>
            Interior renders are shown with decorative furniture for illustrative purposes only. Units are delivered with all appliances, curtains and flooring included, but do not include furniture such as beds, sofas, rugs or TVs. Finishes and fixtures depicted may vary from the final construction.
          </p>

          {/* Feature columns */}
          <div className="feat-columns-section reveal">
            <div className="feat-columns-grid">
              {FEATURE_COLUMNS.map((col) => (
                <div className="feat-col-card" key={col.title}>
                  <h4>{col.title}</h4>
                  <ul>
                    {col.items.map((item) => (
                      <li key={item}><span className="feat-check" aria-hidden="true">✓</span> {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Floor plans */}
          <div className="feat-floorplans-section reveal">
            <h3 className="feat-floorplans-heading">Unit Layouts</h3>
            <div className="fp-tab-btns" role="tablist">
              {FLOORPLANS.map((p) => (
                <button key={p.id} role="tab" aria-selected={plan === p.id} className={`fp-tab-btn${plan === p.id ? ' active' : ''}`} onClick={() => setPlan(p.id)}>
                  {p.label}
                </button>
              ))}
            </div>
            {FLOORPLANS.map((p) => (
              <div key={p.id} className={`fp-tab-panel${plan === p.id ? ' active' : ''}`} role="tabpanel">
                <div className="fp-images">
                  {FLOORPLAN_IMAGES.map((img) => (
                    <div className="fp-image-card" key={img.src}>
                      <img loading="lazy" src={img.src} alt={`${p.name} – ${img.label} Plan`} />
                      <div className="fp-image-label">{img.label}</div>
                    </div>
                  ))}
                </div>
                <div className="fp-specs">
                  {p.specs.map((s, i) => (
                    <Fragment key={s}>{i > 0 && <span className="fp-spec-dot">·</span>}<span>{s}</span></Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p style={{ ...noteStyle, margin: '20px auto 0' }}>
            Renders shown with decorative furniture for illustrative purposes only. Dimensions, layout and finishes may vary.
          </p>
        </div>
      </div>

      <div className="feat-callout-banner reveal">
        <div className="feat-callout-inner">
          <h4>Tenant-Ready Design: <span>The Only Rental Townhouse in the Core Area</span></h4>
          <p>Every unit delivered fully equipped and rent-ready from day one.</p>
          <p style={{ marginTop: 8 }}>
            Every detail optimized for rental demand: durable finishes, easy maintenance, modern aesthetics that attract quality military and university tenants. Walker&apos;s Landing is the only townhouse community in the entire Warner Robins core area providing rental housing.
          </p>
        </div>
      </div>
    </section>
  );
}
