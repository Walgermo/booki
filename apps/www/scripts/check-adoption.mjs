import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const base = process.argv[2] ?? "http://127.0.0.1:4173";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ locale: "en-US", viewport: { width: 1280, height: 720 } });
  const failures = [];
  page.on("pageerror", (e) => failures.push(e.message));
  page.setDefaultTimeout(10000);
  async function open(route) {
    await page.goto(base + route);
    await page.waitForFunction(() => window.agent?.snapshot().length);
    await page.waitForLoadState("networkidle");
  }
  const button = (name) => page.getByRole("button", { name, exact: true }).first();
  await open("/");
  await page.waitForTimeout(4500);
  assert.equal(await page.evaluate(() => window.scrollY), 0);
  await button("Run invoice demo").click();
  await button("Pause").click();
  await button("Resume").click();
  await button("Run again").waitFor({ timeout: 30000 });
  console.log("Play, pause and replay available");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open("/docs/installation");
  await button("Vue").click();
  await page
    .getByText(/Experimental adapter/)
    .first()
    .waitFor();
  await button("React").click();
  await button("Start timer").click();
  await button("setMinor(1250)").click();
  await page.locator("output").filter({ hasText: "First action" }).first().waitFor();
  await button("setMinor(0.5)").click();
  await page.locator("output").filter({ hasText: "First refusal" }).first().waitFor();
  const first = page.locator("article a[href='/docs/first-action']").first();
  await first.scrollIntoViewIfNeeded();
  await first.click();
  await page.waitForURL("**/docs/first-action");
  await page.getByRole("heading", { name: "Your first agent action", exact: true }).waitFor();
  await page.waitForFunction(() => document.activeElement?.tagName === "H1" && window.scrollY === 0);
  for (const name of ["Add task", "Run as agent", "Try a refusal"]) {
    await button(name).focus();
    await page.keyboard.press("Enter");
    if (name === "Run as agent") await page.getByText("Agent · task added", { exact: true }).waitFor();
  }
  await page
    .getByText(/action refused/)
    .first()
    .waitFor();
  await page.getByText("Tasks added 2", { exact: true }).waitFor();
  await button("Reset").click();
  await page.getByText("Tasks added 0", { exact: true }).waitFor();
  await page.goBack();
  await page.waitForURL("**/docs/installation");
  await page.getByText("Start timer", { exact: true }).first().waitFor({ state: "attached" });
  console.log("Installation, migration and keyboard walkthrough passed");
  await open("/docs/examples#workflow-recipes");
  await page.locator("#workflow-recipes").waitFor();
  await button("Prepare quote").click();
  await page.getByText(/Q-D1/).first().waitFor();
  assert(await button("Prepare quote").isDisabled());
  await button("Accept ready rows (2)").click();
  await button("Accept ready rows (0)").waitFor();
  const reference = page.getByLabel("Row 2 · ref", { exact: true });
  await reference.fill("B");
  await page.getByLabel("Row 2 · cents", { exact: true }).fill("1600");
  assert(await button("Accept ready rows (0)").isDisabled());
  await reference.fill("C");
  await button("Accept ready rows (1)").click();
  assert(await button("Accept ready rows (0)").isDisabled());
  const components = await page.evaluate(() => window.agent.snapshot().map((x) => x.component));
  for (const name of ["record-picker", "tax-allocation", "exchange-rate-field", "evidence-viewer", "change-review"])
    assert(components.includes(name), name);
  assert.deepEqual(failures, []);
  console.log("Reviewed workflow examples and all five controls");
} finally {
  await browser.close();
}
