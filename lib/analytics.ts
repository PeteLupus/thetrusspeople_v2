// Client safe. The enquiry events sent to GA4 through the gtag the GoogleAnalytics
// component loads. The names and params are the contract the seo-ops pull reads;
// they do not change.

type EnquiryEvent =
  | { name: 'quote_request'; params: { form: 'quote' } }
  | { name: 'contact_message'; params: { form: 'contact' } }
  | { name: 'phone_tap'; params: { place?: string } }
  | { name: 'email_tap'; params: { place?: string } };

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const QUOTE_SENT_KEY = 'ttp_quote_sent';

// A page without gtag (no GA id, blocked script) sends nothing and never throws.
export function sendEvent({ name, params }: EnquiryEvent): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  try {
    window.gtag('event', name, params);
  } catch {
    // Analytics must never break an enquiry.
  }
}

// Once per reference number: a second call for the same reference sends nothing.
export function sendQuoteRequest(referenceNumber: string): void {
  if (typeof window === 'undefined') return;
  let sent: string[] = [];
  try {
    const raw = window.sessionStorage.getItem(QUOTE_SENT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) sent = parsed.filter((r) => typeof r === 'string');
  } catch {
    // Storage blocked or unreadable: treat as nothing sent yet.
  }
  if (referenceNumber && sent.includes(referenceNumber)) return;
  sendEvent({ name: 'quote_request', params: { form: 'quote' } });
  if (!referenceNumber) return;
  try {
    window.sessionStorage.setItem(QUOTE_SENT_KEY, JSON.stringify([...sent, referenceNumber]));
  } catch {
    // Storage blocked: the event has gone once for this submit either way.
  }
}

// One listener for every tel: and mailto: link on the site. Each link names its
// place in a data-place attribute, so the server rendered footer needs no handler.
export function listenForTaps(): () => void {
  const onClick = (e: MouseEvent) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const link = target.closest('a[href^="tel:"], a[href^="mailto:"]');
    if (!link) return;
    const href = link.getAttribute('href') ?? '';
    const place = link.getAttribute('data-place') ?? undefined;
    const name = href.startsWith('tel:') ? 'phone_tap' : 'email_tap';
    sendEvent({ name, params: place ? { place } : {} });
  };
  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
}
