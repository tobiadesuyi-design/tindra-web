# TINDRA P5, Launch

## Steps

1. Add tindrahealth.co.uk to Cloudflare Pages as a custom domain; HTTPS; redirect www to the apex.
2. Swap Semble tokens to production forms; confirm redirects use the live domain.
3. One real booking per form, paid and refunded through Semble; check emails, reminders and the video link.
4. Owners sign off prices, terms, privacy, CQC and GMC details on the live site.
5. Owners confirm indemnity covers peels before the peel forms go live.

## Tests and acceptance

- 21 test bookings land on `/booked` and appear in Semble.
- Owners have signed off every page.
- No patient data anywhere in the site, functions, logs or analytics.

## Definition of done

All steps complete, all acceptance met, visual tests pass at 390 and 1440, `check.sh` passes, status line updated in `docs/tasks/_status.md`.
