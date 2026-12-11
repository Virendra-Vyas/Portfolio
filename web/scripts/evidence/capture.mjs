// Captures the public pages shown as evidence on the site, so every screenshot is of the real, live page.
// Run by hand when a page changes: `node scripts/evidence/capture.mjs`, then update capturedOn in
// content/evidence.ts. Writes AVIF and WebP at two widths, plus a JPEG fallback, to public/evidence/.
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const OUT = new URL("../../public/evidence/", import.meta.url).pathname;

/** Same names as the `image` fields in content/evidence.ts. */
const pages = [
  { name: "govbridge-home", url: "https://www.govbridge.co.uk/" },
  { name: "govbridge-docs", url: "https://www.govbridge.co.uk/docs" },
  { name: "govbridge-status", url: "https://www.govbridge.co.uk/status" },
  { name: "yug-ledger", url: "https://www.yugsolutions.co.uk/ledger" },
];

const VIEWPORT = { width: 1440, height: 900 };

await mkdir(OUT, { recursive: true });
// CHROME_PATH lets a machine whose Playwright browser build differs point at the Chromium it has.
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const context = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 1, colorScheme: "light" });

for (const page of pages) {
  const tab = await context.newPage();
  await tab.goto(page.url, { waitUntil: "networkidle" });
  // Answer a consent banner the privacy-preserving way, as a visitor would, so it doesn't cover the page.
  const decline = tab.getByRole("button", { name: /^(Decline optional|Reject analytics)$/ });
  if (await decline.count()) await decline.first().click();
  // Scroll through the page and back, so content that appears on scroll has appeared, as a reader would see it.
  await tab.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
    window.scrollTo(0, 0);
  });
  await tab.waitForTimeout(1500);
  const png = await tab.screenshot({ type: "png" });
  for (const width of [720, 1440]) {
    const resized = sharp(png).resize({ width });
    await resized.clone().avif({ quality: 55 }).toFile(`${OUT}${page.name}-${width}.avif`);
    await resized.clone().webp({ quality: 80 }).toFile(`${OUT}${page.name}-${width}.webp`);
  }
  await sharp(png).resize({ width: 1440 }).jpeg({ quality: 80, mozjpeg: true }).toFile(`${OUT}${page.name}-1440.jpg`);
  console.log(`captured ${page.url}`);
  await tab.close();
}

await browser.close();
