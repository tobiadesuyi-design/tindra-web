// next-slots: the next available GP times for the home page. Server only.
// Secrets: SEMBLE_API_KEY, SEMBLE_USER_TT, SEMBLE_USER_PS, SEMBLE_LOCATION_ID, SITE_ORIGIN.
// Returns only start and doctor. Logs status and duration only.

type Slot = { start: string; doctor: 'tt' | 'ps' };
let cache: { at: number; body: { date: string | null; slots: Slot[] } } | null = null;

const env = (k: string) => Deno.env.get(k) ?? '';
const ORIGIN = env('SITE_ORIGIN') || 'https://tindrahealth.co.uk';
const headers = { 'content-type': 'application/json', 'access-control-allow-origin': ORIGIN, 'cache-control': 'public, max-age=300' };

const QUERY = `query Slots($userIds: [ID!], $locationIds: [ID!], $start: Date!, $end: Date!) {
  availabilitySlots(userIds: $userIds, locationIds: $locationIds, dateRange: { start: $start, end: $end }) {
    data { start userId }
  }
}`;

async function fetchSlots(): Promise<{ date: string | null; slots: Slot[] }> {
  const now = new Date();
  const end = new Date(now.getTime() + 14 * 864e5);
  const ids: Record<string, 'tt' | 'ps'> = { [env('SEMBLE_USER_TT')]: 'tt', [env('SEMBLE_USER_PS')]: 'ps' };
  const r = await fetch('https://open.semble.io/graphql', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-token': env('SEMBLE_API_KEY') },
    body: JSON.stringify({ query: QUERY, variables: { userIds: Object.keys(ids), locationIds: [env('SEMBLE_LOCATION_ID')], start: now.toISOString(), end: end.toISOString() } }),
  });
  if (!r.ok) throw new Error(`semble ${r.status}`);
  const j = await r.json();
  const min = now.getTime() + 2 * 36e5;
  const all: Slot[] = (j?.data?.availabilitySlots?.data ?? [])
    .filter((s: { start: string; userId: string }) => ids[s.userId] && new Date(s.start).getTime() >= min)
    .map((s: { start: string; userId: string }) => ({ start: s.start, doctor: ids[s.userId] }))
    .sort((a: Slot, b: Slot) => a.start.localeCompare(b.start));
  if (!all.length) return { date: null, slots: [] };
  const date = all[0].start.slice(0, 10);
  const day = all.filter((s) => s.start.startsWith(date));
  // Alternate doctors where both have times, Dr Sekaran first.
  const ps = day.filter((s) => s.doctor === 'ps'), tt = day.filter((s) => s.doctor === 'tt');
  const out: Slot[] = [];
  while (out.length < 4 && (ps.length || tt.length)) {
    if (ps.length) out.push(ps.shift()!);
    if (out.length < 4 && tt.length) out.push(tt.shift()!);
  }
  return { date, slots: out.sort((a, b) => a.start.localeCompare(b.start)) };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: { ...headers, 'access-control-allow-methods': 'GET' } });
  const t0 = Date.now();
  if (cache && Date.now() - cache.at < 5 * 6e4) return new Response(JSON.stringify(cache.body), { headers });
  try {
    const body = await fetchSlots();
    cache = { at: Date.now(), body };
    console.log(JSON.stringify({ status: 200, ms: Date.now() - t0 }));
    return new Response(JSON.stringify(body), { headers });
  } catch (_e) {
    console.log(JSON.stringify({ status: 'semble_error', ms: Date.now() - t0 }));
    const body = cache && Date.now() - cache.at < 36e5 ? cache.body : { date: null, slots: [] };
    return new Response(JSON.stringify(body), { headers });
  }
});
