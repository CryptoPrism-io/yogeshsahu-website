// Usage: node scripts/shots.mjs <baseUrl> <outDir> [caseSlug]
// Captures landing, windows, /work and one case study at 1280x800 and 375x812,
// and writes checks.json with overflow and overlap measurements.
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [base, outDir, caseSlug = "cryptoprism-onchain"] = process.argv.slice(2);
if (!base || !outDir) {
  console.error("usage: node scripts/shots.mjs <baseUrl> <outDir> [caseSlug]");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });
const checks = {};

async function shot(page, name, full = false) {
  await page.waitForTimeout(2500);
  await page.screenshot({ path: join(outDir, `${name}.png`), fullPage: full });
}

async function openDockItem(page, label) {
  const btn = page.locator(`[aria-label="Open ${label}"]`).first();
  if ((await btn.count()) === 0) return false;
  await btn.click();
  return true;
}

for (const vp of [
  { tag: "desktop", width: 1280, height: 800 },
  { tag: "phone", width: 375, height: 812, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
]) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    isMobile: vp.isMobile ?? false,
    hasTouch: vp.hasTouch ?? false,
    deviceScaleFactor: vp.deviceScaleFactor ?? 1,
  });
  const page = await ctx.newPage();
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await shot(page, `${vp.tag}-landing`, vp.tag === "phone");
  checks[vp.tag] = await page.evaluate(() => {
    const panel = document.querySelector('[aria-label="Identity panel"]');
    const dock = document.querySelector('[data-dock]') || document.querySelector("nav[aria-label*='ock']");
    return {
      scrollWidth: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
      panelBottom: panel ? Math.round(panel.getBoundingClientRect().bottom) : null,
      dockTop: dock ? Math.round(dock.getBoundingClientRect().top) : null,
    };
  });

  if (vp.tag === "desktop") {
    for (const [label, file] of [
      ["Work with me", "win-hire"],
      ["Contact", "win-hire"],
      ["Experience", "win-experience"],
      ["About Me", "win-about"],
      ["About", "win-about"],
    ]) {
      await page.goto(base + "/", { waitUntil: "networkidle" });
      await page.waitForTimeout(1500);
      if (await openDockItem(page, label)) await shot(page, `${vp.tag}-${file}`);
    }
  }

  // Fresh page so the hash is read on load, the way a resume link arrives.
  const hirePage = await ctx.newPage();
  await hirePage.goto(base + "/#hire", { waitUntil: "networkidle" });
  await shot(hirePage, `${vp.tag}-hash-hire`);
  await hirePage.close();

  await page.goto(base + "/work", { waitUntil: "networkidle" });
  await shot(page, `${vp.tag}-work`, true);

  await page.goto(`${base}/projects/${caseSlug}`, { waitUntil: "networkidle" });
  await shot(page, `${vp.tag}-case`, true);
  await ctx.close();
}

writeFileSync(join(outDir, "checks.json"), JSON.stringify(checks, null, 2));
console.log(JSON.stringify(checks, null, 2));
await browser.close();
