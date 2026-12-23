// Builds public/cv.pdf from cv/cv-en.html with Chromium (Playwright).
// Playwright is not a project dependency; see cv/README.md.
// Usage: node cv/build-cv.mjs [output.pdf]
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

// Resolved like CommonJS so a globally installed Playwright (NODE_PATH) works.
const load = createRequire(import.meta.url);
const { chromium } = load("playwright");

const dir = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(dir, "cv-en.html");
const out = path.resolve(process.argv[2] || path.join(dir, "..", "public", "cv.pdf"));

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(src).href, { waitUntil: "load" });
await page.emulateMedia({ media: "print" });
// Page size and margins come from @page in the HTML.
await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
await browser.close();
console.log("Wrote " + out);
