'use client';

import { useState } from 'react';

const TABS = [
  { label: '🏗️ Active Construction', text: "Walker's Landing is actively being built. Streets, curb & gutter, drainage and utilities are in, building pads are graded, and concrete foundation slabs are the next stage, followed by vertical framing. See the Construction Progress section for the latest site photos." },
  { label: '🎨 Virtual Renderings', text: "Explore photorealistic 3D renders of Walker's Landing interiors, floorplans, and streetscapes before construction completes." },
  { label: '🏡 159 Townhomes', text: "Choose from middle units at $240K or corner units at $245K, all designed for maximum rental yield in Warner Robins' high-demand market." },
];

export default function VideoSection() {
  const [tab, setTab] = useState(0);
  return (
    <section id="video-section" aria-labelledby="video-heading">
      <div className="video-container">
        <h2 className="section-header section-header-white reveal" id="video-heading">See Walker's Landing Come to Life</h2>
        <p className="section-sub section-sub-gold reveal reveal-delay-1">Currently under construction. Virtual renderings below</p>
        <div className="video-grid reveal">
          <div className="video-block">
            <p className="video-block-label">Construction Timelapse</p>
            <div className="video-wrapper">
              <video controls playsInline preload="metadata" poster="/images/construction/08-road-base-and-building-pads.jpeg" title="Walker's Landing Construction Timelapse">
                <source src="/videos/construction-timelapse.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
          <div className="video-block">
            <p className="video-block-label">Virtual Walkthrough</p>
            <div className="video-wrapper">
              <video controls playsInline preload="metadata" poster="/images/pov/exterior-view-3.jpg" title="Walker's Landing Virtual Walkthrough">
                <source src="/videos/virtual-walkthrough.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
        <div className="vh-tabs reveal reveal-delay-1">
          <div className="vh-tab-btns" role="tablist">
            {TABS.map((t, i) => (
              <button key={t.label} role="tab" aria-selected={tab === i} className={`vh-tab-btn${tab === i ? ' active' : ''}`} onClick={() => setTab(i)}>{t.label}</button>
            ))}
          </div>
          <div className="vh-tab-panels">
            {TABS.map((t, i) => (
              <div key={t.label} className={`vh-tab-panel${tab === i ? ' active' : ''}`} role="tabpanel"><p>{t.text}</p></div>
            ))}
          </div>
        </div>
        <p style={{ textAlign: "center", fontSize: "12px", color: "rgba(255,255,255,0.45)", fontStyle: "italic", fontFamily: "var(--font-open-sans),sans-serif", maxWidth: "900px", margin: "24px auto 0", lineHeight: "1.6" }}>
          Virtual renderings and construction footage are for illustrative purposes only. External and internal appearance, landscaping and surroundings may differ from the finished development.
        </p>
      </div>
    </section>
  );
}
