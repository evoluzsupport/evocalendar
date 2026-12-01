// Apple (iCloud) calendars. Apple has no OAuth calendar API, so there are two ways in:
//  1. One calendar: its "Public Calendar" link (webcal://pNN-caldav.icloud.com/published/2/…), a read-only .ics feed.
//     Stored as caldav = APPLE_FEED with the link encrypted in password_enc (anyone holding the link can read the calendar).
//  2. All calendars: CalDAV with an app-specific password.
export const APPLE_FEED = 'ics';
const MAX_BYTES = 5 * 1024 * 1024;

/** Returns the https:// form of an iCloud public calendar link, or null. Only iCloud hosts are accepted: the server fetches this URL. */
export function appleFeedUrl(raw: string): string | null {
  try {
    const u = new URL(raw.trim().replace(/^webcals?:\/\//i, 'https://'));
    const ok = u.protocol === 'https:' && !u.port && !u.username && !u.password && /(^|\.)icloud\.com$/i.test(u.hostname) && u.pathname.startsWith('/published/');
    return ok ? u.toString() : null;
  } catch { return null; }
}

export async function fetchAppleFeed(url: string): Promise<string> {
  let next = url;
  for (let hop = 0; hop < 4; hop++) {
    const r = await fetch(next, { redirect: 'manual', cache: 'no-store', signal: AbortSignal.timeout(15000) });
    if (r.status >= 300 && r.status < 400) { // every redirect target must pass the same check
      const to = appleFeedUrl(new URL(r.headers.get('location') || '', next).toString());
      if (!to) throw new Error('iCloud calendar link redirected to an unexpected address');
      next = to; continue;
    }
    if (!r.ok) throw new Error(`iCloud calendar link returned ${r.status}. Check that Public Calendar is still turned on.`);
    if (Number(r.headers.get('content-length') || 0) > MAX_BYTES) throw new Error('This calendar is too large to sync');
    const text = await r.text();
    if (text.length > MAX_BYTES) throw new Error('This calendar is too large to sync');
    if (!text.includes('BEGIN:VCALENDAR')) throw new Error('That link is not a calendar');
    return text;
  }
  throw new Error('iCloud calendar link redirected too many times');
}
