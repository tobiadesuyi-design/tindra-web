## TINDRA website

TINDRA Private GP is the website for an independent private GP and skin practice at Westland Medical Centre, Hornchurch, run by Dr Tatiana Tuyindi and Dr Preshgena Sekaran (known as Presh). Booking, patient details and payment belong to Semble; the website hands off to Semble's embedded booking form and never stores patient data.

Sources of truth, highest first: `contracts/tokens.json` (values), `contracts/content.json` (prices, details, names), `contracts/semble-forms.json` (booking), `contracts/routes.json` (pages), `prototype/index.html` (layout and copy, 1:1), then the `docs/*.md` files. `docs/semble.md` wins on how booking works.

UI: match the prototype at 1440 and 390 wide within 2 px; Playwright screenshot tests at a 1 % pixel threshold. Build every state. No invented colours, sizes or copy.

Equal standing: the two doctors always appear with identical size, weight, treatment and wording. Wherever they appear together, Dr Preshgena Sekaran comes first, then Dr Tatiana Tuyindi, set once in `lib/doctorOrder.ts`. Presh is never written as "Precious".

Data: no patient data in the website, its database, its logs or its analytics. The Semble API key lives only in a Supabase secret and is used only by the `next-slots` edge function. Never call the Semble API from the browser.

Never: stock or generated photos of people presented as the doctors; sparkle icons; small-caps eyebrow labels; floating shadowed cards; tick-mark trust rows; middle-dot separators; em dashes; "X, not Y" slogans; modals for errors; red except for emergencies and errors.

Ask first: any change to booking terms, prices, regulated wording (CQC, GMC, emergency notice), or anything that would send data to a new third party.

Writing: British English, sentence case, no em dashes, in code comments and docs as well as UI copy.

Checks: `scripts/check.sh`, lint, type checks, tests and visual tests before every commit.

## Parked 28 Nov
Driver medicals are parked for launch: no /medicals page, no medical booking reason, 18 Semble forms. The prototype keeps forms and letters on the fees table.
