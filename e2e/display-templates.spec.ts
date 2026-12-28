import { expect, test } from "@playwright/test";
import { expectVisibleContentFits, press } from "./displayBounds.ts";

const viewports = [
  { name: "short landscape", width: 844, height: 390 },
  { name: "normal", width: 1280, height: 800 },
] as const;

for (const viewport of viewports) {
  test(`Natural templates and results fit the LCD at ${viewport.name} ${viewport.width}×${viewport.height}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("./");

    await press(page, ["1", "frac", "2"]);
    await expect(page.locator(".lcd-expr .nat-frac-num")).toHaveText("1");
    await expect(page.locator(".lcd-expr .nat-frac-den")).toHaveText("2");
    await expectVisibleContentFits(page);
    await press(page, ["equals"]);
    await expect(page.getByTestId("nat-result-frac").locator(".nat-frac-num")).toHaveText("1");
    await expect(page.getByTestId("nat-result-frac").locator(".nat-frac-den")).toHaveText("2");
    await expectVisibleContentFits(page);
    await press(page, ["shift", "equals"]);
    await expect(page.getByTestId("lcd-result")).toHaveText("0.5");
    await expectVisibleContentFits(page);

    await press(page, ["ac", "sqrt", "4"]);
    await expect(page.locator(".nat-sqrt")).toBeVisible();
    await expectVisibleContentFits(page);
    await press(page, ["equals"]);
    await expect(page.getByTestId("lcd-result")).toHaveText("2");
    await expectVisibleContentFits(page);

    await press(page, ["ac", "2", "power", "3"]);
    await expect(page.locator(".nat-pow")).toBeVisible();
    await expectVisibleContentFits(page);
    await press(page, ["equals"]);
    await expect(page.getByTestId("lcd-result")).toHaveText("8");
    await expectVisibleContentFits(page);

    await press(page, ["ac", "integral", "ln", "alpha", "rparen", "rparen", "right", "1", "right", "alpha", "exp10"]);
    await expect(page.locator(".nat-int-glyph")).toBeVisible();
    await expectVisibleContentFits(page);
    await press(page, ["equals"]);
    await expect(page.getByTestId("lcd-result")).toHaveText("1");
    await expectVisibleContentFits(page);

    await press(page, ["ac", "shift", "mode", "4", "shift", "integral", "sin", "alpha", "rparen", "rparen", "right", "frac", "shift", "exp10", "right", "2"]);
    await expect(page.locator(".nat-diff-numerator")).toBeVisible();
    await expect(page.locator(".nat-diff-bar")).toBeVisible();
    await expect(page.locator(".nat-diff-denominator")).toBeVisible();
    await expectVisibleContentFits(page);
    await press(page, ["equals"]);
    await expect(page.getByTestId("lcd-result")).toHaveText("0");
    await expectVisibleContentFits(page);

    await press(page, ["ac", "shift", "logab", "alpha", "rparen", "add", "1", "right", "1", "right", "5"]);
    await expect(page.locator(".nat-sigma-upper")).toBeVisible();
    await expect(page.locator(".nat-sigma-glyph")).toBeVisible();
    await expect(page.locator(".nat-sigma-lower")).toBeVisible();
    await expectVisibleContentFits(page);
    await press(page, ["equals"]);
    await expect(page.getByTestId("lcd-result")).toHaveText("20");
    await expectVisibleContentFits(page);
  });
}
