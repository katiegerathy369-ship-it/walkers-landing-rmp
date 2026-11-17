import { Fragment } from 'react';

const BRANDS = /(Austplan Management Group|Austplan Group|Austplan|Wind & Water Homes|Walker's Landing)/g;
const PROTECTED = new Set(['Austplan Management Group', 'Austplan Group', 'Austplan', 'Wind & Water Homes']);

/** Wraps brand names in notranslate spans so Google Translate leaves them alone. */
export function withBrands(text: string) {
  return text.split(BRANDS).map((part, i) =>
    PROTECTED.has(part)
      ? <span key={i} className="notranslate" translate="no">{part}</span>
      : <Fragment key={i}>{part}</Fragment>,
  );
}
