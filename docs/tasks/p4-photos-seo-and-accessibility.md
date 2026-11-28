# TINDRA P4, Photos, SEO and accessibility

## Steps

1. Crop both LinkedIn photos to 4:5 at the same size and grade; export 480 x 600 and 960 x 1200 WebP and JPEG.
2. Add `MedicalClinic`, `Person` and `FAQPage` structured data from the prototype, using `content.json`; Dr Sekaran first, then Dr Tuyindi, as everywhere else.
3. Sitemap, robots, Open Graph image (wordmark on ground colour, no people).
4. Accessibility pass: keyboard through booking, screen reader labels, focus order, 200 % zoom, reduced motion.

## Tests and acceptance

- Lighthouse 95 or more for performance, accessibility, best practice and SEO on H1 and G1, phone.
- axe finds no serious or critical issues on any page.
- Both photos render at identical sizes on every screen.

## Owner questions

- Both LinkedIn photos at full size.

## Definition of done

All steps complete, all acceptance met, visual tests pass at 390 and 1440, `check.sh` passes, status line updated in `docs/tasks/_status.md`.
