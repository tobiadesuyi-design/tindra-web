// contact: emails a website message to the clinic inbox. Stores nothing, logs no message content.
// Secrets: RESEND_API_KEY, CONTACT_TO, SITE_ORIGIN.

const env = (k: string) => Deno.env.get(k) ?? '';
const ORIGIN = env('SITE_ORIGIN') || 'https://tindrahealth.co.uk';
const cors = { 'access-control-allow-origin': ORIGIN, 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'POST' };
const TOPICS = ['booking', 'prices', 'peels', 'health-checks', 'other'];
const hits = new Map<string, number[]>();

const reply = (status: number, body: Record<string, unknown> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'content-type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return reply(405);

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 36e5);
  if (recent.length >= 5) return reply(429);
  hits.set(ip, [...recent, now]);

  let b: Record<string, string>;
  try { b = await req.json(); } catch { return reply(400, { field: 'body' }); }
  if (b.website) return reply(200); // honeypot

  const name = (b.name ?? '').trim(), email = (b.email ?? '').trim(), message = (b.message ?? '').trim();
  const topic = TOPICS.includes(b.topic) ? b.topic : 'other';
  if (!name || name.length > 100) return reply(400, { field: 'name' });
  const phone = (b.phone ?? '').trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(400, { field: 'email' });
  if (!email && !/^[+\d][\d\s()-]{8,}$/.test(phone)) return reply(400, { field: 'contact' });
  if (!message || message.length > 2000) return reply(400, { field: 'message' });

  const text = `From: ${name}\nEmail: ${email || 'not given'}\nPhone: ${phone || 'not given'}\nTopic: ${topic}\n\n${message}`;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env('RESEND_API_KEY')}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: 'TINDRA website <website@tindrahealth.co.uk>', to: [env('CONTACT_TO')], ...(email ? { reply_to: email } : {}), subject: `Website: ${topic}`, text }),
  });
  console.log(JSON.stringify({ status: r.status }));
  return r.ok ? reply(200) : reply(502);
});
