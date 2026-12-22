# CV source

`cv-en.html` is the editable source of the English CV published at `public/cv.pdf`
(served as `/cv.pdf` and linked from the header's **Download CV** button).
This folder is not served by the site.

## Rebuild the PDF

1. Edit `cv-en.html` (British English; keep it to two A4 pages).
2. Run, from the repository root:

   ```bash
   node cv/build-cv.mjs
   ```

   The script prints the page with Chromium through Playwright, which is not a
   project dependency. If `require("playwright")` fails, run it once with
   `npx -p playwright node cv/build-cv.mjs` after `npx playwright install chromium`.
   Alternatively, open `cv-en.html` in Chrome and use **Print → Save as PDF**
   (A4, default margins, background graphics on).
3. Check the result: two pages, nothing clipped, and the three links
   (GitHub, portfolio, LinkedIn) still work.

The text uses Calibri, falling back to Carlito (metrically identical), so line
breaks match on machines without Microsoft fonts.
