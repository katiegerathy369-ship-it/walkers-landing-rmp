/**
 * Netlify Forms submission helper.
 * The site is a static export, so Netlify detects each form from the prerendered HTML
 * (form `name` + `data-netlify="true"`). Submissions are POSTed to "/" as url-encoded data.
 */
export async function submitNetlifyForm(form: HTMLFormElement): Promise<void> {
  const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString();
  const res = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  if (!res.ok) throw new Error(`Form submission failed (${res.status})`);
}

type GtagFn = (...args: unknown[]) => void;
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { gtag?: GtagFn; fbq?: GtagFn };
  try {
    w.gtag?.('event', name, params);
    if (name === 'generate_lead') w.fbq?.('track', 'Lead');
  } catch {
    /* analytics must never break the page */
  }
}

export const FORM_ERROR = 'Something went wrong. Please try again or contact us directly.';
