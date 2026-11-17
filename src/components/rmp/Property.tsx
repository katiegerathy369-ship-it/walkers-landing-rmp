export default function Property() {
  return (
    <section id="property" aria-labelledby="p-h">
      <div className="container">
        <div className="center">
          <p className="eyebrow">The homes</p>
          <h2 className="h2" id="p-h">Modern Townhomes, Delivered Rent-Ready</h2>
          <p className="lead">
            The only rental townhouse community in the Warner Robins core area, designed for quality military, medical and university tenants.
          </p>
        </div>
        <div className="prop-grid">
          <div className="gallery reveal">
            <img src="/images/pov/exterior-view-3.jpg" alt="Walker's Landing townhome exterior" loading="lazy" />
            {' '}
            <img src="/images/pov/interior-entrance-compressed.jpg" alt="Interior entrance and living area" loading="lazy" />
            {' '}
            <img src="/images/pov/biz75l-compressed.jpg" alt="Open-plan kitchen and living" loading="lazy" />
            {' '}
            <img src="/images/layout/floorplan-topdown-1stfloor.jpg" alt="Ground floor plan" loading="lazy" />
            {' '}
            <img src="/images/layout/floorplan-topdown-2ndfloor.jpg" alt="Second floor plan" loading="lazy" />
            <p className="gallery-note">
              Renders shown with decorative furniture for illustration only. Finishes and layout may vary.
            </p>
          </div>
          <div className="spec-list reveal">
            <div className="price-cards">
              <div className="price-card">
                <span>Middle unit</span>
                <b>$240K</b>
              </div>
              <div className="price-card">
                <span>Corner unit</span>
                <b>$245K</b>
              </div>
            </div>
            <div className="spec-block">
              <h3>Interior</h3>
              <ul>
                <li>2 bedrooms, 2.5 bathrooms</li>
                <li>1,081 sq ft net living (1,600+ sq ft lot)</li>
                <li>Open-concept kitchen & living</li>
                <li>Stainless steel appliances, energy-efficient HVAC</li>
                <li>Luxury vinyl plank flooring throughout</li>
              </ul>
            </div>
            <div className="spec-block">
              <h3>Included as standard</h3>
              <ul>
                <li>Refrigerator, oven & microwave</li>
                <li>Washing machine & dryer</li>
                <li>Curtains throughout and all flooring</li>
                <li>Private parking for 2 cars</li>
              </ul>
            </div>
            <div className="spec-block">
              <h3>Build & delivery</h3>
              <ul>
                <li>Built by Wind & Water Homes, with a 10-year structural warranty</li>
                <li>Delivered in phases: first buildings ~April 2027, final buildings by end of 2027</li>
                <li>Low HOA fees ($25/month) and professional landscaping</li>
              </ul>
            </div>
            <a href="#enquire" className="btn btn-navy" data-cta="property">Check Current Availability</a>
          </div>
        </div>
      </div>
    </section>
  );
}
