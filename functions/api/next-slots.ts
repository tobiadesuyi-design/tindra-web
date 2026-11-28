// next-slots: the next available GP times for the home page. Server only.
// Cloudflare Pages Function at /api/next-slots. Secrets (Cloudflare environment variables): SEMBLE_API_KEY, SEMBLE_USER_TT, SEMBLE_USER_PS, SEMBLE_LOCATION_ID.
// Returns start, doctor and the doctor's Semble user id (used as doctorId on the booking link). Logs status and duration only.

type Slot = { start: string; doctor: 'tt' | 'ps'; doctorId: string };
let cache: { at: number; body: { date: string | null; slots: Slot[] } } | null = null;

type Env = Record<string, string>;
let E: Env = {};
const env = (k: string) => E[k] ?? '';
const headers = { 'content-type': 'application/json', 'cache-control': 'public, max-age=300' };

const QUERY = `query Slots($userIds: [String], $dateRange: AvailabilitySlotsDateRange!) {
  availabilitySlots(userIds: $userIds, dateRange: $dateRange) {
    data { startLocal endLocal user { id } }
  }
}`;

async function fetchSlots(): Promise<{ date: string | null; slots: Slot[] }> {
  const now = new Date();
  const end = new Date(now.getTime() + 14 * 864e5);
  const ids: Record<string, 'tt' | 'ps'> = { [env('SEMBLE_USER_TT')]: 'tt', [env('SEMBLE_USER_PS')]: 'ps' };
  const r = await fetch('https://open.semble.io/graphql', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-token': env('SEMBLE_API_KEY') },
    body: JSON.stringify({ query: QUERY, variables: { userIds: Object.keys(ids), dateRange: { start: now.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10) } } }),
  });
  if (!r.ok) throw new Error(`semble ${r.status} ` + (await r.text()).slice(0, 500));
  const j = await r.json();
  if (j.errors) throw new Error('semble: ' + j.errors.map((e: { message: string }) => e.message).join('; '));
  // Semble gives clinic local time (Europe/London). Keep it local; the site shows it as is.
  const minLocal = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .format(new Date(now.getTime() + 2 * 36e5)).replace(' ', 'T');
  // Slots come back as open blocks (e.g. 09:00 to 13:00); split them into 30 minute start times.
  const add30 = (s: string) => { const d = new Date(s + ':00Z'); d.setUTCMinutes(d.getUTCMinutes() + 30); return d.toISOString().slice(0, 16); };
  const all: Slot[] = [];
  for (const s of (j?.data?.availabilitySlots?.data ?? []) as { startLocal: string; endLocal: string; user?: { id: string } }[]) {
    if (!s.user || !ids[s.user.id]) continue;
    const endAt = (s.endLocal || s.startLocal).slice(0, 16);
    for (let t = s.startLocal.slice(0, 16); add30(t) <= endAt || t === s.startLocal.slice(0, 16) && endAt === t; t = add30(t)) {
      if (t >= minLocal) all.push({ start: t, doctor: ids[s.user.id], doctorId: s.user.id });
      if (all.length > 400) break;
    }
  }
  all.sort((a, b) => a.start.localeCompare(b.start));
  if (!all.length) return { date: null, slots: [] };
  const date = all[0].start.slice(0, 10);
  // Up to 6 distinct times over the first 3 days with availability (at most 4 a day).
  // Every doctor free at a chosen time is included, so the site can say who is free.
  const days = [...new Set(all.map((s) => s.start.slice(0, 10)))].slice(0, 3);
  const out: Slot[] = [];
  let times = 0;
  for (const d of days) {
    const day = all.filter((s) => s.start.startsWith(d));
    const distinct = [...new Set(day.map((s) => s.start))].slice(0, 4);
    for (const t of distinct) {
      if (times >= 6) break;
      out.push(...day.filter((s) => s.start === t).sort((x, y) => (x.doctor === 'ps' ? -1 : 1)));
      times++;
    }
    if (times >= 6) break;
  }
  return { date, slots: out.sort((a, b) => a.start.localeCompare(b.start)) };
}

export const onRequestGet = async ({ env: e, request }: { env: Env; request: Request }) => {
  E = e;
  const debug = new URL(request.url).searchParams.get('debug') === '1';
  const t0 = Date.now();
  if (!debug && cache && Date.now() - cache.at < 5 * 6e4) return new Response(JSON.stringify(cache.body), { headers });
  try {
    const body = await fetchSlots();
    cache = { at: Date.now(), body };
    console.log(JSON.stringify({ status: 200, ms: Date.now() - t0 }));
    return new Response(JSON.stringify(body), { headers });
  } catch (err) {
    console.log(JSON.stringify({ status: 'semble_error', ms: Date.now() - t0 }));
    if (debug) return new Response(JSON.stringify({ error: String(err).slice(0, 600), hasKey: !!env('SEMBLE_API_KEY') }), { headers });
    const body = cache && Date.now() - cache.at < 36e5 ? cache.body : { date: null, slots: [] };
    return new Response(JSON.stringify(body), { headers });
  }
};
