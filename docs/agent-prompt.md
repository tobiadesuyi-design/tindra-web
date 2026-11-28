# Agent prompt

Give to the coding agent working in the `tindra-web` repo at the start of each phase, with the phase file.

---

You are building the TINDRA Private GP website in this project, 1:1 with `prototype/index.html`. Read `AGENTS.md`, then `docs/ui-contract.md`, `docs/design.md`, `docs/build.md` sections 1 to 5 and 11, `docs/semble.md`, and the phase file I've attached.

Work only on the phase I've attached. For each step: build it, compare it with `prototype/img/desktop` and `prototype/img/phone` at 1440 and 390 wide, build every state listed in `docs/build.md` section 9, then run `scripts/check.sh`. Do not move to the next step while a picture or check fails.

Rules that override anything else:

- Copy every word from the prototype. Do not write new copy. If a word is missing, ask me.
- The two doctors have equal standing. Same size, same treatment, order from `lib/doctorOrder.ts`. Presh is never "Precious".
- Booking and payment are Semble's. Build our frame around Semble's iframe; never build a calendar, a details form or a payment form.
- No patient data in the site, functions, logs or analytics. The Semble API key is used only in the `next-slots` edge function.
- No middle dots, no em dashes, no sparkle icons, no shadowed cards, no small-caps labels, no stock people as the doctors.

When the phase is done, update `docs/tasks/_status.md`, list anything you could not match and why, and list the owner questions still open. Stop there.
