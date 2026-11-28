# TINDRA website

Private GP and skin clinic at Westland Medical Centre, Hornchurch. TINDRA is a trading name of Dr Tuyindi Dr Sekaran Ltd, company number 17406756.

## What is here

| Folder | What |
|---|---|
| `site/index.html` | The signed-off site (prototype v53), every page and state |
| `src/live.js` | Live layer: Semble booking form, next available times, contact form |
| `scripts/build.mjs` | Builds `dist/` and writes the Semble form tokens into the page |
| `functions/api` | Cloudflare Pages Functions: `next-slots` (Semble times) and `contact` (emails the clinic) |
| `contracts/` | Prices, Semble forms, routes, design tokens. Sources of truth |
| `docs/` | The build pack |

## Launch path

1. **Now:** the signed-off site goes live as it is, with `live.js` swapping the simulated time picker for Semble's real form. Any form without a token shows "call us" instead.
2. **Later:** the React rebuild in `docs/build.md`, phases P0 to P5, replaces `site/` page by page.

## Cloudflare Pages

- Build command `npm run build`, output `dist`, Node 20.
- Environment: `NEXT_SLOTS_URL=/api/next-slots`, `CONTACT_URL=/api/contact`, `PLAUSIBLE_DOMAIN` (optional).

## Cloudflare secrets

`SEMBLE_API_KEY`, `SEMBLE_USER_TT`, `SEMBLE_USER_PS`, `SEMBLE_LOCATION_ID`, `RESEND_API_KEY`, `CONTACT_TO`, set as encrypted environment variables on the Pages project. Never in the repo, never in chat.

## Turning on a Semble form

Paste its token into `contracts/semble-forms.json` under the matching key, commit, and Cloudflare redeploys.

## Checks

`npm run check` before every commit.
