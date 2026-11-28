# TINDRA P0, Project, tokens and shell

## Steps

1. Create GitHub repo `tindra-web`; unzip the pack at the root; set up Vite, React, TypeScript and Tailwind; connect the repo to Cloudflare Pages (build `npm run build`, output `dist`), so each branch gets a preview link.
2. Generate the Tailwind theme from `contracts/tokens.json`. Self-host DM Serif Display and Inter Tight (woff2, `font-display: swap`).
3. Build C-01 header, C-02 mobile menu, C-03 booking header, C-04 footer, C-05 buttons.
4. Create every route in `routes.json` as an empty page with its title and description; `/book/time` and `/booked` noindex.
5. Add `lib/doctorOrder.ts`: one constant, `['ps','tt']`, used everywhere both doctors appear.
6. Add `scripts/check.sh` to CI; set up Playwright at 390 and 1440.

## Tests and acceptance

- Header, menu and footer match the prototype pictures at both widths.
- Every route resolves; no horizontal scroll from 320 to 1920 px.
- `check.sh` passes.

## Owner questions

- Is the domain tindrahealth.co.uk, and who holds it?

## Definition of done

All steps complete, all acceptance met, visual tests pass at 390 and 1440, `check.sh` passes, status line updated in `docs/tasks/_status.md`.
