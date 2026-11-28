# Screens

Every screen, with its purpose, user story, states and pictures. Pictures are in `prototype/img/desktop/<view>.png` (1440, full page) and `prototype/img/phone/<view>.png` (390, first screen). Journey states are in `prototype/img/journeys/`.

## H1 Home

Path: `/`. Prototype view: `#home`.

Show a worried adult they can be seen this week, by whom, and for how much, then start booking.

User story: As someone waiting weeks for my NHS GP, I want to see the next times and the price straight away, so I can book without phoning around.

States: next-available loading, ready, fallback; doctor pair in either order.

Notes: next-available panel: tap a row to start booking with that doctor.

## G1 GP appointments

Path: `/private-gp`. Prototype view: `#private-gp`.

Explain GP appointments, prices and who you'll see.

User story: As someone deciding between 30 and 60 minutes, I want to know what each is for and what costs extra, so I pick the right one.

States: doctor pair in either order.

Notes: Book 30 minutes and Book 60 minutes preselect the length.

## K1 Skin

Path: `/skin`. Prototype view: `#skin-care`.

Split skin into the medical path and the treatments path.

User story: As someone with a skin concern, I want to know whether I need a GP or a treatment, so I don't book the wrong thing.

States: default.

Notes: two paths, one CQC line.

## K2 Skin conditions

Path: `/skin/conditions`. Prototype view: `#skin`.

Skin conditions: acne, eczema, psoriasis, assessed by a GP for £125.

User story: As someone whose eczema isn't settling, I want to see a GP who will treat it, and know the price first.

States: default.

Notes: Book a skin consultation opens step 2 directly.

## K3 Skin peels

Path: `/skin/peels`. Prototype view: `#skin-treatments`.

Three skin peels with price, who each suits and downtime.

User story: As someone curious about a peel, I want to know the price and downtime, and that a GP checks my skin first.

States: default.

Notes: each peel starts with a skin check; refunded if unsuitable.

## O1 Women's health and menopause

Path: `/womens-health`. Prototype view: `#womens-health`.

Women's health and menopause, with time to talk.

User story: As a woman in perimenopause, I want to know a GP will give me an hour, so I feel heard.

States: default.

Notes: 60 minutes is suggested.

## O2 Men's health

Path: `/mens-health`. Prototype view: `#mens-health`.

Men's health, from two women GPs, with chaperones on request.

User story: As a man with a concern I've put off, I want to know I can be examined comfortably.

States: default.

## O3 Health checks

Path: `/health-checks`. Prototype view: `#health-checks`.

Health checks: a general review now; packages to come.

User story: As someone wanting a check-up, I want to know what I can book today.

States: default; waiting-list form.

Notes: Hear when they launch uses the contact function with topic health-checks.

## O4 Blood tests

Path: `/blood-tests`. Prototype view: `#blood-tests`.

Blood tests: GP first, then agreed tests and prices.

User story: As someone wanting tests, I want to know why I see a GP first and what it costs.

States: default.

## O5 Sexual health

Path: `/sexual-health`. Prototype view: `#sexual-health`.

Sexual health, private and off the NHS record unless asked.

User story: As someone worried about privacy, I want to know who sees my results.

States: default.

Notes: emergency note for same-day needs.

## O6 Medicals and reports

Path: `/medicals`. Prototype view: `#medicals`.

Driver medicals, letters and forms, with prices.

User story: As a taxi driver renewing my licence, I want a medical soon, at a clear price, with my D4 form signed the same day.

States: default.

Notes: Book a driver medical opens step 2 with the medical; other forms go to contact.

## P1 For our patients

Path: `/patients`. Prototype view: `#patients`.

For our patients: follow-ups, change or cancel, results, prescriptions, receipts, letters.

User story: As an existing patient, I want the right route in one tap.

States: default.

Notes: change and cancel point to Semble's email links.

## P2 Your booking, Semble owned

Path: `(Semble)`. Prototype view: `#manage`.

Your booking. Semble owns this screen; it is the brief for Semble's manage-booking settings and emails.

States: not built.

Notes: reference only.

## P3 Before you come, Semble questionnaire

Path: `(Semble)`. Prototype view: `#health-form`.

Before you come. A Semble patient questionnaire sent after booking; this is the brief for it.

States: not built.

Notes: reference only.

## C1 Contact us

Path: `/contact`. Prototype view: `#contact`.

Contact for booking help and non-clinical questions.

User story: As someone with a question about prices, I want a reply without phoning.

States: default, error, sending, sent, failed.

Notes: not for medical questions.

## C2 Urgent and emergency care

Path: `/urgent-care`. Prototype view: `#urgent-care`.

Urgent and emergency care: 999, 111, nearest A&E.

User story: As someone unwell now, I want to know where to go immediately.

States: default.

Notes: no booking button on this page.

## L1 Privacy notice

Path: `/privacy`. Prototype view: `#privacy`.

Privacy notice.

States: default.

Notes: owners confirm wording.

## L2 Booking terms

Path: `/booking-terms`. Prototype view: `#booking-terms`.

Booking terms.

States: default.

Notes: owners confirm cancellation terms.

## L3 Feedback and complaints

Path: `/complaints`. Prototype view: `#complaints`.

Feedback and complaints.

States: default.

## L4 Accessibility

Path: `/accessibility`. Prototype view: `#accessibility`.

Accessibility statement.

States: default.

## L5 Cookies

Path: `/cookies`. Prototype view: `#cookies`.

Cookies.

States: default.

## B1 What can we help with?

Path: `/book`. Prototype view: `#book`.

Step 1: what the appointment is about. Nine plain choices with prices; urgent, child and phone notes underneath.

User story: As someone who isn't sure what to book, I want to pick what my problem is about, so I end up in the right appointment at the right price.

States: default, a reason already chosen (marked when coming back).

Notes: tap a row to go straight to step 2; service pages skip this step.

## B2 Your appointment details

Path: `/book/details`. Prototype view: `#book-details`.

Step 2 adapts to the reason: lengths, a fixed service, a peel choice or a follow-up doctor; where; who it's for; total always visible.

User story: As someone booking, I want to see exactly what I'm buying and for whom, before I choose a time.

States: GP lengths, 60 preselected (women's health), fixed service (skin, checks, blood tests), peel choice, follow-up doctor, someone else.

Notes: video hidden for skin and peels.

## B3 Choose your doctor and time

Path: `/book/time`. Prototype view: `#book-time`.

Step 3: choose the doctor, then Semble's frame takes the time, details and payment. Peels show no doctor choice.

User story: As someone booking, I want to pick my doctor or the first available, and pay securely without leaving TINDRA.

States: loading, ready, error, selected (prototype stand-in), peel (no doctor chips).

Notes: pictures show the prototype stand-in calendar; live, Semble's form fills the frame.

## B4 You're booked

Path: `/booked`. Prototype view: `#booked`.

You're booked: who, when, where, what next, and preparation tailored to the reason.

User story: As someone who just paid, I want to know it worked and how to prepare.

States: with time, without time, per reason.

Notes: reached by Semble's redirect.
