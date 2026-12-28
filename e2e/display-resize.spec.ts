import { expect, test, type Page } from "@playwright/test";
import { expectVisibleContentFits, press } from "./displayBounds.ts";

const sizes = [
  [320, 568], [568, 320], [360, 640], [639, 516], [390, 844],
  [844, 390], [768, 1024], [1024, 768], [1440, 900],
] as const;

async function resize(page: Page, width: number, height: number) {
  await page.setViewportSize({ width, height });
  // Account for ResizeObserver delivery and the following React layout pass.
  await page.evaluate(() => new Promise<void>(resolve =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
}

test("rotating during 96/69 entry and result keeps the LCD and every key on the chassis", async ({ page }) => {
  await page.goto("./");
  await press(page, ["9", "6", "frac", "6", "9"]);
  for (const phase of ["entry", "result", "mixed"]) {
    if (phase === "result") await press(page, ["equals"]);
    if (phase === "mixed") await press(page, ["shift", "sd"]);
    for (const [w, h] of sizes) {
      await resize(page, w, h);
      if (phase === "entry") {
        const layout = await page.getByTestId("chassis-wrap").evaluate(wrap => {
          const image = wrap.querySelector("img")!.getBoundingClientRect();
          const keys = [...wrap.querySelectorAll("button[data-key]")];
          return {
            scroll: [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight],
            count: keys.length,
            missed: keys.filter(key => {
              const r = key.getBoundingClientRect();
              return r.left < image.left || r.top < image.top || r.right > image.right || r.bottom > image.bottom ||
                document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) !== key;
            }).map(key => key.getAttribute("data-key")),
          };
        });
        expect(layout, `${w}×${h}`).toEqual({ scroll: [0, 0], count: 50, missed: [] });
        await expect(page.getByTestId("lcd-caret")).toBeVisible();
      } else {
        await expect(page.getByTestId("nat-result-frac").locator(".nat-frac-num")).toHaveText(phase === "result" ? "32" : "9");
        await expect(page.getByTestId("nat-result-frac").locator(".nat-frac-den")).toHaveText("23");
      }
      await expectVisibleContentFits(page);
    }
  }
});

test("caret and continuation arrows follow long and tall input through rotation", async ({ page }) => {
  await page.goto("./");
  for (const keys of [
    [..."1234567890123456789012345678901234567890"],
    ["frac", "frac", "1", "right", "2", "right", "right", "frac", "3", "right", "4"],
  ]) {
    await press(page, ["ac", ...keys]);
    const horizontal = keys[0] !== "frac";
    for (const [w, h] of sizes) {
      await resize(page, w, h);
      const caret = page.getByTestId("lcd-caret");
      await expect(caret).toBeVisible();
      const outside = await caret.evaluate(el => {
        const box = el.getBoundingClientRect();
        const clip = el.closest(".lcd-expr")!.getBoundingClientRect();
        return Math.max(clip.left - box.left, box.right - clip.right, clip.top - box.top, box.bottom - clip.bottom);
      });
      expect(outside, `${w}×${h}`).toBeLessThanOrEqual(1);
      if (horizontal) {
        await expect(page.getByTestId("ind-scroll-expr-left")).toBeVisible();
        await expect(page.getByTestId("ind-scroll-expr-right")).toHaveCount(0);
      } else {
        expect(await page.getByTestId("lcd-expr").evaluate(el => el.scrollTop)).toBeGreaterThan(0);
      }
    }
    if (horizontal) {
      // Directly scrolling the input must allow inspection away from the caret.
      const expression = page.getByTestId("lcd-expr");
      await expression.evaluate(el => { el.scrollLeft = 0; });
      await expect(page.getByTestId("ind-scroll-expr-right")).toBeVisible();
      await expect(page.getByTestId("ind-scroll-expr-left")).toHaveCount(0);
      await press(page, ["left"]);
      await expect(page.getByTestId("ind-scroll-expr-left")).toBeVisible();
    }
  }
});

test("short LCD fits error recovery, SOLVE and two LineIO values", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 568, height: 320 });
  await page.goto("./");
  await press(page, ["1", "4", "div", "0", "mul", "2", "equals"]);
  await expect(page.getByTestId("lcd-error-title")).toHaveText("Math ERROR");
  await expect(page.getByTestId("lcd-error")).toContainText("Goto");
  await expectVisibleContentFits(page);
  // E-40 returns to the divisor, then inserts 1 before the zero.
  await press(page, ["right", "left"]);
  await expect(page.getByTestId("lcd-caret")).toBeVisible();
  await expectVisibleContentFits(page);
  await press(page, ["1", "equals"]);
  const corrected = page.getByTestId("nat-result-frac");
  await expect(corrected.locator(".nat-frac-num")).toHaveText("14");
  await expect(corrected.locator(".nat-frac-den")).toHaveText("5");
  await expectVisibleContentFits(page);
  await page.getByTestId("lcd").screenshot({ path: testInfo.outputPath("e40-recovered.png") });
  await press(page, ["ac", "alpha", "rparen", "square", "sub", "2", "shift", "calc"]);
  await expect(page.getByTestId("lcd-expr")).toHaveText("Solve for X");
  await expectVisibleContentFits(page);
  await press(page, ["1", "equals"]);
  await expect(page.getByTestId("solve-value-number")).toHaveText("1.414213562");
  await expect(page.getByTestId("solve-residual")).toBeVisible();
  await expectVisibleContentFits(page);
  await press(page, ["ac", "ac", "shift", "mode", "2", "shift", "add", "1", "shift", "rparen", "1", "rparen", "equals"]);
  await expect(page.getByTestId("lcd-expr")).toHaveText("Pol(1,1)");
  await expect(page.getByTestId("lcd-line-result-row-1")).toHaveText("θ=45");
  await expectVisibleContentFits(page);
  await resize(page, 639, 516);
  await expectVisibleContentFits(page);
  await page.getByTestId("lcd").screenshot({ path: testInfo.outputPath("lineio-rows.png") });
});

test("a scrolled answer stays at its last digit through portrait and landscape", async ({ page }) => {
  await page.goto("./");
  await press(page, ["shift", "add", "1", "shift", "rparen", "2", "rparen", "equals"]);
  await expect(page.getByTestId("ind-scroll-result-right")).toBeVisible();
  for (let i = 0; i < 24; i++) await page.keyboard.press("ArrowRight");
  await expect(page.getByTestId("ind-scroll-result-right")).toHaveCount(0);
  for (const [w, h] of sizes) {
    await resize(page, w, h);
    await expect(page.getByTestId("ind-scroll-result-left")).toBeVisible();
    await expect(page.getByTestId("ind-scroll-result-right")).toHaveCount(0);
    const remaining = await page.getByTestId("lcd-result").evaluate(el =>
      el.scrollWidth - el.clientWidth - el.scrollLeft);
    expect(remaining, `${w}×${h}`).toBeLessThanOrEqual(1);
  }
});
