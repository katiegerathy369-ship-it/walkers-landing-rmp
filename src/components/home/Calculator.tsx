'use client';

import { useEffect, useMemo, useState } from 'react';
import { BAR_MAX, CURRENCIES, DEFAULTS, HOA, INSURANCE, calculate, fmtMoney, fmtPct, type CurrencyCode, type Currency } from '@/lib/roi';

type SliderKey = keyof typeof DEFAULTS;
const SLIDERS: { key: SliderKey; label: string; min: number; max: number; step: number; minLabel: string; maxLabel: string; aria: string }[] = [
  { key: 'purchase', label: 'Purchase Price', min: 240000, max: 280000, step: 1000, minLabel: '$240k', maxLabel: '$280k', aria: 'Purchase price' },
  { key: 'down', label: 'Down Payment', min: 35000, max: 280000, step: 1000, minLabel: '$35k', maxLabel: '$280k', aria: 'Down payment amount' },
  { key: 'rent', label: 'Monthly Rent', min: 1550, max: 2200, step: 50, minLabel: '$1,550', maxLabel: '$2,200', aria: 'Monthly rent' },
  { key: 'mgmt', label: 'Management Fee %', min: 6, max: 12, step: 0.5, minLabel: '6%', maxLabel: '12%', aria: 'Management fee' },
];

const BENCHMARKS = [
  { name: 'US Avg (3.5%)', pct: 3.5 },
  { name: 'UK Avg (3.5%)', pct: 3.5 },
  { name: 'AU Avg (2.8%)', pct: 2.8 },
];

function SliderInput({ cfg, value, onChange }: { cfg: (typeof SLIDERS)[number]; value: number; onChange: (v: number) => void }) {
  const [draft, setDraft] = useState(String(value));
  useEffect(() => setDraft(String(value)), [value]);
  const fill = (((value - cfg.min) / (cfg.max - cfg.min)) * 100).toFixed(1) + '%';
  const id = `s-${cfg.key}`;
  return (
    <div className="slider-group">
      <label htmlFor={id}>{cfg.label}</label>
      <div className="slider-row">
        <div className="range-wrapper">
          <input
            type="range" id={id} min={cfg.min} max={cfg.max} step={cfg.step} value={value}
            style={{ ['--fill' as string]: fill }}
            aria-label={`${cfg.aria} slider`}
            onChange={(e) => onChange(parseFloat(e.target.value))}
          />
          <div className="range-labels"><span>{cfg.minLabel}</span><span>{cfg.maxLabel}</span></div>
        </div>
        <input
          type="number" className="calc-number-input" min={cfg.min} max={cfg.max} step={cfg.step} value={draft}
          aria-label={`${cfg.aria} value`}
          onChange={(e) => {
            setDraft(e.target.value);
            const v = parseFloat(e.target.value);
            if (isNaN(v)) return;
            const clamped = Math.max(cfg.min, Math.min(cfg.max, Math.round(v / cfg.step) * cfg.step));
            onChange(clamped);
          }}
          onBlur={() => setDraft(String(value))}
        />
      </div>
    </div>
  );
}

function Row({ label, value, tone, highlight, id, style }: { label: string; value: string; tone: 'neutral' | 'positive' | 'negative'; highlight?: boolean; id?: string; style?: React.CSSProperties }) {
  return (
    <div className={`calc-row ${tone}${highlight ? ' highlight' : ''}`}>
      <span>{label}</span>
      <span className="val" id={id} style={style}>{value}</span>
    </div>
  );
}

export default function Calculator() {
  const [values, setValues] = useState(DEFAULTS);
  const [currencyCode, setCurrencyCode] = useState<CurrencyCode>('USD');
  const [rates, setRates] = useState<Record<CurrencyCode, Currency>>(CURRENCIES);
  const [rateInfo, setRateInfo] = useState('Fetching live rates…');
  const [assumptionsOpen, setAssumptionsOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((res) => { if (!res.ok) throw new Error(String(res.status)); return res.json(); })
      .then((data) => {
        if (cancelled || data.result !== 'success') throw new Error('API error');
        setRates((prev) => {
          const next = { ...prev };
          (Object.keys(next) as CurrencyCode[]).forEach((c) => { if (data.rates[c] !== undefined) next[c] = { ...next[c], rate: data.rates[c] }; });
          return next;
        });
        const updated = new Date(data.time_last_update_utc).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        setRateInfo(`Live rates · Updated ${updated}`);
      })
      .catch(() => { if (!cancelled) setRateInfo('Using estimated rates (live fetch unavailable)'); });
    return () => { cancelled = true; };
  }, []);

  const r = useMemo(() => calculate(values.purchase, values.down, values.rent, values.mgmt), [values]);
  const cur = rates[currencyCode];
  const money = (n: number) => fmtMoney(n, cur);
  const note = currencyCode === 'USD'
    ? 'Displaying in US Dollars (USD), the base currency'
    : `Displaying in ${cur.label} (${currencyCode}): 1 USD = ${cur.rate.toFixed(4)} ${currencyCode} · ${rateInfo}`;
  const cashColor = { color: r.annualCashFlow >= 0 ? 'var(--green)' : '#B91C1C' };
  const yourBar = Math.min((r.netROI / Math.max(BAR_MAX, r.netROI)) * 100, 100);

  const print = () => { setAssumptionsOpen(true); window.setTimeout(() => window.print(), 50); };

  return (
    <section id="calculator" style={{ background: '#fff', padding: '60px 20px' }} aria-labelledby="calc-heading">
      <div className="calc-container">
        <h2 className="section-header reveal" id="calc-heading">Calculate Your Returns</h2>
        <p className="section-sub reveal reveal-delay-1">Adjust assumptions to see personalized investment projections</p>
        <div className="calc-layout">
          {/* Inputs */}
          <div className="calc-inputs reveal">
            {SLIDERS.map((cfg) => (
              <SliderInput key={cfg.key} cfg={cfg} value={values[cfg.key]} onChange={(v) => setValues((s) => ({ ...s, [cfg.key]: v }))} />
            ))}

            <div className="slider-group" style={{ paddingTop: 16, borderTop: '1px solid var(--light-gray)' }}>
              <label>Display Currency</label>
              <div className="currency-group" role="group" aria-label="Display currency">
                {(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => (
                  <button key={c} type="button" className={`currency-btn${currencyCode === c ? ' active' : ''}`} aria-pressed={currencyCode === c} onClick={() => setCurrencyCode(c)}>
                    {c} {CURRENCIES[c].symbol}
                  </button>
                ))}
              </div>
              <p className="currency-note" aria-live="polite">{currencyCode === 'USD' ? `${note} · ${rateInfo}` : note}</p>
            </div>

            <div className="calc-action-bar">
              <button className="btn-reset" type="button" onClick={() => setValues(DEFAULTS)}>↻ Reset Defaults</button>
              <button className="btn-print" type="button" onClick={print}>🖶 Print / Save PDF</button>
            </div>

            <button className={`assumptions-toggle${assumptionsOpen ? ' open' : ''}`} type="button" aria-expanded={assumptionsOpen} aria-controls="assumpContent" onClick={() => setAssumptionsOpen((o) => !o)}>
              <span>ⓘ Fixed Assumptions & Methodology</span>
              <span className="arrow">▼</span>
            </button>
            <div className={`assumptions-content${assumptionsOpen ? ' open' : ''}`} id="assumpContent" role="region">
              {[
                ['Minimum Down Payment', '$35,000'],
                ['Property Tax Rate', '0.86% of purchase price / yr'],
                ['Annual Insurance', '$360 flat'],
                ['HOA Fees', '$25/month ($300/yr)'],
                ['Closing Costs', '3% of purchase price'],
                ['Vacancy / Repairs', 'Not included in base calculation'],
              ].map(([k, v]) => (
                <div className="assumption-item" key={k}><span>{k}</span><strong>{v}</strong></div>
              ))}
              <p style={{ marginTop: 10, fontSize: 12 }}>
                <strong>Cash Required</strong> = Down Payment + Closing Costs | <strong>Net ROI</strong> = Net Cash Flow ÷ Purchase Price | <strong>Cash-on-Cash</strong> = Net Cash Flow ÷ Cash Required at Closing. All projections assume 100% occupancy. Contact <span className="notranslate" translate="no">Austplan Group</span> for a full analysis including vacancy allowance and maintenance reserves.
              </p>
            </div>
          </div>

          {/* Results */}
          <div className="calc-results reveal reveal-delay-1" aria-live="polite">
            <div className="metrics-spotlight">
              <div className="spotlight-card"><div className="spotlight-label">Gross ROI</div><div className="spotlight-value">{fmtPct(r.grossROI)}</div><div className="spotlight-sub">Annual gross yield</div></div>
              <div className="spotlight-card accent-card"><div className="spotlight-label">Net ROI</div><div className="spotlight-value">{fmtPct(r.netROI)}</div><div className="spotlight-sub">After all expenses</div></div>
              <div className="spotlight-card gold-card"><div className="spotlight-label">Cash-on-Cash</div><div className="spotlight-value">{fmtPct(r.coCROI)}</div><div className="spotlight-sub">Return on cash invested</div></div>
            </div>

            <div className="comparison-bar-wrap">
              <div className="comparison-bar-label">Your ROI vs. Market Benchmarks</div>
              <div className="bar-row">
                <span className="bar-name">Your Net ROI</span>
                <div className="bar-track"><div className="bar-fill your-roi" style={{ width: `${yourBar.toFixed(1)}%` }} /></div>
                <span className="bar-pct">{fmtPct(r.netROI)}</span>
              </div>
              {BENCHMARKS.map((b, i) => (
                <div className="bar-row" key={b.name} style={i === BENCHMARKS.length - 1 ? { marginBottom: 0 } : undefined}>
                  <span className="bar-name">{b.name}</span>
                  <div className="bar-track"><div className="bar-fill avg-roi" style={{ width: `${b.pct * 10}%` }} /></div>
                  <span className="bar-pct">{b.pct.toFixed(2)}%</span>
                </div>
              ))}
            </div>

            <div className="calc-card">
              <div className="calc-card-header">Section 1: Investment Summary</div>
              <div className="calc-rows">
                <Row tone="neutral" label="Purchase Price" value={money(r.purchase)} />
                <Row tone="neutral" label="Down Payment Amount" value={money(r.downAmount)} />
                <Row tone="neutral" label="Loan Amount" value={money(r.loanAmount)} />
                <Row tone="neutral" highlight label="Cash Required at Closing" value={money(r.cashRequired)} />
              </div>
            </div>
            <div className="calc-card">
              <div className="calc-card-header">Section 2: Annual Income</div>
              <div className="calc-rows">
                <Row tone="positive" label="Gross Annual Rent" value={money(r.grossAnnualRent)} />
                <Row tone="negative" label="Management Fee" value={'-' + money(r.mgmtFeeAmount)} />
                <Row tone="positive" highlight label="Net Rental Income" value={money(r.netRentalIncome)} />
              </div>
            </div>
            <div className="calc-card">
              <div className="calc-card-header">Section 3: Annual Expenses</div>
              <div className="calc-rows">
                <Row tone="negative" label="Property Tax (0.86%)" value={'-' + money(r.propertyTax)} />
                <Row tone="negative" label="Insurance (annual)" value={'-' + money(INSURANCE)} />
                <Row tone="negative" label="HOA ($25/month)" value={'-' + money(HOA)} />
                <Row tone="negative" highlight label="Total Annual Expenses" value={'-' + money(r.totalExpenses)} />
              </div>
            </div>
            <div className="calc-card">
              <div className="calc-card-header">Section 4: Net Returns</div>
              <div className="calc-rows">
                <Row tone="positive" highlight label="Annual Net Cash Flow" value={money(r.annualCashFlow)} style={cashColor} />
                <Row tone="positive" highlight label="Monthly Net Cash Flow" value={money(r.monthlyCashFlow)} style={cashColor} />
              </div>
            </div>
            <div className="calc-card">
              <div className="calc-card-header">Section 5: Return Metrics</div>
              <div className="calc-rows">
                <Row tone="positive" label="Gross ROI" value={fmtPct(r.grossROI)} />
                <Row tone="positive" label="Net ROI" value={fmtPct(r.netROI)} />
                <Row tone="positive" highlight label="Cash-on-Cash Return" value={fmtPct(r.coCROI)} />
              </div>
            </div>
          </div>
        </div>

        <div className="calc-cta reveal">
          <p style={{ maxWidth: 640, margin: '0 auto 12px', fontSize: 15, lineHeight: 1.6, color: '#555' }}>
            Every Walker&apos;s Landing purchase is backed by a <strong>6% net rental guarantee</strong> for the first 3 years, strong military and workforce tenant demand, and fully professional US property management. The case rests on rental cash flow, with any capital appreciation as upside.
          </p>
          <p>Ready to move forward?</p>
          <a href="#contact" className="btn-navy-lg">Schedule Investment Consultation</a>
        </div>
      </div>
    </section>
  );
}
