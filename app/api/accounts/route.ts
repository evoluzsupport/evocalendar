import { NextResponse } from 'next/server';
import { PROVIDERS } from '@/lib/config';
import { APPLE_FEED, appleFeedUrl, fetchAppleFeed } from '@/lib/apple';
import { decrypt, encrypt } from '@/lib/crypto';
import { isRes, requireUser } from '@/lib/session';
import { addAccount, listAccounts } from '@/lib/store';

export const dynamic = 'force-dynamic';
export async function GET() {
  const u = await requireUser();
  if (isRes(u)) return u;
  return NextResponse.json((await listAccounts(u.id)).map(({ id, provider, email }) => ({ id, provider, email })));
}

// Password-based (CalDAV) accounts: Yahoo, Hostinger, custom domains. The password is stored encrypted.
export async function POST(req: Request) {
  const u = await requireUser();
  if (isRes(u)) return u;
  const b = await req.json().catch(() => ({}));
  if (b.provider === 'apple' && b.feed !== undefined) return addAppleCalendar(u.id, String(b.feed), String(b.name || ''));
  const provider: 'yahoo' | 'apple' | 'other' = b.provider === 'yahoo' || b.provider === 'apple' ? b.provider : 'other';
  const email = String(b.email || '').trim();
  // Yahoo shows app passwords in groups ("abcd efgh ijkl mnop"); the spaces are not part of the password.
  // Apple's hyphens are part of the password; only stray spaces from copying are removed.
  const password = provider !== 'other' ? String(b.password || '').replace(/\s+/g, '') : String(b.password || '');
  const caldav = provider === 'apple' ? PROVIDERS.apple.caldavUrl! : String(b.caldav || (provider === 'yahoo' ? PROVIDERS.yahoo.caldavUrl : '')).trim();
  if (!/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: 'Enter a valid email address' }, { status: 400 });
  if (!/^https:\/\//i.test(caldav)) return NextResponse.json({ error: 'Enter the https:// CalDAV URL' }, { status: 400 });
  if (!password) return NextResponse.json({ error: 'Password / app password is required' }, { status: 400 });

  // Verify the credentials before saving
  const probe = await fetch(caldav, { method: 'PROPFIND', headers: { Authorization: 'Basic ' + Buffer.from(`${email}:${password}`).toString('base64'), Depth: '0' } }).catch(() => null);
  if (!probe) return NextResponse.json({ error: 'Could not reach the CalDAV server' }, { status: 400 });
  if (probe.status === 401 || probe.status === 403) return NextResponse.json({ error: provider === 'apple' ? 'Apple rejected the sign-in. Use your Apple Account email and an app-specific password (account.apple.com → Sign-In and Security → App-Specific Passwords), not your normal password.' : provider === 'yahoo' ? 'Yahoo rejected the sign-in. Use your full Yahoo email and an app password (Yahoo Account Security → Generate app password), not your normal password.' : 'Sign-in failed. Check the email and password.' }, { status: 400 });

  await addAccount({ user_id: u.id, provider, email, caldav, password_enc: encrypt(password) });
  return NextResponse.json({ ok: true });
}

// A single iCloud calendar, connected with its "Public Calendar" link. The calendar's name stands in for the email address.
async function addAppleCalendar(userId: string, feed: string, name: string) {
  const bad = (error: string) => NextResponse.json({ error }, { status: 400 });
  const url = appleFeedUrl(feed);
  if (!url) return bad('Paste the iCloud Public Calendar link. It starts with webcal:// and contains icloud.com/published/');
  let ics: string;
  try { ics = await fetchAppleFeed(url); } catch (e: any) { return bad(e.name === 'TimeoutError' || e.message === 'fetch failed' ? 'Could not reach iCloud. Try again.' : e.message); }
  const email = (name.trim() || ics.match(/^X-WR-CALNAME:(.+)$/m)?.[1].trim() || 'Apple calendar').slice(0, 80);
  const clash = (await listAccounts(userId)).find(a => a.provider === 'apple' && a.email === email);
  if (clash && !(clash.caldav === APPLE_FEED && clash.password_enc && decrypt(clash.password_enc) === url)) return bad('You already have an Apple connection with this name. Enter a different calendar name.');
  try {
    const account = await addAccount({ user_id: userId, provider: 'apple', email, caldav: APPLE_FEED, password_enc: encrypt(url) });
    return NextResponse.json({ ok: true, id: account.id, email });
  } catch (e: any) { return bad(e.message); }
}
