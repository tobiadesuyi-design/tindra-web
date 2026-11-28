# Design

## The idea

A family doctor, done properly. TINDRA should feel like the best small practice you have been to: a plaque by the door, a doctor who has time, a clear price on the wall. Warm and assured, plain-speaking, local and personal, quietly modern. Not luxury, not a wellness spa, not a women's clinic, not an app.

Proposition: **Seen soon. Heard properly.**

## Brand

| Element | Rule |
|---|---|
| Wordmark | TINDRA in spaced capitals over PRIVATE GP, inside a thin navy frame like a door plaque. SVG only. |
| Display type | Figtree 600, tight tracking. Headlines. (Changed 28 Nov from DM Serif Display; the logo alone keeps Libre Caslon Display.) |
| Text type | Figtree 400, 500, 600. Everything else. |
| Ground | `#F8F6F2` warm off-white, with `#EFEBE4` bands. |
| Ink | navy `#1E2B40`; secondary `#4E5666`; tertiary `#5E6573` (passes AA at 15 px). |
| Accent | bronze `#86602F`, for prices only. |
| Emergency | `#A3341F`, for the emergency notice and form errors only. |
| Corners | 2 px. Nothing rounder. |
| Shadows | none. Separation comes from bands and 1 px lines. |

## Photography

- Launch: each doctor's LinkedIn photo, cropped 4:5, face centred in the top third, converted to the same warm grade, shown at identical sizes. If either photo is under 600 px tall, both are shown at the smaller size.
- After the shoot: real photos of the room, the entrance and a consultation replace the two stock scenes on the home page.
- No stock photos of people anywhere. The doctors' section sits directly under the hero, so their own photos are the first faces patients see.
- Shoot list for later: the consulting room, the entrance and sign, the waiting area, a consultation with a real patient's written consent.

## Equal standing

The two doctors are partners. Everywhere they appear together:

- same photo size, same crop, same grade
- same name format: "Dr Tatiana Tuyindi" and "Dr Preshgena Sekaran", then "GP, GMC 7493538" and "GP, known as Presh, GMC 7561266"
- same number of words in any bio, within two
- order fixed: Dr Sekaran first, then Dr Tuyindi (`lib/doctorOrder.ts`), used by the doctor cards, the chips, the follow-up choice and the structured data
- "First available" always comes first in the chips, because it is not a doctor

## Layout

- Phone first, single column, 20 px gutters.
- From 900 px: hero splits 7:5 (copy, next-available panel); service lists go to three columns; doctor cards sit side by side.
- Section spacing 120 px on laptop, 72 px on phone.
- One primary button per screen area. The header's "Book an appointment" is always visible on laptop; on phone it is "Book".

## How each step should feel

| Step | Feeling | What makes it |
|---|---|---|
| Landing | "I can be seen this week" | the next times, with names, above the fold |
| Choosing | "I know what I'm paying" | price on every option, total always visible |
| Doctor and time | "This is secure, and it's still TINDRA" | our summary and chips around Semble's frame, the frame labelled "Secure booking" |
| Booked | "Done. I know what happens next" | who, when, where, what to bring, how to change it |
| Unwell now | "I know where to go" | 999, 111, nearest A&E, nothing else |

## Copy rules

- British English, sentence case, no em dashes, no middle dots.
- Say the price. Say what costs extra before it costs extra.
- Write as the practice ("we", "your GP"), never as a brand.
- No meta copy ("Learn more about our services"), no exclamation marks, no "simply".
- Headlines are the patient's question or the answer to it.

## Motion

Only to confirm a choice: 150 ms colour change on selection, 240 ms for the mobile menu and FAQ. Nothing animates on scroll. `prefers-reduced-motion` turns all of it off.

## Accessibility

- AA contrast everywhere; the bronze is never used for text under 15 px on surface bands.
- Choice cards are real radio inputs; chips are buttons with `aria-pressed`.
- The Semble iframe has a `title`. The booking page has a skip link to it.
- The phone number is a `tel:` link everywhere.
