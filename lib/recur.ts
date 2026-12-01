// Expands an iCalendar RRULE. All values are "wall-clock" milliseconds: the event's local date and time written as if it were UTC.
// The caller converts each one to a real instant, so a 10:00 meeting stays at 10:00 across daylight-saving changes.
// Covers what calendar apps produce: DAILY / WEEKLY / MONTHLY / YEARLY with INTERVAL, COUNT, UNTIL, BYDAY, BYMONTHDAY, BYMONTH,
// BYSETPOS and WKST.
const DAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
const DAY = 864e5;

/** Start times of the occurrences, in order, from the first one up to `limit`. `isPastUntil` applies the rule's UNTIL. */
export function expandRule(rule: string, start: number, limit: number, isPastUntil: (wall: number, until: string) => boolean): number[] {
  const r = Object.fromEntries(rule.split(';').map(p => p.split('=')).map(([k, v]) => [k.toUpperCase(), (v || '').toUpperCase()]));
  if (!['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'].includes(r.FREQ)) return [start];
  const interval = Math.max(1, +r.INTERVAL || 1), count = +r.COUNT || Infinity;
  const nums = (v?: string) => (v ? v.split(',').map(Number) : []);
  const byDay = (r.BYDAY ? r.BYDAY.split(',') : []).map(x => ({ n: parseInt(x, 10) || 0, d: DAYS.indexOf(x.slice(-2)) })).filter(x => x.d >= 0);
  const byMonthDay = nums(r.BYMONTHDAY), byMonth = nums(r.BYMONTH), bySetPos = nums(r.BYSETPOS);
  const s = new Date(start), y0 = s.getUTCFullYear(), m0 = s.getUTCMonth(), d0 = s.getUTCDate();
  const time = start - Date.UTC(y0, m0, d0), first = start - time;
  const weekStart = first - ((s.getUTCDay() - Math.max(0, DAYS.indexOf(r.WKST || 'MO')) + 7) % 7) * DAY;

  function inMonth(y: number, m: number): number[] {
    const len = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    const monthDays = byMonthDay.map(n => (n < 0 ? len + n + 1 : n));
    let days: number[] = [];
    if (byDay.length) {
      for (const { n, d } of byDay) {
        const all: number[] = [];
        for (let k = 1; k <= len; k++) if (new Date(Date.UTC(y, m, k)).getUTCDay() === d) all.push(k);
        if (!n) days.push(...all); else { const hit = all[n > 0 ? n - 1 : all.length + n]; if (hit) days.push(hit); }
      }
      if (monthDays.length) days = days.filter(k => monthDays.includes(k));
    } else days = (monthDays.length ? monthDays : [d0]).filter(k => k >= 1 && k <= len);
    return days.map(k => Date.UTC(y, m, k));
  }

  function period(i: number): { begin: number; days: number[] } {
    const step = i * interval;
    if (r.FREQ === 'DAILY') {
      const t = first + step * DAY, d = new Date(t);
      const ok = (!byDay.length || byDay.some(x => x.d === d.getUTCDay())) && (!byMonthDay.length || byMonthDay.includes(d.getUTCDate())) && (!byMonth.length || byMonth.includes(d.getUTCMonth() + 1));
      return { begin: t, days: ok ? [t] : [] };
    }
    if (r.FREQ === 'WEEKLY') {
      const begin = weekStart + step * 7 * DAY;
      const wanted = byDay.length ? byDay.map(x => x.d) : [s.getUTCDay()];
      const days = [...Array(7)].map((_, k) => begin + k * DAY).filter(t => wanted.includes(new Date(t).getUTCDay()) && (!byMonth.length || byMonth.includes(new Date(t).getUTCMonth() + 1)));
      return { begin, days };
    }
    if (r.FREQ === 'MONTHLY') {
      const begin = Date.UTC(y0, m0 + step, 1), d = new Date(begin);
      return { begin, days: !byMonth.length || byMonth.includes(d.getUTCMonth() + 1) ? inMonth(d.getUTCFullYear(), d.getUTCMonth()) : [] };
    }
    const y = y0 + step;
    return { begin: Date.UTC(y, 0, 1), days: (byMonth.length ? byMonth.map(m => m - 1) : [m0]).flatMap(m => inMonth(y, m)) };
  }

  const out: number[] = [start]; // DTSTART is always the first occurrence
  for (let i = 0; i < 20000 && out.length < count; i++) {
    const p = period(i);
    if (p.begin > limit) break;
    let days = [...new Set(p.days)].sort((a, b) => a - b);
    if (bySetPos.length) days = bySetPos.map(n => days[n > 0 ? n - 1 : days.length + n]).filter(x => x !== undefined).sort((a, b) => a - b);
    for (const day of days) {
      const t = day + time;
      if (t <= start) continue;
      if (t > limit || out.length >= count || (r.UNTIL && isPastUntil(t, r.UNTIL))) return out;
      out.push(t);
    }
  }
  return out;
}
