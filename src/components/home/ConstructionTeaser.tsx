import Link from 'next/link';

export default function ConstructionTeaser() {
  return (
    <section id="construction" aria-labelledby="construction-heading">
      <div className="cp-teaser">
        <p className="cp-teaser-eyebrow reveal">On the Ground · September 2026</p>
        <h2 className="cp-teaser-title reveal" id="construction-heading">Construction Is Underway at Walker's Landing</h2>
        <p className="cp-teaser-text reveal reveal-delay-1">
          Streets, curb & gutter and underground utilities are complete at 108 Hickory Street (City of Warner Robins project LD20230095: 17 buildings, 159 townhomes). Electrical conduit is next, followed by the concrete foundation slabs. See the full month-by-month record, with dated site photos and video, on the Construction Updates page.
        </p>
        <Link href="/construction-updates" className="btn-navy-lg reveal reveal-delay-1">View September Construction Update →</Link>
      </div>
    </section>
  );
}
