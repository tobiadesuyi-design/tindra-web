# Build document

Verdict: build the TINDRA website as a static-first React site in a GitHub repo, hosted on Cloudflare Pages, 1:1 with the v51 prototype, with Semble's embedded booking form doing booking and payment, and one Cloudflare Pages Function reading next available times. Six phases, P0 to P5. Nothing in the website holds patient data, so there is no database of patients, no accounts and no login.

## Contents

1. Scope and decisions
2. Users and the jobs they come with
3. Information architecture
4. Stack and repo layout
5. Data and privacy
6. Routes
7. Main flows
8. Integrations
9. States catalogue
10. Non-functional requirements
11. Phases
12. Open questions for the owners

## 1. Scope and decisions

### In scope

- Every page in the prototype: home, GP appointments, skin (hub, conditions, skin peels), other services (women's health, men's health, health checks, blood tests, sexual health, medicals and reports), for our patients, contact, urgent care, five legal pages.
- The booking flow: step 1 ours, step 2 a Semble form inside our frame, confirmation ours.
- Next available times on the home page and GP page, from Semble's API.
- Contact form that emails the clinic inbox and stores nothing.
- Cookieless analytics of page views and booking steps.
- SEO: page titles and descriptions, `MedicalClinic` and `FAQPage` structured data, sitemap, local business details.
- The two doctors' photos from their LinkedIn profiles, cropped to the prototype's 4:5 frame, until a proper shoot.

### Out of scope

- Patient accounts, a patient portal, changing or cancelling bookings on our site. Semble's emails do this.
- Our own calendar or payment.
- The "Your booking" and "Before you come" screens. They are Semble's; the prototype shows them as the brief for Semble's settings.
- Online booking for peels. They start with an assessment.
- A blog, newsletter or marketing automation.

### Decisions already made

| Decision | Choice | Source |
|---|---|---|
| Build and hosting | GitHub repo built by a coding agent; Cloudflare Pages hosting; Cloudflare Pages Functions for two server functions; all free tiers | Tobi, 28 November (previously Lovable) |
| Booking and payment | Semble online booking form, embedded, Semble Pay | Tobi, `semble.md` |
| Doctors | equal standing everywhere; Dr Sekaran listed first, then Dr Tuyindi | owners, 27 November (previously random order) |
| Presh | "Dr Preshgena Sekaran, known as Presh"; never "Precious" | owners |
| Proposition | "Seen soon. Heard properly." | brand book |
| Type | DM Serif Display for display, Inter Tight for everything else | brand book |
| Colour | navy `#1E2B40` on warm off-white `#F8F6F2`; bronze `#86602F` for prices; red only for emergencies and errors | prototype v41 |
| Patients | adults only, 18 and over | owners |
| Prices | GP £95 for 30 minutes, £175 for 60, same in clinic or by video; skin £125; peels £225, £135, £95, each with a course of three; driver medical £85; other fees in `content.json` | prototype v41 |
| Facials | dropped; a doctor's half hour earns more as a GP appointment | owners, 22 November |
| Peels | bookable online; every peel starts with a skin check; refunded if unsuitable | owners |
| Cancellation | free up to 24 hours before; see `docs/booking-terms.md` | owners |
| Photography | doctors from LinkedIn for launch; no stock people presented as the doctors | Tobi |
| Domain | tindrahealth.co.uk | prototype |

## 2. Users and the jobs they come with

| Who | Comes because | Needs to leave with | How it should feel |
|---|---|---|---|
| Worried adult, NHS GP wait is weeks | wants to see a GP this week | a booked time, the price paid, knowing who they'll see | relief; nothing to work out |
| Professional with no time | wants a video appointment around work | a video slot, the link by email | quick and certain |
| Person with a skin condition | acne, eczema or psoriasis not getting better | a skin consultation booked, knowing what £125 covers | taken seriously, not sold to |
| Person curious about a skin peel | wants their skin to look better | a clear price, downtime, and whether they need an assessment | calm, clinical, not a spa |
| Woman in perimenopause | wants time to talk it through | to know a GP will listen for 60 minutes | heard |
| Existing patient | needs a follow-up, results, a receipt or a letter | the right route in one tap | looked after |
| Someone unwell now | not sure if this is an emergency | 999, 111 or A&E, straight away | safe |

## 3. Information architecture

```
Header      Private GP, Skin, Other services, Prices, Visit us, 01708 946 095, Book an appointment
Private GP  GP appointments
Skin        Skin (hub) → Skin conditions, Skin peels
Other       Women's health, Men's health, Health checks, Blood tests, Sexual health
Prices      home page section
Visit us    home page section (Find us)
Footer      For our patients, Contact, Urgent care, Privacy, Booking terms, Complaints, Accessibility, Cookies
Booking     /book → /book/details → /book/time → /booked (own header: wordmark and "Exit booking")
```

Layout rules

- Pages use the full header and footer. Booking hides both and shows the booking header.
- Content width 1180 px. Text columns never wider than 680 px.
- At 900 px and wider, the hero splits into copy and the next-available panel; the booking step 1 shows a sticky summary on the right.
- Below 900 px, the summary becomes a bar pinned to the bottom with the total and the button.

## 4. Stack and repo layout

| Layer | Choice |
|---|---|
| App | Vite, React, TypeScript, React Router, Tailwind; static build, pre-rendered pages for search |
| Styling | Tailwind theme generated from `contracts/tokens.json`; no inline colour values |
| Content | `contracts/content.json` and per-page copy in `src/content/*.ts`, copied from the prototype word for word |
| Server | Cloudflare Pages Functions: `/api/next-slots`, `/api/contact` |
| Secrets | `SEMBLE_API_KEY`, `SEMBLE_USER_TT`, `SEMBLE_USER_PS`, `SEMBLE_LOCATION_ID`, `RESEND_API_KEY` in Cloudflare Pages environment variables |
| Email | Resend, from `website@tindrahealth.co.uk` to `hello@tindrahealth.co.uk` |
| Analytics | Plausible, cookieless, custom event `booking_step` |
| Hosting | Cloudflare Pages, free plan, custom domain, automatic HTTPS; every merge to `main` deploys, every branch gets a preview link |
| Tests | Vitest, Playwright (visual diff at 1 %, widths 390 and 1440) |

```
src/
  app/            router, layout, booking layout
  components/     C-01 to C-18
  pages/          one file per route in routes.json
  booking/        step 1, Semble frame, message listener, booked page
  content/        page copy
  lib/            doctorOrder.ts, sembleForms.ts, analytics.ts, nextSlots.ts
contracts/        from this pack
prototype/        from this pack, never edited
supabase/functions/next-slots, contact
scripts/check.sh
```

## 5. Data and privacy

The website has no tables. It holds:

| What | Where | How long |
|---|---|---|
| Booking choices on step 1 (length, place, doctor) | URL query and `sessionStorage` `tindra.choice` | tab |
| Start time from Semble's `booked` message | `sessionStorage` `tindra.booked` | tab |
| Contact form message | sent by email, not stored | none |
| Analytics | Plausible: path, referrer, `booking_step`, form key | Plausible's retention |

Never log request bodies in the `contact` function. Never send the contact message to analytics.

## 6. Routes

See `contracts/routes.json`. Every route has a title from that file plus " | TINDRA Private GP", and a description copied from the prototype's page intro.

## 7. Main flows

### Book anything

Full journeys, personas and the reason-to-form table are in `docs/journeys.md`.

1. The header and home "Book" buttons go to `/book`: "What can we help with?" Nine reasons. Tapping one opens `/book/details?r=<reason>`.
2. A "Book" button on a service page carries its reason (`?r=skin`, `?r=womens` and so on) and opens `/book/details` directly. Doctor buttons add `?d=tt` or `?d=ps`; price buttons add `?l=30` or `?l=60`.
3. Step 2 adapts to the reason, asks who it's for, and keeps the total visible. "Choose a time" goes to `/book/time`.
4. Step 3: summary bar, heading, doctor chips (First available plus the two doctors in the session's order). The chip picks the form key `gp{l}-{place}-{doctor}`; the Semble form loads below.
5. The patient picks a time, enters details, ticks two boxes, pays in Semble.
6. Semble redirects to `/booked?f=<key>`. The page shows who, where, what happens next, and how to prepare, from the form key and the session.

### Book a peel

Step 2 shows the three peels; step 3 shows no doctor chips. Summary reads "The Perfect Peel, in clinic, £225".

### Next available

Home hero panel calls `next-slots`. Rows show a time and a doctor; tapping opens `/book?d=<doctor>`. On failure or no slots, the panel shows "Usually within a few days" and "Book an appointment".

### Contact

Name, email, phone (optional), topic, message. Sends to `contact`. Success shows the inline confirmation from the prototype. The form says plainly it is not for medical questions.

## 8. Integrations

| Integration | Purpose | Detail |
|---|---|---|
| Semble online booking | booking, details, payment | `semble.md` sections 1 and 2 |
| Semble API | next available times | `semble.md` section 3 |
| Resend | contact emails | one template, plain text |
| Plausible | analytics | cookieless; no consent banner needed for it; cookies page says so |
| Google Maps | "Get directions" link | a link only; no embedded map, no cookies |

## 9. States catalogue

| Screen | States |
|---|---|
| Home next-available panel | loading (skeleton rows), ready, empty or failed (fallback text) |
| Step 1 | default, reason already chosen |
| Step 2 | GP lengths, 60 preselected, fixed service, peel choice, follow-up doctor, someone else, video hidden |
| Step 3 | loading, ready, error (Semble did not load), form switching, peel (no doctor chips) |
| Booked | with time, without time, unknown form key (generic copy) |
| Contact | default, sending, sent, failed (keeps the message, shows the phone number) |
| Peels | default |
| Mobile menu | closed, open |
| FAQ | closed, open; several may be open |

## 10. Non-functional requirements

| Area | Target |
|---|---|
| Performance | LCP under 2.0 s on a mid-range phone on 4G; JS under 150 KB gzipped before the Semble frame |
| Accessibility | WCAG 2.2 AA; 44 px targets; visible focus; reduced motion honoured |
| Browsers | last two versions of Safari iOS, Chrome Android, Chrome, Safari, Edge, Firefox |
| Layout | no horizontal scroll from 320 to 1920 px; no cut-off text |
| SEO | each page indexable except `/book/time` and `/booked` (noindex) |
| Security | CSP allowing `frame-src https://online-booking.semble.io`; `frame-ancestors 'self'`; no third-party scripts but Plausible |
| Privacy | no patient data in the site, functions, logs or analytics |

## 11. Phases

| Phase | Name | Screens |
|---|---|---|
| P0 | Project, tokens and shell | header, footer, booking header, routes |
| P1 | Pages | H1, G1, K1 to K3, O1 to O5, P1, C1, C2, L1 to L5 |
| P2 | Booking with Semble | B1, B2, B3, B4 |
| P3 | Live data and forms | home panel, G1 slots, contact |
| P4 | Photos, SEO, accessibility | all |
| P5 | Launch | all, on the live domain |

## 12. Open questions for the owners

1. CQC: which registered provider runs TINDRA's private service? See `compliance.md`. And the ICO registration number.
2. Semble: the 21 form tokens, the API credential, both doctors' user IDs, the location ID.
3. Peels: durations for each, and confirmation that indemnity covers them.
4. Booking terms: owners sign off the draft in `docs/booking-terms.md`.
5. Which inbox receives contact messages?
6. Who holds the domain, and where is its DNS?
7. Both LinkedIn photos at the largest size available.
