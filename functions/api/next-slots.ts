// next-slots: the next available GP times for the home page. Server only.
// Cloudflare Pages Function at /api/next-slots. Secrets (Cloudflare environment variables): SEMBLE_API_KEY, SEMBLE_USER_TT, SEMBLE_USER_PS, SEMBLE_LOCATION_ID.
// Returns only start and doctor. Logs status and duration only.

type Slot = { start: string; doctor: 'tt' | 'ps' };
let cache: { at: number; body: { date: string | null; slots: Slot[] } } | null = null;

type Env = Record<string, string>;
let E: Env = {};
const env = (k: string) => E[k] ?? '';
const headers = { 'content-type': 'application/json', 'cache-control': 'public, max-age=300' };

const QUERY = `query Slots($userIds: [String], $dateRange: AvailabilitySlotsDateRange!) {
  availabilitySlots(userIds: $userIds, dateRange: $dateRange) {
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
    body: JSON.stringify({ query: QUERY, variables: { userIds: Object.keys(ids), dateRange: { start: now.toISOString(), end: end.toISOString() } } }),
  });
  if (!r.ok) throw new Error(`semble ${r.status} ` + (await r.text()).slice(0, 500));
  const j = await r.json();
  if (j.errors) throw new Error('semble: ' + j.errors.map((e: { message: string }) => e.message).join('; '));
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

export const onRequestGet = async ({ env: e, request }: { env: Env; request: Request }) => {
  E = e;
  const debug = new URL(request.url).searchParams.get('debug') === '1';
  if (new URL(request.url).searchParams.get('debug') === 'schema') {
    const q = '{ a: __type(name: "AvailabilitySlot") { fields { name type { name kind ofType { name kind } } } } b: __type(name: "AvailabilitySlotData") { fields { name type { name kind ofType { name kind } } } } c: __type(name: "AvailabilitySlotsDateRange") { inputFields { name type { name kind ofType { name } } } } }';
    const r = await fetch('https://open.semble.io/graphql', { method: 'POST', headers: { 'content-type': 'application/json', 'x-token': env('SEMBLE_API_KEY') }, body: JSON.stringify({ query: q }) });
    return new Response(await r.text(), { headers });
  }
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
