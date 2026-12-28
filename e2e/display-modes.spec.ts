import { expect, test, type Page } from "@playwright/test";
import { expectVisibleContentFits, press } from "./displayBounds.ts";

async function expectMenuFits(page: Page) {
  const menu = page.getByTestId("lcd-menu");
  await expect(menu).toBeVisible();
  await expectVisibleContentFits(page);
}

async function expectGridFits(page: Page, kind: string) {
  const grid = page.getByTestId("lcd-grid");
  await expect(grid).toHaveAttribute("data-grid-kind", kind);
  await expectVisibleContentFits(page);
}

test.describe("small viewport mode display bounds", () => {
  test("landscape mode and SETUP menus keep every visible option inside the LCD", async ({ page }) => {
    await page.setViewportSize({ width: 640, height: 360 });
    await page.goto("./");

    await page.locator('[data-key="mode"]').click();
    await expectMenuFits(page);
    await expect(page.locator(".lcd-menu-grid span")).toHaveCount(8);

    await press(page, ["ac", "shift", "mode"]);
    await expectMenuFits(page);
    await expect(page.locator(".lcd-menu-grid")).toContainText("1:MthIO");

    await page.locator('[data-key="down"]').click();
    await expectMenuFits(page);
    await expect(page.locator(".lcd-menu-grid")).toContainText("4:STAT");
    await page.locator('[data-key="4"]').click();
    await expectMenuFits(page);
    await expect(page.locator(".lcd-menu-grid")).toContainText("1:FreqOn");
    await expect(page.locator(".lcd-menu-grid")).toContainText("2:FreqOff");

    await press(page, ["ac", "mode", "3"]);
    await expectMenuFits(page);
    await expect(page.locator(".lcd-menu-grid span")).toHaveCount(4);
    await expect(page.locator(".lcd-menu-grid span").last()).toHaveText("4:ln X");
    await press(page, ["down"]);
    await expectMenuFits(page);
    await expect(page.locator(".lcd-menu-grid span").last()).toHaveText("8:1/X");
  });

  test("phone mode grids keep their visible rows and readouts inside the LCD", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("./");

    await press(page, ["mode", "3", "1"]);
    await expectGridFits(page, "stat");

    await press(page, ["mode", "6", "1", "5", "2", "equals", "1", "equals", "1", "equals", "1", "equals"]);
    await expectGridFits(page, "matrix");

    await press(page, ["mode", "7", "alpha", "rparen", "square"]);
    for (const prompt of ["f(x)=", "Start?", "End?", "Step?"]) {
      await expect(page.getByTestId("lcd-result")).toHaveText(prompt);
      await expectVisibleContentFits(page);
      await press(page, ["equals"]);
    }
    await expectGridFits(page, "table");

    await press(page, ["mode", "8", "1", "2", "1", "equals", "2", "equals"]);
    await expectGridFits(page, "vector");

    await press(page, ["mode", "5", "2"]);
    await expectGridFits(page, "eqn");
  });
});

test("compact CALC defaults, binary digits and complex component rows", async ({ page }) => {
  await page.setViewportSize({ width: 568, height: 320 });
  await page.goto("./");
  await press(page, ["3", "alpha", "neg", "add", "alpha", "dms", "calc"]);
  await expect(page.getByTestId("lcd-expr")).toHaveText("A?");
  await expect(page.getByTestId("lcd-result")).toHaveText("0");
  await expectVisibleContentFits(page);
  await press(page, ["ac", "mode", "4", "log", "1", "1", "div", "1", "0", "equals"]);
  await expect(page.getByTestId("lcd-result")).toHaveText("0000000000000001");
  await expectVisibleContentFits(page);
  await press(page, ["mode", "2", "shift", "mode", "2", "2", "add", "6", "eng", "equals"]);
  await expect(page.getByTestId("lcd-line-result-row-1")).toContainText("6i");
  await expectVisibleContentFits(page);
});
