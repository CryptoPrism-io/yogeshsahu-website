// Usage: node scripts/phone-scroll.mjs <baseUrl> <outDir>
// Phone home scrolls inside a fixed container; capture it at several offsets and check overflow.
import { chromium } from "playwright";
const [base, out] = process.argv.slice(2);
const browser = await chromium.launch({ channel: "chrome" });
const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
const page = await ctx.newPage();
await page.goto(base + "/", { waitUntil: "networkidle" });
await page.waitForTimeout(2000);
const scroller = "main.fixed.inset-0.overflow-y-auto";
const info = await page.$eval(scroller, (el) => ({ scrollWidth: el.scrollWidth, clientWidth: el.clientWidth, height: el.scrollHeight }));
console.log(JSON.stringify(info));
let i = 0;
for (let y = 0; y < info.height; y += 760) {
  await page.$eval(scroller, (el, y) => el.scrollTo(0, y), y);
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}/phone-scroll-${String(i++).padStart(2, "0")}.png` });
}
await browser.close();
