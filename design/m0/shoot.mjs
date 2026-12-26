// Renders every .device in index.html to screenshots/<id>.png (Chromium via Playwright).
// Usage: node shoot.mjs   (set CHROME_PATH to a Chromium binary; defaults to playwright's)
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const dir = process.env.DESIGN_DIR || dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1 });
await page.goto('file://' + join(dir, 'index.html'));
await page.evaluate(() => document.fonts.ready);
const ids = await page.$$eval('.device', els => els.map(e => e.id));
for (const id of ids) {
  const el = await page.$('#' + id);
  await el.screenshot({ path: join(dir, 'screenshots', id + '.png') });
  console.log('shot', id);
}
await page.screenshot({ path: join(dir, 'screenshots', 'gallery-overview.png'), fullPage: true });
await browser.close();
