import puppeteer from 'puppeteer-core';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const OUT = 'c:/Users/ppenn/Desktop/Prompt Doctor/Website Building/temporary screenshots';

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await new Promise(r => setTimeout(r, 600));
await page.evaluate(() => document.getElementById('booking').scrollIntoView());
await new Promise(r => setTimeout(r, 500));
// Click first card to select it
await page.evaluate(() => document.querySelector('.bk-card').click());
await new Promise(r => setTimeout(r, 350));
await page.screenshot({ path: OUT + '/section-qty-selected.png' });
// Hit + twice → qty 3
await page.evaluate(() => {
  const btns = document.querySelectorAll('#bk-card-1 .bk-qty-btn');
  btns[btns.length - 1].click();
  btns[btns.length - 1].click();
});
await new Promise(r => setTimeout(r, 200));
await page.screenshot({ path: OUT + '/section-qty-3.png' });
await browser.close();
console.log('Done');
