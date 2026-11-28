# Semble connection

Verdict: connect Semble in two ways and no more. Semble's own online booking form, embedded in our booking frame, takes the time, the patient's details and the payment. A small server function reads the next available times from Semble's API for the home page. Nothing else touches Semble. The website never sees, stores or sends patient data.

## Why this shape

- Semble's online booking form can be shared as a URL or embedded as an iframe, and a practice can create any number of forms, each scoped to chosen locations, appointment types and clinicians.
- If payment is switched on for a form, the patient pays before the booking completes. That is Semble Pay doing the regulated, PCI-scoped part, not us.
- Semble's public API is GraphQL at `https://open.semble.io/graphql`. Its `availabilitySlots` query returns bookable slots for chosen users within a date range, after subtracting bookings and unavailability. That is all the home page needs.
- The API could also create bookings, but we could not confirm that a custom flow can take payment through Semble Pay. Building our own calendar would mean holding patient details, taking on payment risk and rebuilding what Semble already does. Not worth it.

## The three connections

| # | Connection | What it does | Where it runs | Patient data |
|---|---|---|---|---|
| 1 | Embedded booking form | Doctor's calendar, times, patient details, custom tick boxes, payment, confirmation email | Semble iframe inside `/book/time` | Stays in Semble |
| 2 | Redirect and messages | After payment, Semble sends the patient to our `/booked` page; the iframe also posts booking status for analytics | Semble form settings, browser | None crosses |
| 3 | Next available times | Reads the next free slots for each doctor for the home page and the private GP page | Supabase edge function `next-slots`, server only | None; times only |

## 1. Embedded booking form

### One form per service and doctor choice

Semble forms cannot be preselected with URL parameters, and when a form lets patients pick a clinician, Semble lists clinicians in the order they were added, which cannot be changed. That would always put one doctor first. So the doctor choice happens on our side, and each choice opens its own form.

Each form is one appointment type, for one doctor or for either. The patient says what it's about on step 1, chooses length and place on step 2, chooses the doctor with our chips on step 3, and the iframe below the chips loads that form. The reason picks the form and goes no further; see `journeys.md`.

| Form key | Appointment type in Semble | Price | Doctor | "Book with a specific clinician" |
|---|---|---|---|---|
| gp30-clinic-tt | GP appointment, 30 minutes, in clinic | £95 | Dr Tuyindi | ticked, only her linked |
| gp30-clinic-ps | GP appointment, 30 minutes, in clinic | £95 | Dr Sekaran | ticked, only her linked |
| gp30-clinic-any | GP appointment, 30 minutes, in clinic | £95 | First available | unticked |
| gp30-video-tt / -ps / -any | GP appointment, 30 minutes, by video | £95 | as above | as above |
| gp60-clinic-tt / -ps / -any | GP appointment, 60 minutes, in clinic | £175 | as above | as above |
| gp60-video-tt / -ps / -any | GP appointment, 60 minutes, by video | £175 | as above | as above |
| skin-tt / -ps / -any | Skin consultation and treatment plan, in clinic | £125 | as above | as above |
| peel-perfect | The Perfect Peel, in clinic | £225 | Dr Tuyindi linked in Semble; site says "one of our GPs" | unticked |
| peel-obagi | Obagi Blue Peel Radiance, in clinic | £135 | as above | unticked |
| peel-neostrata | Neostrata Peel, in clinic | £95 | as above | unticked |
| medical-tt / -ps / -any | Driver medical (HGV, bus or taxi), 30 minutes, in clinic | £85 | Dr Tuyindi, Dr Sekaran, either | as for GP forms |

Fifteen GP and skin forms, three peel forms and three driver medical forms: 21 in all. Every peel appointment starts with a short skin check; if a peel isn't right, the GP doesn't go ahead and refunds it in Semble. The peel forms list no doctor on the website, so the site never shows one GP doing more than the other.

The full list with token slots and redirects is `contracts/semble-forms.json`. The code reads only that file; no token appears anywhere else.

### The embed

```tsx
<iframe
  title="Secure booking with Semble"
  src={`https://online-booking.semble.io/?token=${form.token}`}
  allow="payment"
  className="semble-frame"
/>
```

- `allow="payment"` is required, or Apple Pay and Google Pay fail inside the frame.
- The frame sits inside the "Secure booking" panel (C-12), under our doctor chips. Height starts at 960 px on laptop and 1200 px on phone; there is no resize message from Semble, so the panel scrolls inside the page, never inside a nested scroll.
- Changing the doctor chip swaps the token and shows the loading state until the iframe fires `load` or a `selecting` message, whichever comes first. If neither arrives in 12 seconds, show the error state with the phone number.

### What the prototype shows versus what Semble draws

The prototype's step 2 (`book-time`) draws the doctor chips, days, times, details and the pay button. In the live site:

| Prototype element | Live owner |
|---|---|
| Summary bar ("30 minutes, in clinic, £95", Change) | ours |
| Heading, intro line | ours |
| Doctor chips, Dr Sekaran first | ours; switch the form |
| Day strip, times, details, tick boxes, pay button | Semble, inside the frame |
| Loading and error states | ours, around the frame |

Style Semble's form to sit quietly inside ours: in Semble's online booking settings, set the brand colour to `#1E2B40` and upload the wordmark. If the clinic buys Semble's OnBrand add-on, match fonts too.

### Tick boxes inside Semble

Add two required custom tick boxes to every form. Their wording is fixed and matches the prototype:

1. "I understand TINDRA is not an emergency service. In an emergency I'll call 999."
2. "I've read the booking terms, including the 24 hour cancellation policy."

## 2. Redirect and messages

### Redirect

Each form's "Confirmation redirect link" points at our confirmation page with the form key, so the page knows what was booked without any patient data:

```
https://tindrahealth.co.uk/booked?f=gp30-clinic-ps
```

Semble's confirmation text box must be empty, because a form cannot have both a confirmation message and a redirect.

The redirect may load inside the iframe. `/booked` checks `window.top !== window.self` and, if framed, sets `window.top.location.href` to its own URL. Same origin, so this is allowed.

### Messages

The iframe posts a `bookingStatus` of `selecting`, `selected` or `booked`, with the product name, price, start time, location and practitioner. We listen, check the origin is exactly `https://online-booking.semble.io`, and do two things:

- send `booking_step` (`selecting`, `selected`, `booked`) and the form key to analytics. Never the start time, never the practitioner, never anything typed by the patient.
- on `booked`, keep `bookingStart` in `sessionStorage` under `tindra.booked` so `/booked` can say "Dr Sekaran will see you on Tuesday 24 November at 10am." Cleared when the tab closes.

Redirect-based payment methods leave the iframe, so `booked` may not fire. `/booked` must read well without the time: "Dr Sekaran will see you soon. Your confirmation email has the time."

## 3. Next available times

Edge function `next-slots`, called by the home page hero panel and the private GP page.

1. Signs in with the Semble Settings API credential held in the Supabase secret `SEMBLE_API_KEY`.
2. Runs `availabilitySlots` for both doctors' Semble user IDs, location `Westland Medical Centre`, from now to 14 days ahead.
3. Returns at most four slots, alternating doctors where possible, as `{ start, doctor: "tt" | "ps" }`. No patient fields exist in the query.
4. Caches the response for 5 minutes. Semble allows 240 requests a minute; we will use well under one.

The home panel shows the next times with the doctor's name. Tapping a row goes to `/book` with that doctor preselected; the patient picks the same time inside Semble. If the function fails or returns nothing, the panel shows "Usually within a few days" and the booking button, never an error.

## What we do not build

- No custom calendar, no `createBooking`, no patient records.
- No webhooks at launch. If the clinic later wants a booking count on a dashboard, subscribe to `booking.created` and store only the date and form key.
- No patient portal. Change and cancel links come in Semble's own confirmation email. Our "For our patients" page explains this.
- The "Before you come" form in the prototype is a Semble patient questionnaire, sent by Semble after booking. We build nothing for it.

## Clinic set-up checklist

For Tatiana or Presh, with Semble admin access. About 45 minutes.

1. **Appointment types.** Create the nine appointment types in the table above, with durations and prices. Video types use Semble's video consultation.
2. **Availability.** Set each doctor's bookable hours at Westland Medical Centre. Confirm the practice is on the New Semble Appointment System; `availabilitySlots` needs it.
3. **Payments.** Switch on Semble Pay for online booking, with Apple Pay and Google Pay.
4. **Booking forms.** Create the 21 forms named in `semble-forms.json`. For each: one location, one appointment type, the doctor rule shown, the two tick boxes, the redirect link, an empty confirmation text box.
5. **Tokens.** Copy each form's online booking URL token into `semble-forms.json`, or send them to Tobi.
6. **Brand.** Set the booking form colour and upload the TINDRA wordmark.
7. **API.** Settings, then API access: create a Settings API credential for the website. If it is not offered on your plan, email support@semble.io to request one. Send it to Tobi through a password manager, never by email or chat.
8. **User IDs.** Send both doctors' Semble user IDs, and the location ID for Westland Medical Centre.
9. **Emails.** Check Semble's confirmation and reminder emails mention TINDRA, the address, parking and the video link.

## Questions for Semble support

1. Can an online booking URL preselect a date or slot? If yes, the home panel rows can open straight onto the chosen time.
2. Does a Settings API credential cover `availabilitySlots`, or does it need a user sign-in token (12 hours)?
3. Can the iframe report its height, so the frame can size to its content?

## Tests

- Every form key in `semble-forms.json` has a token, a price matching `content.json`, and a redirect to `/booked?f=<key>`.
- Message listener ignores any origin but `https://online-booking.semble.io`.
- `/booked` renders with and without `tindra.booked` in session storage, framed and unframed.
- `next-slots` returns only `start` and `doctor`; contract test fails on any other field.
- One real booking per form on the live site before launch, refunded through Semble.

## Live set-up, 28 November

Done in Semble by Claude on 28 November:

- Users: Dr Preshgena Sekaran and Dr Tatiana Tuyindi, Manager and Clinician, minimum patient age 18. Invites sent; slots only show once each accepts. Tobi is Manager, not a clinician.
- Location: "TINDRA at Westland Medical Centre", Westland Avenue, Hornchurch RM11 3SD, minimum age 18 (was 15 Basil Street).
- Products: GP 30 and 60 minutes, in clinic and by video (£95, £175); skin consultation (£125, 30 min); The Perfect Peel (£225, 45 min), Obagi Blue Peel Radiance (£135, 30 min), Neostrata Peel (£95, 30 min). Online payment off until Semble Pay is set up; then switch each to pre-payment.
- Hours (placeholder): Tue Dr Sekaran 9am to 5pm; Thu Dr Tuyindi 12pm to 8pm; Sat both 9am to 1pm. Weekly, from 28 November.
- Booking forms: 9 live, each 2 hours minimum notice, 24 hours cancellation notice, the two required tick boxes, redirect to /booked?f=key. Doctor-specific keys share the either-doctor form for now; the patient picks the doctor inside Semble. gp30-clinic-ps has its own form.
- Sample products (children, vaccines, ECG and others) are still there. Semble only offers delete; waiting on the owners.

### Later on 28 November

- General: practice name "TINDRA Private GP", email sender "TINDRA", SMS sender "TINDRA", CQC number 1-1400152028 (Westland). Practice emails still Tobi's Gmail until the domain's email exists.
- Branding: TINDRA plaque logo (500 px PNG) and brand colour #1E2B40.
- Patient messages, all in TINDRA wording: booking confirmation (clinic and video), reminder email and text 24 hours before (clinic and video), cancellation emails, and a follow-up email 2 days after every appointment.
- Doctors: alerts on for new bookings, tasks and lab results.
- Extra fees added as products: fit note £20, letter £40, repeat prescription £20, insurance claim form £45, medical report from £150.

## Booking link limits, checked 28 November

- The online booking page reads only three URL options besides the token: `doctorId`, `bookableProductId` and `locationId`. It cannot open on a set date or time.
- So a time shown on the site opens that doctor's diary (`doctorId`), not the exact time. The patient taps the time again there.
- The booking page currently shows "No available appointments" for 28 to 30 November, while the API returns Saturday times. Likely cause: the doctors have not yet accepted their Semble invites, or online booking availability is not linked to them. Check again once they accept.

## Payment on, 28 November

- Semble Pay is connected (Settings, Integrations). Card, Apple Pay, Google Pay and Klarna are on for online booking.
- All 8 bookable products now use "Enable pre-payment for online booking": GP 30 and 60 minutes in clinic and by video, skin consultation, and the three peels.
- Extra fees (fit note, letters, forms, reports) are charged at the appointment. Peel courses are paid in clinic at the first peel.
