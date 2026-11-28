# TINDRA P3, Live data and forms

## Steps

1. Write the `next-slots` edge function per `supabase/functions/next-slots/README.md`.
2. Wire C-06 on H1 and G1 to it; skeleton while loading; fallback on failure.
3. Write the `contact` edge function per its README; wire C-18; health-checks waiting list uses the same function.
4. Add Plausible with the `booking_step` event.

## Tests and acceptance

- `next-slots` returns only `start` and `doctor`; contract test enforces it.
- Function failure shows the fallback, never an error.
- Contact sends one plain-text email; nothing stored; no body in logs.

## Owner questions

- Semble API credential, user IDs, location ID.
- Which inbox receives contact messages?

## Definition of done

All steps complete, all acceptance met, visual tests pass at 390 and 1440, `check.sh` passes, status line updated in `docs/tasks/_status.md`.
