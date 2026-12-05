import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = path.join(root, "play", "coc-ascii-test.html");
if (!fs.existsSync(html)) {
  throw new Error(`missing ${html}; run npm run build first`);
}

const outDir = path.join(root, "screenshots-kept");
fs.mkdirSync(outDir, { recursive: true });
const outMain = path.join(outDir, "test-6.png");
const outActions = path.join(outDir, "test-6-actions.png");
const url = `${pathToFileURL(html).href}?demo=bump&beat=3`;

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1600, height: 1100 },
    deviceScaleFactor: 2,
  });
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.evaluate("document.fonts.ready");
  await page.waitForFunction(
    () => {
      const lustLines = document.querySelectorAll(".log-line.lust").length;
      const flag = document.querySelector("[data-stats-bar] .flag")?.textContent ?? "";
      const clock = document.querySelector("[data-clock]")?.textContent ?? "";
      const stats = document.querySelector("[data-stats-bar]")?.textContent ?? "";
      const plateGone = document.querySelector("[data-plate]") == null;
      const noStatsClock = document.querySelector(".stats-clock") == null;
      const characterOn = document.querySelector('[data-tab="character"]')?.classList.contains("active");
      const map = document.querySelector(".map");
      const log = document.querySelector(".panel-log");
      const shell = document.querySelector(".layout-shell");
      const mw = map?.getBoundingClientRect().width ?? 0;
      const lw = log?.getBoundingClientRect().width ?? 0;
      const lh = log?.getBoundingClientRect().height ?? 0;
      const sw = shell?.getBoundingClientRect().width ?? 0;
      const logIsBottomStrip =
        log != null &&
        map != null &&
        log.getBoundingClientRect().top >= map.getBoundingClientRect().bottom - 2 &&
        sw > 0 &&
        Math.abs(lw - sw) <= 4 &&
        lh >= 80;
      return (
        lustLines === 3 &&
        flag.includes("ON") &&
        clock.startsWith("Day 1 18:") &&
        stats.includes("80 / 80") &&
        stats.includes("27 / 100") &&
        /Cor\s*0/i.test(stats) &&
        plateGone &&
        noStatsClock &&
        characterOn === true &&
        mw >= 280 &&
        logIsBottomStrip
      );
    },
    { timeout: 5000 },
  );
  await page.waitForTimeout(500);
  await page.locator("#app").screenshot({ path: outMain });
  console.log(`wrote ${outMain}`);

  await page.click('[data-tab="actions"]');
  await page.waitForSelector('[data-tab-page="actions"]:not([hidden])');
  await page.waitForTimeout(200);
  await page.locator("#app").screenshot({ path: outActions });
  console.log(`wrote ${outActions}`);

  await page.click('[data-tab="character"]');
  await page.waitForSelector('[data-tab-page="character"]:not([hidden])');
  const outV3 = path.join(outDir, "v3-no-plate.png");
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.waitForTimeout(300);
  await page.screenshot({ path: outV3, fullPage: false });
  console.log(`wrote ${outV3}`);

  const fileBase = pathToFileURL(html).href;
  await page.setViewportSize({ width: 1600, height: 1100 });

  await page.goto(fileBase, { waitUntil: "domcontentloaded" });
  await page.evaluate("document.fonts.ready");
  await page.waitForFunction(
    () => {
      const map = document.querySelector(".map")?.textContent ?? "";
      const iCount = (map.match(/i/g) ?? []).length;
      const fCount = (map.match(/f/g) ?? []).length;
      const atCount = (map.match(/@/g) ?? []).length;
      return atCount >= 1 && iCount >= 1 && fCount >= 2;
    },
    { timeout: 5000 },
  );
  await page.waitForTimeout(400);
  const outV4 = path.join(outDir, "v4-feral-imps.png");
  await page.locator("#app").screenshot({ path: outV4 });
  console.log(`wrote ${outV4}`);

  // Grapple demo removed — capture a normal feral battle instead.
  await page.goto(`${fileBase}?demo=battle-feral`, { waitUntil: "domcontentloaded" });
  await page.evaluate("document.fonts.ready");
  await page.waitForFunction(
    () => {
      const title = document.querySelector("[data-center-title]")?.textContent ?? "";
      const log = document.querySelector("[data-log]")?.textContent ?? "";
      return title.includes("Battle") && /BATTLE:.*feral/i.test(log);
    },
    { timeout: 5000 },
  );
  await page.waitForTimeout(400);
  const outG = path.join(outDir, "v4-feral-battle.png");
  await page.locator("#app").screenshot({ path: outG });
  console.log(`wrote ${outG}`);
} finally {
  await browser.close();
}
