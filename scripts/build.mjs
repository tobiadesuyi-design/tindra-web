// Builds dist/ for Cloudflare Pages: the signed-off site, the live layer and the Semble form tokens.
import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync } from 'node:fs';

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
const plausible = process.env.PLAUSIBLE_DOMAIN
  ? `<script defer data-domain="${process.env.PLAUSIBLE_DOMAIN}" src="https://plausible.io/js/script.tagged-events.js"></script>\n<script>window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}</script>\n`
  : '';
const inject = `${plausible}<script>window.TINDRA_CONFIG=${JSON.stringify(config)}</script>\n<script src="/live.js" defer></script>\n</body>`;
html = html.replace(/<\/body>(?![\s\S]*<\/body>)/, inject);

mkdirSync('dist', { recursive: true });
if (existsSync('public')) cpSync('public', 'dist', { recursive: true });
writeFileSync('dist/index.html', html);
cpSync('src/live.js', 'dist/live.js');
console.log(`Built dist: ${Object.keys(config.forms).length} of ${forms.forms.length} Semble forms have tokens`);
