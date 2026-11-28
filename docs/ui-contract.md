# UI implementation contract

## Which reference wins

| Question | Wins |
|---|---|
| A colour, size, radius, space or timing | `contracts/tokens.json` |
| A price, name, number, address or opening time | `contracts/content.json` |
| Which Semble form opens | `contracts/semble-forms.json` |
| Layout, order, wording, states | `prototype/index.html` |
| How booking and payment work | `docs/semble.md` |
| Anything not covered | ask; do not invent |

## Prototype to code

- Each prototype view (`#home`, `#private-gp` and so on) is one route in `routes.json`.
- Copy every word from the prototype exactly, including punctuation. Curly apostrophes stay curly.
- The prototype's own booking calendar on `#book-time` is a stand-in for the Semble frame. Build the summary bar, heading, doctor chips and frame; do not build the day strip, times, details or pay button.
- The prototype footer line "Prototype: photos, details and some services are samples to confirm." is not built.
- The prototype's stand-in doctor photos have been replaced with labelled slots. Use `img/dr-tuyindi.jpg` and `img/dr-sekaran.jpg`.

## Never do

- Never present a stock or generated person as either doctor.
- Never give one doctor more space, an earlier position by default, a bigger photo or extra words.
- Never write "Precious".
- No sparkle or magic icons, no small-caps eyebrow labels, no coloured italic taglines, no floating shadowed cards, no tick-mark trust rows, no middle dots between words or dates, no em dashes, no "X, not Y" slogans.
- No gradient or grain photo placeholders.
- No modals for errors. Errors sit where the problem is.
- No red except emergency notices and form errors.
- No cookie banner unless a cookie-setting tool is added; Plausible needs none.
- No chat widget, no pop-ups, no exit-intent offers.
- No text in images.

## Visual tests

- Playwright at 390 x 844 and 1440 x 900, against `prototype/img/phone` and `prototype/img/desktop`.
- 1 % pixel threshold. Mask the next-available panel's times and the Semble frame.
- A failing visual test blocks the commit.

## Hand-back checklist per phase

- Every screen in the phase matches its pictures at both widths.
- Every state in `build.md` section 9 for those screens is built and tested.
- `scripts/check.sh` passes.
- The phase file's definition of done is met, and the status line in the task file is updated.
