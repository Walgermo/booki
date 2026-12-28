// Run against the built preview. Direct loads exercise hydration, unlike in-app navigation.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { catalog, reactImport } from "../src/catalog.ts";
const base = process.argv[2] || "http://127.0.0.1:4173";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const locale of ["en-US", "nb-NO"]) {
    const page = await browser.newPage({
      locale,
      timezoneId: "Asia/Tokyo",
      viewport: { width: 1440, height: 960 },
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(page.url() + " " + e.message));
    const open = async (path) => {
      await page.goto(base + path, { waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => window.agent?.snapshot().length);
    };
    await open("/docs");
    const find = page.locator("input.site-icons-search:visible").first();
    await find.fill("PERSON_ONLY");
    await page.locator('a[href="/docs/installation#adopt"]:visible').first().click();
    await page.waitForFunction(
      () => document.querySelector("#adopt")?.getBoundingClientRect().top < 400 && window.scrollY > 0,
    );
    const pos = await page.evaluate(() => scrollY);
    console.log(locale, "PERSON_ONLY →", page.url(), "at", pos);
    await page.locator("a.site-docnav-link:visible").first().waitFor();
    await find.fill("RecordPicker");
    await page.locator('a.site-docnav-link[href="/docs/examples"]:visible').first().click();
    await page.waitForFunction(
      () => location.pathname === "/docs/examples" && document.activeElement?.tagName === "H1" && window.scrollY === 0,
    );
    await page.goBack();
    await page.waitForFunction((y) => Math.abs(scrollY - y) < 48, pos);
    console.log("Back restored to", await page.evaluate(() => scrollY));
    let count = 0;
    for (const item of catalog.filter((x) => x.group === "React")) {
      await open("/docs/" + item.name);
      const code = page
        .locator("article pre code")
        .filter({ hasText: reactImport(item) })
        .first();
      await code.waitFor({ state: "attached" });
      assert.equal((await code.textContent()).trim(), reactImport(item));
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true)))),
      );
      count++;
    }
    console.log(locale, count, "imports", errors.length, "page errors", errors.slice(0, 3));
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
