'use client';

import { Children, cloneElement, isValidElement, useState } from 'react';

/** Numbered 1–6 track that switches between the `.journey-step-card` children. */
export default function JourneySteps({ children }: { children: React.ReactNode }) {
  const cards = Children.toArray(children).filter(isValidElement) as React.ReactElement<{ className?: string }>[];
  const [step, setStep] = useState(0);
  return (
    <>
      <div className="journey-track-wrap">
        <div className="journey-track" role="tablist" aria-label="Investment journey steps">
          {cards.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={step === i}
              aria-label={`Step ${i + 1}`}
              className={`journey-num${step === i ? ' active' : ''}`}
              onClick={() => setStep(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
      <div className="journey-steps">
        {cards.map((card, i) =>
          cloneElement(card, {
            key: i,
            className: `${(card.props.className || '').replace(/\bactive\b/, '').trim()}${step === i ? ' active' : ''}`,
          }),
        )}
      </div>
    </>
  );
}
