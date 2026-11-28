# next-slots

Returns the next available GP times for the home page and the GP page. Server only.

- Method: GET, no parameters. Public, CORS limited to the site's origin.
- Secrets: `SEMBLE_API_KEY`, `SEMBLE_USER_TT`, `SEMBLE_USER_PS`, `SEMBLE_LOCATION_ID`.
- Calls `https://open.semble.io/graphql` with `availabilitySlots`, `userIds` both doctors, `locationIds` the clinic, `dateRange` now to 14 days ahead (end exclusive).
- Keeps slots that start at least 2 hours from now, inside opening hours.
- Returns `{ "date": "2026-11-23", "slots": [{ "start": "2026-11-23T09:30:00Z", "doctor": "tt" }] }`, at most four, alternating doctors where both have times.
- Cache 5 minutes in memory; on a Semble error return the last good response if under 1 hour old, otherwise `{ "slots": [] }` with status 200.
- Logs: status and duration only.
- Test: response contains only `date`, `slots[].start`, `slots[].doctor`.
