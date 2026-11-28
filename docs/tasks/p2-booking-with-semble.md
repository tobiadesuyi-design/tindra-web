# TINDRA P2, Booking with Semble

## Steps

1. Build B1 (C-19 reason rows) and B2 (C-10, C-13, C-14, C-20), adapting to the reason as in `journeys.md`; choices in the URL query and `sessionStorage`.
2. Build B3: summary bar, heading, C-11 chips, C-12 panel with the Semble iframe (`allow="payment"`). Form key from `lib/sembleForms.ts` reading `semble-forms.json`.
3. Loading until iframe `load` or a `selecting` message; error after 12 s with the phone number.
4. Message listener: origin must equal `allowed_origin`; send `booking_step` to analytics; on `booked` store `bookingStart` in `tindra.booked`.
5. Build B4 from the form key and session; break out of the frame if loaded inside it.
6. Until tokens arrive, a `?demo=1` mode shows the prototype's stand-in calendar, clearly behind the flag, never on production.

## Tests and acceptance

- B1, B2 (every reason), B3 (loading, error, peel) and B4 match pictures.
- Every service page's Book button lands on B2 with the right service and price.
- Contract test: every form key has a token, a price matching `content.json`, and a redirect to `/booked?f=<key>`.
- A test booking on Semble's side lands on `/booked` with the right doctor and service.

## Owner questions

- All 21 form tokens.
- Semble support: can a booking URL preselect a date or slot?

## Definition of done

All steps complete, all acceptance met, visual tests pass at 390 and 1440, `check.sh` passes, status line updated in `docs/tasks/_status.md`.
