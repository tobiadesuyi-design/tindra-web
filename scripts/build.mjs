// Builds dist/ for Cloudflare Pages: the signed-off site, the live layer and the Semble form tokens.
import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync } from 'node:fs';
import { routesOf, metaOf, toPaths, withRouter, renderRoute } from './routes.mjs';

const forms = JSON.parse(readFileSync('contracts/semble-forms.json', 'utf8'));
const config = {
  iframeBase: forms.iframe_base,
  allowedOrigin: forms.allowed_origin,
  forms: Object.fromEntries(forms.forms.filter(f => f.token).map(f => [f.key, f.token])),
  nextSlotsUrl: process.env.NEXT_SLOTS_URL || '/api/next-slots',
  contactUrl: process.env.CONTACT_URL || '',
};

let html = readFileSync('site/index.html', 'utf8');
html = html.replace('Nothing is charged in this prototype.', '');
const an = JSON.parse(readFileSync('contracts/analytics.json', 'utf8'));
const analytics = `<script>window.TINDRA_ANALYTICS=${JSON.stringify({ token: an.posthog_token, host: an.posthog_host, sdk: an.sdk, hosts: an.hosts })}</script>\n<script type="module" src="/analytics.js"></script>\n`;
const inject = `${analytics}<script>window.TINDRA_CONFIG=${JSON.stringify(config)}</script>\n<script src="/live.js" defer></script>\n</body>`;
html = html.replace(/<\/body>(?![\s\S]*<\/body>)/, inject);

// Real addresses: one pre-built file per page, so search engines and AI crawlers read each page without JavaScript.
const site = JSON.parse(readFileSync('contracts/content.json', 'utf8')).practice.site_url;
const { views, pages } = routesOf(html);
const routes = [...views, ...pages];
const meta = metaOf(html);
html = html.replace(/<title>TINDRA prototype<\/title>\s*/, '').replace(/<meta name="description" content="[^"]*">\s*/, '');
html = withRouter(toPaths(html, routes), routes);

mkdirSync('dist', { recursive: true });
if (existsSync('public')) cpSync('public', 'dist', { recursive: true });
for (const r of routes) writeFileSync(`dist/${r === 'home' ? 'index' : r}.html`, renderRoute(html, r, { views, pages, meta, site }));
writeFileSync('dist/404.html', renderRoute(html, '404', { views, pages, meta, site }).replace(/<title>[^<]*<\/title>/, '<title>Page not found | TINDRA</title>'));
writeFileSync('dist/live.js', toPaths(readFileSync('src/live.js', 'utf8'), routes));
writeFileSync('dist/analytics.js', toPaths(readFileSync('src/analytics.js', 'utf8'), routes));

const indexable = ['home', 'private-gp', ...pages];
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map((r) => `  <url><loc>${site}${r === 'home' ? '/' : '/' + r}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: /book\nDisallow: /book-details\nDisallow: /book-time\nDisallow: /booked\n\nSitemap: ${site}/sitemap.xml\n`);
writeFileSync('dist/_redirects', '/index /  301\n');
const c = JSON.parse(readFileSync('contracts/content.json', 'utf8'));
writeFileSync('dist/llms.txt', `# TINDRA Private GP\n\n> Private GP practice for adults at Westland Medical Centre, Westland Avenue, Hornchurch RM11 3SD. Two GPs: ${c.doctors.map((d) => `${d.name} (GMC ${d.gmc})`).join(' and ')}. Phone ${c.practice.phone}, ${c.practice.email}. Book online.\n\n## Prices\n\n- 30 minute GP appointment: £95\n- 60 minute GP appointment: £175\n- Skin consultation and treatment plan: £125\n- Skin peels: Neostrata £95, Obagi Blue Peel Radiance £135, The Perfect Peel £225\n- Blood tests and sexual health: £95 GP appointment, then tests priced and agreed first\n\n## Pages\n\n${indexable.map((r) => `- [${(meta[r] || meta.home)[0]}](${site}${r === 'home' ? '/' : '/' + r}): ${(meta[r] || meta.home)[1]}`).join('\n')}\n`);
console.log(`Built dist: ${Object.keys(config.forms).length} of ${forms.forms.length} Semble forms have tokens`);
