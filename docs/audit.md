# Launch audit

Update, v51: acted on the competitor gaps: review requests and Google Business Profile ready (`reviews.md`); an other fees table; peel courses of three and Neostrata at £95; a medicals and reports page with driver medicals at £85 and its own booking reason. Update, v49: final professional headshots for both doctors. Update, v48: both doctors' photos in and matched; the health form now fits 320 px screens, so every screen passes every check at every width. Update, v47: Update, v46: stock photos removed, the doctors lead after the hero, and the CQC wording now states Westland Medical Centre's registration.

Verdict: the design and the booking journey are ready to build and connect to Semble. The website is not ready to go live. Nothing left is a design problem; what's left is facts only the owners can supply, a regulatory question that could stop launch, real photography, and the build itself. Everything fixable in the prototype was fixed in v45.

## What was checked

| Check | How | Result |
|---|---|---|
| Layout | 24 screens at 9 widths (320, 360, 390, 414, 768, 1024, 1280, 1440, 1920): 216 renders | no horizontal scroll anywhere |
| Clipped or cut-off text | every visible element, every render | none |
| Script errors | every render, plus every booking journey clicked through | none |
| Accessibility | axe-core, WCAG 2.0 to 2.2 AA plus best practice, on every screen at 390 and 1440 | 0 violations after fixes (one found: invalid list roles on step 1) |
| Tap targets | every control on every screen at 390 and 1440 | all 44 px or more, except GMC links (24 px, meets WCAG 2.2 AA) and inline phone links in sentences |
| Headings | one H1 per screen, no skipped levels | pass |
| Links | every internal link resolves to a real screen | pass |
| Duplicate IDs, image alt text | whole page | pass |
| Copy rules | em dashes, middle dots, "Precious", exclamation marks, US spellings, "click here", "simply", title case | one title-case heading fixed |
| Prices | every price on every page against `content.json` | consistent |
| Equal standing | every place both doctors appear; order, words, size | pass; every pair follows the set order, Dr Sekaran first |
| Structured data | JSON-LD parses; services, offers, FAQ | fixed: removed a sample CQC number, added skin and peels, price range now £95 to £225, added the children question |
| Page titles and descriptions | length, uniqueness, every screen | 10 screens had none and one title was too long; all fixed |
| Journeys | 9 reasons, service-page shortcuts, follow-up, peels, someone else | all route to the right service, price and Semble form |
| Privacy and cookies | page copy against how the site actually works | fixed: cookies page described a consent switch the site won't have; privacy notice was missing lawful basis, processors, retention and the right to complain to the ICO |

## Fixed in v45

1. Step 1 list roles that screen readers would misread.
2. Tap targets on topic "Book" links, peel buttons, "See all times", follow-up links, "Change" and the cancel control.
3. Health checks sign-up overflowed at 320 px; it also had no line saying how the email would be used. Both fixed.
4. Cookies page rewritten for cookieless visitor counts.
5. Privacy notice rewritten: who's responsible, what's collected, lawful basis, who it's shared with, retention, rights, ICO. It no longer names one doctor as the data lead, which broke equal standing.
6. "Within the hour" promise for the health form changed to "Before you come", because Semble's timing is a setting, not a guarantee.
7. Sample CQC number removed from the FAQ and structured data.
8. "Do you see children?" added to the home FAQ and structured data.
9. Titles and descriptions for every screen.
10. "Other Health Services" to "Other health services".

## Competitors

| | TINDRA | Essex Private Doctors, Brentwood | Spire London East | Nuffield, The Holly |
|---|---|---|---|---|
| Price | £95 for 30 min, £175 for 60 | not published on the home page | £120 for 30 min | £120 for 20 min |
| Children | no | yes | yes | yes |
| Hours | to confirm | Mon to Fri from 8am, closing 5pm to 7pm; Sat 8am to 1pm | Mon to Sat, 10am to 8pm | not checked |
| Online booking | live times, pay online | contact page, no live times | online, same day; follow-ups by phone | online |
| Video | yes, same price | not stated | no | face to face only |
| Reviews | none yet | 4.97 from about 800 on Doctify | not compared | not compared |
| Doctors named, GMC shown | yes, both | some | consultant directory | yes |

**Where TINDRA wins:** price for time, live online booking with real times, named doctors, video, continuity.
**Where it loses:** no reviews, adults only, a narrower service list, no photos of the practice.
**Peels:** Obagi Blue Peel Radiance at £135 sits in the local range (about £129 to £160). Neostrata at £135 is high; local clinics list Neostrata peels from about £69 to £99. Recommend £95, or a course of three.

## Cross-functional critique

**Product.** The journey is right. The risk is operational: the site promises things the practice must deliver every day (same-day written summary, reply within one working day, hours). Confirm each one or cut it.

**Design and UI.** Consistent, calm, no AI tells left. Two visual gaps remain and both need real material, not design: the doctor photos, and a real photo of the room and entrance. The map is an illustration; the live build should link to directions rather than draw a map.

**Visual.** The stock consultation and blood pressure photos showed women doctors patients would take for Tatiana or Presh. Both are removed in v46; the doctors' own photos now come straight after the hero. A shoot of the room and entrance adds the rest.

**Research.** Untested with patients. Five people from the target area booking a test appointment on their own phones would catch what no audit can. Half a day.

**Marketing.** No reviews is the biggest commercial gap against a competitor with about 800. Google Business Profile on day one, a review request in Semble's follow-up email, and claim the Doctify listing already showing at Westland Avenue.

**SEO.** Titles, descriptions, structured data and local terms are in place. Missing for launch: real opening hours in structured data, a Google Business Profile matching the site exactly, and pages earning links from local directories.

**Copy.** Plain, patient-side, British English. Leave as is.

**Clinical governance and legal.**
- CQC: TINDRA works under Westland Medical Centre's registration (Essex Medicare LLP, location 1-1400152028). That works only with a written agreement with Westland, and the site must say exactly that, not that TINDRA is registered itself. Several providers are registered at the same address, so confirm it's this one. CQC shows it as not yet inspected.
- Privacy notice, booking terms and complaints process need the owners' sign-off. ISCAS only applies if the practice subscribes.
- Indemnity must cover private GP work and peels.

**Privacy and security.** No patient data in the website by design. Live build needs security headers, the Semble key server-side only, and email domain authentication so contact replies don't land in spam.

**Engineering.** The pack's checks, contract tests and visual tests are in place. The live build must also be tested on a real iPhone and Android phone with the Semble frame, including Apple Pay inside the frame.

## Before it can go live

### Owners must supply or decide

1. CQC: confirm Essex Medicare LLP is the registration you work under, and get the written agreement with Westland.
2. Company number and ICO registration number.
3. Real opening hours and phone hours, and who answers the phone during clinics.
4. Photos: done (v49). Professional matched headshots for both, same framing, light and background. Each doctor signs off her own photo. A shoot of the room and entrance is a nice-to-have, not a blocker.
5. Sign-off on the privacy notice, booking terms and complaints process.
6. Indemnity confirmation for private GP work and peels.
7. Peel durations; sign off Neostrata at £95, the peel course prices and the other fees table (all proposed).
8. Confirm you offer driver medicals (DVLA D4) and the Business Profile set-up in `reviews.md`.
9. Commit to the promises on the site, or tell us to cut them: written summary the same day, reply within one working day.

### Semble set-up (owners, about 45 minutes)

Appointment types, availability, Semble Pay, the 18 booking forms with tick boxes and redirects, brand colour, an API credential, both doctors' user IDs and the location ID. Full steps in `semble.md`.

### Build and launch (us)

1. GitHub repo with the pack; Cloudflare Pages connected; phases P0 to P5.
2. Domain added to Cloudflare Pages, HTTPS, www redirect.
3. Supabase edge functions with secrets: next available times and the contact form.
4. Email domain authenticated for contact messages.
5. Visitor counts without cookies.
6. 18 real test bookings, one per form, paid and refunded.
7. Real-phone testing of the Semble frame and Apple Pay.
8. Google Business Profile, Doctify listing claimed, Search Console with the sitemap.

## Signed off

| Area | Status |
|---|---|
| Journeys and booking flow | ready |
| Visual design | ready |
| Copy | ready, pending owner facts |
| Accessibility | ready |
| SEO foundations | ready, pending hours and Business Profile |
| Semble integration design | ready |
| Regulatory | Westland registration; needs written agreement and confirmation |
| Live website | not started |
