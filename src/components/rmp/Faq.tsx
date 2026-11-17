export default function Faq() {
  return (
    <section className="faq" aria-labelledby="f-h">
      <div className="container">
        <div className="center">
          <p className="eyebrow">Questions</p>
          <h2 className="h2" id="f-h">Frequently Asked Questions</h2>
        </div>
        <div className="faq-list">
          <details>
            <summary>I live in the US. Is this for me?</summary>
            <p>
              Yes. Walker's Landing suits US investors looking for a new-build, fully managed rental with guaranteed income for the first 3 years. Conventional US investment-property financing may be available, and Austplan handles leasing and management so you don't need to live nearby.
            </p>
          </details>
          <details>
            <summary>Can international buyers purchase?</summary>
            <p>
              Eligibility depends on your circumstances, citizenship/residency and ownership structure. Austplan coordinates with qualified US legal advisers and helps with LLC formation, financing, closing and management.
            </p>
          </details>
          <details>
            <summary>How does the 6% rental guarantee work?</summary>
            <p>
              Austplan Management Group guarantees a minimum 6% annual net return on the purchase price, paid monthly for 36 months starting Day 61 after settlement, whether or not the home is tenanted yet. Full terms are in the Rental Guarantee Agreement, available before purchase.
            </p>
          </details>
          <details>
            <summary>What are the ongoing costs?</summary>
            <p>
              About $4,200 a year in total: property tax (~$2,064), insurance (~$360), HOA ($300) and property management (8% of rent, ~$1,488).
            </p>
          </details>
          <details>
            <summary>Can I use finance?</summary>
            <p>
              Yes. Foreign-national mortgages are available with as little as 25% down, and Austplan connects you with experienced lenders. Many investors choose an all-cash purchase for simplicity.
            </p>
          </details>
          <details>
            <summary>Who manages the property?</summary>
            <p>
              Austplan Management handles tenant screening, rent collection, maintenance and inspections. You receive monthly statements and annual tax documents.
            </p>
          </details>
          <details>
            <summary>When will the homes be completed?</summary>
            <p>
              Homes are delivered in phases of 3 buildings (24 units). The first buildings are expected around April 2027 and the final buildings by the end of 2027. Construction is underway now.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
