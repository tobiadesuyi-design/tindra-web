# Journeys

Verdict: the v43 booking flow was fast but blind. It asked "how long?" before it knew why someone came, so a patient with eczema clicking "Book a skin consultation" paid for a £95 GP appointment, a peel patient was offered a doctor choice that doesn't exist, and a woman booking for menopause was nudged to 30 minutes. v44 adds one question at the start, "What can we help with?", and lets the rest of the flow follow from the answer. Patients arriving from a service page skip it, so the fast path stays two taps.

## Who comes, and what they need

| Persona | Arrives from | Wants | Outcome they need | How it should feel |
|---|---|---|---|---|
| **Sarah, 38, something new.** A lump, a cough, a worry. NHS appointment is three weeks away. | Google: "private GP Hornchurch" | to be seen this week, by a real doctor | a booked time, the price paid, a name | relief: someone has her |
| **Mark, 52, no time.** Wants a video appointment between meetings. | Home page next-available times | a slot today or tomorrow, by video | a time and a video link | quick and certain |
| **Helen, 49, perimenopause.** Has been fobbed off before. | Women's health page | an hour with someone who listens | 60 minutes booked, knowing it's enough time | heard, not rushed |
| **Dave, 58, men's health.** Put it off for a year. Both GPs are women. | Men's health page | to know he can be examined comfortably | a booked appointment, a chaperone available | at ease |
| **Aisha, 24, acne.** Creams haven't worked. | Skin conditions page | a GP who treats skin, at a known price | a £125 skin consultation booked | taken seriously |
| **Claire, 41, curious about a peel.** Nervous about being sold to. | Skin peels page | the price, the downtime, and whether it's right for her | a peel booked, knowing she won't pay if it isn't right | calm, clinical, no pressure |
| **Tom, 45, blood tests.** Wants "a full blood test". | Blood tests page | to just book the tests | to understand why a GP comes first, and the cost | it makes sense, nothing hidden |
| **Jess, 29, sexual health.** Worried about privacy. | Search, then sexual health page | to be sure it stays private | a booked appointment, video or clinic | safe and discreet |
| **Ruth, 46, booking for her dad, 78.** | Home page | an in-clinic appointment for him, step-free, parking | his appointment booked in his name | competent on his behalf |
| **Sam, 61, returning patient.** Saw Presh last month. | Confirmation email, or "For our patients" | a follow-up with the same doctor | same GP, booked in a minute | recognised |
| **A parent with a poorly 6 year old.** | Search | a GP today | to learn quickly that TINDRA is adults only, and where to go | not misled, not stuck |
| **Kevin, 56, taxi driver.** Licence renewal due. | Search: "taxi medical Hornchurch" | a medical this week, D4 signed | a booked medical, knowing what to bring | sorted, no runaround |
| **Someone very unwell now.** Chest pain. | Search | help now | 999 or A&E, immediately | safe |

## The journey, step by step

| Step | What the patient is asking | What the site does now (v44) | How it should feel |
|---|---|---|---|
| Land | "Can I be seen soon, and how much?" | next times with doctors' names, £95 from, no referral | relief |
| 1. What can we help with? | "Is this the right place for my problem?" | ten plain choices with prices; urgent and child notes under them; phone number | recognised: "that's me" |
| 2. Details | "What exactly am I booking and paying?" | adapts to the answer: lengths, a fixed service, a peel choice, a follow-up doctor; where; who it's for; total always visible | clear, in control |
| 3. Doctor and time | "Who will I see, and when?" | doctor chips, Dr Sekaran first, or no chips for peels; Semble takes the time, details and payment | secure, still TINDRA |
| Booked | "Did it work? What now?" | who, when, where, what next, how to prepare, tailored to the reason | done, prepared |

## What each answer changes

| Answer | Step 2 shows | Video | Doctor choice | Semble form |
|---|---|---|---|---|
| Something new, or not sure | 30 or 60 minutes | yes | yes | `gp{30,60}-{clinic,video}-{tt,ps,any}` |
| A follow-up | "Who would you like to see again?", then 30 or 60 | yes | preselected | same GP forms |
| Menopause or women's health | 30 or 60, 60 preselected | yes | yes | GP forms |
| Men's health | 30 or 60, chaperone note | yes | yes | GP forms |
| A skin condition | fixed: skin consultation, £125 | no | yes | `skin-{tt,ps,any}` |
| A skin peel | choose one of three peels | no | no; "one of our GPs" | `peel-{perfect,obagi,neostrata}` |
| A health check | fixed: 60 minutes, £175 | yes | yes | `gp60-*` |
| Blood tests | fixed: 30 minutes, £95; tests priced after | yes | yes | `gp30-*` |
| Sexual health | 30 or 60; video for advice, clinic for tests | yes | yes | GP forms |
| A medical or a report | fixed: driver medical, £85; what to bring | no | yes | `medical-{tt,ps,any}` |

Every step 2 also asks "Who is it for?" (Me, or someone else aged 18 or over). Choosing someone else tells the patient to use the other person's details on the next step.

## Fast paths

- Any "Book" button on a service page carries its reason and opens step 2 directly.
- A doctor's "Book with" button keeps that doctor through the flow.
- "Book a follow-up" on For our patients opens step 2 with the follow-up question.
- The home page next-available times are GP times; tapping one opens step 3 with that doctor.
- A peel's "Book" button opens step 2 with that peel chosen.

## Best-in-class references

- [Warby Parker, purpose of visit](https://mobbin.com/screens/dedfca09-9c33-4433-9ab8-01c24eed71d3): a plain list of reasons, one tap each, before any calendar. The model for step 1.
- [Alan, type of care](https://mobbin.com/screens/9ef88296-fb1a-4496-a33f-c47bfddfec1a): each choice has a one-line description, so people pick by meaning, not jargon. Used for the row descriptions.
- [Zocdoc, booking an appointment](https://mobbin.com/flows/fcd6461e-af19-4ca9-9864-8b21c286888c?tab=screens): asks "new patient" and the visit reason up front, offers "someone else" as the patient, and ends with add to calendar and "prepare for appointment". Used for who-it's-for and the tailored preparation.
- [Selfridges, making an appointment](https://mobbin.com/flows/e5cf516c-6b42-4bb9-b0c2-291623dc0124?tab=screens): a short stepper and a summary that never leaves the screen on laptop. Already in v43; kept.
- [Headspace, booking a session](https://mobbin.com/flows/b72f9dd7-965c-4f06-8087-44689a5fba32?tab=screens): a check-in step before scheduling. Confirms that a question first doesn't slow people down if it routes them.

## Critique

**Product designer.** The reason step earns its place only because it changes what follows. Nine rows is the ceiling; any more and it becomes a menu to read. Keep the order by demand: general first, specialist after.

**UX and UI designer.** Tap-to-advance rows are faster than radio plus Continue. The chosen reason stays visible on step 2 with "Change", so nobody feels trapped. Fixed services show as a single bordered card, not a one-option radio. The phone booking bar now truncates long peel names instead of wrapping the button.

**Researcher.** People don't always know their category. "Something new, or not sure" carries that, first in the list. The urgent and child notes sit right under the list, where a parent or someone very unwell decides; earlier versions buried "adults only" in a sentence.

**Product manager.** Correct routing fixes revenue leaks: skin consultations were selling at £95 instead of £125, and peel patients were sent through a doctor choice that Semble's peel forms don't offer. It also makes the 60 minute appointment the default where it fits, which raises average revenue per booking without upselling.

**Web designer.** The step reads as a page, not a wizard: serif heading, quiet rows, bronze prices, the same 1 px lines as the rest of the site. On laptop it sits in a 760 px column, centred, so it doesn't sprawl.

## Checks

- **Semble.** No new forms beyond the 18. The reason never reaches Semble; it only picks the form. Patients still tell the GP everything on the day or in Semble's health form.
- **Privacy.** The reason is health information. It stays in the browser session and is never sent to analytics. `booking_step` events carry the step number and form key only.
- **Phone.** Rows are 64 px or taller; the whole list fits in two screens at 390 px; notes stay readable at 15 px.
- **Equal standing.** The follow-up doctor choice lists Dr Sekaran first, like everywhere else. Peels name no doctor.
- **Requirements.** Adults only, emergency notice and prices before payment are all on step 1 or 2.
