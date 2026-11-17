import { UPDATES, UPDATES_DISCLAIMER, UPDATES_INTRO } from '@/data/constructionUpdates';
import { withBrands } from '@/lib/brand';

export default function Updates() {
  const latestId = UPDATES[UPDATES.length - 1]?.id;
  return (
    <section id="updates" aria-label="Construction updates by month">
      <div className="cu-container">
        <p className="cu-intro">{UPDATES_INTRO}</p>
        <div className="cu-timeline">
          {UPDATES.map((m) => {
            const latest = m.id === latestId;
            return (
              <div className={`cu-month${latest ? ' is-latest' : ''}`} id={`month-${m.id}`} key={m.id}>
                <div className="cu-timeline-marker">
                  <span className="cu-timeline-dot" />{' '}
                  <span className="cu-timeline-date">{m.short}<span className="cu-timeline-year">{m.year}</span></span>
                </div>
                <div className="cu-month-content">
                  <div className="cu-month-header">
                    <h2 className="cu-month-title">{m.label}</h2>
                    {latest && <span className="cu-month-tag">Latest</span>}
                  </div>
                  <p className="cu-month-summary">{withBrands(m.summary)}</p>

                  <div className="cu-milestones">
                    {m.milestones.map((s) => (
                      <div className={`cu-step ${s.status}`} key={s.title}>
                        <span className="cu-step-badge">{s.badge}</span>
                        <p className="cu-step-title">{s.title}</p>
                        <p className="cu-step-text">{s.text}</p>
                      </div>
                    ))}
                  </div>

                  {m.video && (
                    <div className="cu-video-block">
                      <p className="cu-video-label">🎥 {m.video.label}</p>
                      <div className="cu-video-wrap">
                        <video controls playsInline preload="metadata" title={m.video.title} poster={m.video.poster}>
                          <source src={m.video.src} type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    </div>
                  )}

                  <p className="cu-photo-label">📷 {m.photoLabel}</p>
                  <div className="cu-grid">
                    {m.photos.map((p) => (
                      <figure className="cu-photo" key={p.src}>
                        <img src={p.src} alt={p.alt} loading="lazy" />
                        <figcaption>{withBrands(p.caption)}</figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          {/* "Coming next" node: always the last item */}
          <div className="cu-month cu-month-future">
            <div className="cu-timeline-marker"><span className="cu-timeline-dot dot-future" /></div>
            <div className="cu-month-content cu-future-content">
              <p className="cu-future-text">More updates coming next month. Check back soon.</p>
            </div>
          </div>
        </div>
        <p className="cu-disclaimer">{withBrands(UPDATES_DISCLAIMER)}</p>
      </div>
    </section>
  );
}
