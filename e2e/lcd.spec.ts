import { test, expect, type Locator } from "@playwright/test";

async function expectFractionInsideLcd(row: Locator, numerator: string, denominator: string) {
  const fraction = row.getByTestId("nat-frac");
  await expect(fraction.locator(".nat-frac-num")).toHaveText(numerator);
  await expect(fraction.locator(".nat-frac-den")).toHaveText(denominator);
  const bounds = await fraction.evaluate((element) => {
    const panel = element.closest(".lcd-panel")!.getBoundingClientRect();
    const viewport = element.closest(".lcd-expr, .lcd-result")!.getBoundingClientRect();
    const box = element.getBoundingClientRect();
    return {
      top: Math.max(panel.top, viewport.top),
      bottom: Math.min(panel.bottom, viewport.bottom),
      fractionTop: box.top,
      fractionBottom: box.bottom,
      height: box.height,
    };
  });
  expect(bounds.height).toBeGreaterThan(16);
  expect(bounds.fractionTop).toBeGreaterThanOrEqual(bounds.top - 0.5);
  expect(bounds.fractionBottom).toBeLessThanOrEqual(bounds.bottom + 0.5);
}

test.describe("Natural Textbook Display", () => {
  test("stacked fraction, root, and power templates", async ({ page }) => {
    await page.goto("./");
    await page.locator('[data-key="1"]').click();
    await page.locator('[data-key="frac"]').click();
    await page.locator('[data-key="2"]').click();
    await expect(page.getByTestId("nat-frac")).toBeVisible();
    await expect(page.getByTestId("lcd-expr")).toContainText("1");
    await expect(page.getByTestId("lcd-expr")).toContainText("2");
    await expect(page.getByTestId("lcd-caret")).toBeVisible();
    await page.locator('[data-key="ac"]').click();
    await page.locator('[data-key="sqrt"]').click();
    await page.locator('[data-key="4"]').click();
    await expect(page.getByTestId("nat-sqrt")).toBeVisible();
    await page.locator('[data-key="ac"]').click();
    await page.locator('[data-key="2"]').click();
    await page.locator('[data-key="power"]').click();
    await page.locator('[data-key="3"]').click();
    await expect(page.getByTestId("nat-pow")).toBeVisible();
    await expect(page.getByTestId("ind-math")).toHaveText("Math");
  });

  test("MathO keeps 96/69 and the reduced 32/23 inside the LCD", async ({ page }, testInfo) => {
    if (testInfo.project.name === "chromium") {
      await page.setViewportSize({ width: 639, height: 516 });
    }
    await page.goto("./");
    for (const key of ["9", "6", "frac", "6", "9"]) {
      await page.locator(`[data-key="${key}"]`).click();
    }
    const input = page.getByTestId("lcd-expr");
    await expectFractionInsideLcd(input, "96", "69");
    await page.getByTestId("lcd").screenshot({ path: testInfo.outputPath("fraction-entry.png") });
    await page.locator('[data-key="equals"]').click();
    await expectFractionInsideLcd(page.getByTestId("lcd-result"), "32", "23");
    await expectFractionInsideLcd(input, "96", "69");
    await page.getByTestId("lcd").screenshot({ path: testInfo.outputPath("fraction-result.png") });

    await page.locator('[data-key="ac"]').click();
    await expect(input.getByTestId("nat-frac")).toHaveCount(0);
  });

  test("MathO fraction and SHIFT Sâ‡”D show improper then mixed form", async ({ page }) => {
    await page.goto("./");
    for (const key of ["shift", "mode", "down", "2"] as const) {
      await page.locator(`[data-key="${key}"]`).click();
    }
    for (const key of ["2", "frac", "3", "right", "add", "1", "frac", "2", "right", "equals"] as const) {
      await page.locator(`[data-key="${key}"]`).click();
    }
    const fraction = page.getByTestId("nat-result-frac");
    await expect(fraction.locator(".nat-frac-num")).toHaveText("7");
    await expect(fraction.locator(".nat-frac-den")).toHaveText("6");
    await expect(fraction.locator(".nat-mixed > span:first-child")).toHaveCount(0);

    await page.locator('[data-key="shift"]').click();
    await page.locator('[data-key="sd"]').click();
    await expect(fraction.locator(":scope > span").first()).toHaveText("1");
    await expect(fraction.locator(".nat-frac-num")).toHaveText("1");
    await expect(fraction.locator(".nat-frac-den")).toHaveText("6");
  });
});
