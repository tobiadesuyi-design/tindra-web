// Real page addresses. The prototype routes by #hash; the built site uses /paths.
// TR.hash stands in for location.hash, so the booking logic is unchanged.
import { readFileSync } from 'node:fs';

export function routesOf(html) {
  const list = (name) => JSON.parse(html.match(new RegExp(`var ${name}=(\\[[^\\]]*\\])`))[1].replace(/'/g, '"'));
  return { views: list('VIEWS'), pages: list('PAGES') };
}

export function metaOf(html) {
  const src = html.match(/var META=(\{[\s\S]*?\});\s*function setMeta/)[1];
  return new Function(`return ${src}`)();
}

const trScript = (routes) => `<script>(function(){var R=${JSON.stringify(routes)};
function cur(){if(/-sec$/.test(location.hash))return location.hash;var p=location.pathname.replace(/^\\/+|\\/+$/g,'').replace(/\\.html$/,'');if(p==='index')p='';return p?'#'+p:''}
function fire(){window.dispatchEvent(new HashChangeEvent('hashchange'))}
function go(h,rep){h=String(h).replace(/^#/,'');var u=/-sec$/.test(h)?'/#'+h:'/'+(h==='home'?'':h);if(u!==location.pathname+location.hash)history[rep?'replaceState':'pushState'](null,'',u);fire()}
window.TR={get hash(){return cur()},set hash(v){go(v)},go:go,href:function(a){var h=a.getAttribute('href')||'';if(h.charAt(0)==='/'&&h.charAt(1)!=='/'){var p=h.slice(1).split(/[?#]/)[0];return p===''?'#home':(R.indexOf(p)>=0?'#'+p:h)}return h}};
if(location.hash.length>1&&R.indexOf(location.hash.slice(1))>=0)history.replaceState(null,'','/'+(location.hash==='#home'?'':location.hash.slice(1))+location.search);
window.addEventListener('popstate',fire);
window.addEventListener('click',function(e){if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var a=e.target.closest&&e.target.closest('a[href^="/"]');if(!a||a.target||a.hasAttribute('download'))return;var t=TR.href(a);if(t.charAt(0)!=='#')return;e.preventDefault();go(t)});
})();</script>`;

export function toPaths(code, routes) {
  return code
    .replace(/location\.hash/g, 'TR.hash')
    .replace(/history\.replaceState\(null,'','#patients'\)/g, "history.replaceState(null,'','/patients')")
    .replace(/a\.getAttribute\('href'\)/g, 'TR.href(a)')
    .replace(/href="#([a-z-]+)"/g, (m, r) => (r === 'home' ? 'href="/"' : routes.includes(r) ? `href="/${r}"` : m));
}

export function withRouter(html, routes) {
  return html.replace('<head>', '<head>' + trScript(routes));
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function renderRoute(html, r, { views, pages, meta, site }) {
  const m = meta[r] || meta.home;
  const isPage = pages.includes(r);
  const url = site + (r === 'home' ? '/' : '/' + r);
  const noindex = /^book/.test(r) || r === '404';
  const head = [
    `<title>${esc(m[0])}</title>`,
    `<meta name="description" content="${esc(m[1])}">`,
    noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website"><meta property="og:site_name" content="TINDRA Private GP">`,
    `<meta property="og:title" content="${esc(m[0])}"><meta property="og:description" content="${esc(m[1])}"><meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${site}/img/tindra-logo.png"><meta property="og:locale" content="en_GB">`,
  ].join('\n');
  let out = html.replace('</head>', head + '\n</head>');
  if (isPage) {
    const tpl = html.match(new RegExp(`<template id="tpl-${r}">([\\s\\S]*?)</template>`));
    if (tpl) out = out.replace('<div id="pageBody"></div>', `<div id="pageBody">${tpl[1]}</div>`);
  }
  const target = isPage ? 'page' : views.includes(r) ? r : 'home';
  out = out.replace(/<main id="v-([a-z-]+)" data-view( hidden)?>/g, (mm, v) => `<main id="v-${v}" data-view${v === target ? '' : ' hidden'}>`);
  return out;
}
