# TINDRA P1, Pages

## Steps

1. Build C-06 to C-11, C-15, C-16, C-17.
2. Build H1, G1, K1, K2, K3, O1 to O6, P1, C1 (form UI only), C2, L1 to L5, copying every word from the prototype.
3. Next-available panel uses fixture data from `src/fixtures/slots.json` for now.
4. K3 shows the three peels; each Book button opens its peel form.
5. Doctor cards use the photo slots `img/dr-tuyindi.jpg` and `img/dr-sekaran.jpg` and the set order.

## Tests and acceptance

- Every page matches its pictures at both widths within the threshold.
- Dr Sekaran appears first everywhere both doctors appear.
- No middle dots, em dashes or the word "Precious" anywhere (checked by `check.sh`).

## Owner questions

- CQC number and ICO number.
- Cancellation terms for L2.

## Definition of done

All steps complete, all acceptance met, visual tests pass at 390 and 1440, `check.sh` passes, status line updated in `docs/tasks/_status.md`.
