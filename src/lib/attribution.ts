/**
 * Campaign attribution for the RMP page: first-touch UTMs / click IDs / referrer,
 * kept for the browser session and attached to every lead as hidden fields.
 */
export const ATTR_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid', 'ref', 'agent'] as const;
export type Attribution = Record<(typeof ATTR_KEYS)[number] | 'landing_page' | 'referrer' | 'channel', string>;

const STORAGE_KEY = 'rmp_attr';

export function inferChannel(a: Attribution, explicit: string | null): string {
  if (explicit) return explicit.toLowerCase();
  const src = `${a.utm_source} ${a.utm_medium}`.toLowerCase();
  const ref = a.referrer.toLowerCase();
  if (a.agent || /referr|agent/.test(src)) return 'agent-referral';
  if (a.fbclid || /facebook|instagram|meta|\bfb\b|\big\b/.test(src)) return 'meta-ads';
  if (/whatsapp|\bwa\b/.test(src) || ref.includes('whatsapp')) return 'whatsapp';
  if (/email|newsletter|klaviyo|mailchimp|edm/.test(src) || /mail\./.test(ref)) return 'email';
  if (/us-outreach|us_investor|usa|linkedin/.test(src)) return 'us-investor-outreach';
  if (a.gclid || /google|cpc/.test(src)) return 'google-ads';
  return ref ? 'other-referral' : 'direct';
}

export function readAttribution(): Attribution {
  const params = new URLSearchParams(window.location.search);
  let stored: Partial<Attribution> = {};
  try { stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}'); } catch { /* ignore */ }

  const hasNew = ATTR_KEYS.some((k) => params.get(k));
  let a: Attribution;
  if (hasNew || !stored.landing_page) {
    a = { landing_page: window.location.href, referrer: document.referrer || '', channel: '' } as Attribution;
    ATTR_KEYS.forEach((k) => { a[k] = params.get(k) || ''; });
  } else {
    a = stored as Attribution;
  }
  if (!a.utm_source) a.utm_source = 'rmp-direct';
  a.channel = inferChannel(a, params.get('channel') || (hasNew ? null : stored.channel) || null);
  try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(a)); } catch { /* ignore */ }
  return a;
}
