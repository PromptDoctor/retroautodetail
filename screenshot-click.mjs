import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const OUT_DIR = join(__dirname, 'temporary screenshots');
if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });

const url     = process.argv[2] || 'http://localhost:3000';
const scrollY = parseInt(process.argv[3] || '0');
const btnId   = process.argv[4] || '';
const label   = process.argv[5] || 'click';

const browser = await puppeteer.launch({
  executablePath: CHROME_PATH,
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

// Trigger reveal animations
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await new Promise(r => setTimeout(r, 600));

// Click a button by ID if provided
if (btnId) {
  await page.evaluate((id) => {
    const el = document.getElementById(id);
    if (el) el.click();
  }, btnId);
  await new Promise(r => setTimeout(r, 400));
}

await page.evaluate((y) => window.scrollTo(0, y), scrollY);
await new Promise(r => setTimeout(r, 500));

const outPath = join(OUT_DIR, `section-${label}.png`);
await page.screenshot({ path: outPath });
await browser.close();
console.log(`Saved: temporary screenshots/section-${label}.png`);
