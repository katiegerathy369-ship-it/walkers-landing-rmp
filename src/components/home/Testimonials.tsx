import TestimonialSlider from './TestimonialSlider';

export default function Testimonials() {
  return (
    <section id="testimonials" style={{ background: "#fff", padding: "100px 20px" }} aria-labelledby="testimonials-heading">
      <div className="testimonials-container">
        <h2 className="section-header reveal" id="testimonials-heading">What Existing Austplan Clients Say About Investing in the US</h2>
        <p className="section-sub reveal reveal-delay-1">
          Feedback from international investors across Austplan's US real estate portfolio, not Walker's Landing-specific results
        </p>
        <TestimonialSlider>
            <div className="testimonial-slide">
              <div className="testimonial-card">
                <span className="testimonial-quote" aria-hidden="true">"</span>
                <p>
                  Working with{' '}
                  <span className="notranslate" translate="no">Austplan Group</span>
                  {' '}made US property investment seamless. From my home in London, I was able to acquire a quality rental property with zero stress. The returns have exceeded my UK portfolio significantly.
                </p>
                <div className="testimonial-author">
                  <div className="author-avatar" aria-hidden="true">JH</div>
                  <div className="author-info">
                    <div className="name">James H.</div>
                    <div className="role">London, UK • Austplan International Investor</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="testimonial-slide">
              <div className="testimonial-card">
                <span className="testimonial-quote" aria-hidden="true">"</span>
                <p>
                  I was skeptical about investing in US real estate from Singapore, but Austplan walked me through every step. The property was tenanted within three weeks of completion. Truly hands-off income.
                </p>
                <div className="testimonial-author">
                  <div className="author-avatar" aria-hidden="true">SC</div>
                  <div className="author-info">
                    <div className="name">Sarah C.</div>
                    <div className="role">Singapore • Austplan International Investor</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="testimonial-slide">
              <div className="testimonial-card">
                <span className="testimonial-quote" aria-hidden="true">"</span>
                <p>
                  As an Australian investor frustrated by local yields of 2–3%, discovering Austplan's US property program was a game-changer. The cash-on-cash return in year one alone outperformed my entire Sydney portfolio.
                </p>
                <div className="testimonial-author">
                  <div className="author-avatar" aria-hidden="true">MT</div>
                  <div className="author-info">
                    <div className="name">Mark T.</div>
                    <div className="role">Sydney, Australia • Austplan International Investor</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="testimonial-slide">
              <div className="testimonial-card">
                <span className="testimonial-quote" aria-hidden="true">"</span>
                <p>
                  The military-town tenant base gives me tremendous confidence. Stable employment, consistent rent payments, and long lease terms. Exactly what I was looking for as a European investor in US real estate.
                </p>
                <div className="testimonial-author">
                  <div className="author-avatar" aria-hidden="true">AV</div>
                  <div className="author-info">
                    <div className="name">Anna V.</div>
                    <div className="role">Amsterdam, Netherlands • Austplan International Investor</div>
                  </div>
                </div>
              </div>
            </div>
        </TestimonialSlider>
      </div>
    </section>
  );
}
