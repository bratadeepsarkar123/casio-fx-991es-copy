import { writeFile } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";

const sizes = [
  { width: 390, height: 844 },
  { width: 639, height: 516 },
  { width: 568, height: 320 },
] as const;

const keySelector = "button[data-key]";

async function resize(page: Page, size: (typeof sizes)[number]) {
  await page.setViewportSize(size);
  await page.evaluate(() => new Promise<void>(resolve =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
}

async function tap(page: Page, keys: readonly string[]) {
  for (const key of keys) await page.locator(`[data-key="${key}"]`).tap();
}

interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface KeyRect extends Rect {
  id: string;
}

function targetPoints({ x, y, width, height }: KeyRect) {
  return [
    { position: "center", x: x + width * 0.5, y: y + height * 0.5 },
    { position: "top", x: x + width * 0.5, y: y + height * 0.2 },
    { position: "right", x: x + width * 0.8, y: y + height * 0.5 },
    { position: "bottom", x: x + width * 0.5, y: y + height * 0.8 },
    { position: "left", x: x + width * 0.2, y: y + height * 0.5 },
  ].map(point => ({ ...point, x: Math.round(point.x), y: Math.round(point.y) }));
}

function gapPoints(keys: KeyRect[]) {
  const points = new Map<string, { between: [string, string]; x: number; y: number }>();
  for (const axis of ["x", "y"] as const) {
    const across = axis === "x" ? "y" : "x";
    const length = axis === "x" ? "width" : "height";
    const span = axis === "x" ? "height" : "width";
    for (const before of keys) {
      for (const after of keys) {
        const near = before[axis] + before[length];
        const far = after[axis];
        const start = Math.max(before[across], after[across]);
        const end = Math.min(before[across] + before[span], after[across] + after[span]);
        if (far <= near || far - near > Math.min(before[length], after[length]) || end <= start) continue;

        const midpoint = Math.round((near + far) / 2);
        const shared = Math.round((start + end) / 2);
        if (midpoint <= near || midpoint >= far || shared <= start || shared >= end) continue;
        const x = axis === "x" ? midpoint : shared;
        const y = axis === "y" ? midpoint : shared;
        if (keys.some(key => x >= key.x && x <= key.x + key.width &&
          y >= key.y && y <= key.y + key.height)) continue;

        points.set(`${x},${y}`, { between: [before.id, after.id], x, y });
      }
    }
  }
  return [...points.values()];
}

test.describe("touchscreen", () => {
  test("maps trusted touch targets and gaps across three viewport sizes", async ({ page }, testInfo) => {
    test.setTimeout(90_000);
    await page.goto("./");
    await expect(page.locator(keySelector)).toHaveCount(50);
    await page.evaluate(() => {
      const probe = document.createElement("div");
      probe.id = "touch-probe-events";
      probe.hidden = true;
      document.body.append(probe);
      window.addEventListener("pointerdown", event => {
        const key = (event.target as Element).closest("button[data-key]")?.getAttribute("data-key") ?? null;
        probe.append(JSON.stringify({ key, pointerType: event.pointerType, trusted: event.isTrusted }) + "\n");
        // Observe browser hit testing while keeping calculator state untouched.
        event.preventDefault();
        event.stopImmediatePropagation();
      }, true);
      window.addEventListener("click", event => {
        event.preventDefault();
        event.stopImmediatePropagation();
      }, true);
    });

    const viewports = [];
    for (const size of sizes) {
      await resize(page, size);
      const { chassis, keys } = await page.getByTestId("chassis-wrap").evaluate(wrap => {
        function rect(element: Element) {
          const { x, y, width, height } = element.getBoundingClientRect();
          return { x, y, width, height };
        }
        return {
          chassis: rect(wrap.querySelector("img")!),
          keys: [...wrap.querySelectorAll<HTMLButtonElement>("button[data-key]")]
            .map(button => ({ id: button.dataset.key!, ...rect(button) })),
        };
      });

      const targets = keys.flatMap(key => targetPoints(key).map(point => ({ expected: key.id, ...point })));
      const gapTargets = gapPoints(keys);
      const points = [...targets, ...gapTargets];
      for (const { x, y } of points) await page.touchscreen.tap(x, y);

      const events = await page.locator("#touch-probe-events").evaluate(element => {
        const lines = element.textContent!.trim().split("\n").filter(Boolean);
        element.textContent = "";
        return lines.map(line => JSON.parse(line)) as {
          key: string | null;
          pointerType: string;
          trusted: boolean;
        }[];
      });
      expect(events.map(({ trusted, pointerType }) => [trusted, pointerType]))
        .toEqual(points.map(() => [true, "touch"]));

      const probes = targets.map((point, index) => {
        const actual = events[index]!.key;
        const outcome = actual === point.expected ? "hit" : actual === null ? "miss" : "neighbor";
        return { ...point, actual, outcome };
      });
      const gaps = gapTargets.map((point, index) => {
        const actual = events[targets.length + index]!.key;
        return { ...point, actual, outcome: actual === null ? "empty" : "key" };
      });
      viewports.push({ ...size, chassis, keys, probes, gaps });
    }

    const artifact = testInfo.outputPath("touch-map.json");
    await writeFile(artifact, JSON.stringify({ viewports }, null, 2));
    await testInfo.attach("touch-map.json", { path: artifact, contentType: "application/json" });

    for (const { width, height, probes, gaps } of viewports) {
      const viewport = `${width}×${height}`;
      expect(probes, viewport).toHaveLength(250);
      expect(new Set(probes.map(({ x, y }) => `${x},${y}`)).size, viewport).toBe(250);
      expect(gaps.length, viewport).toBeGreaterThan(0);
      expect.soft(probes.filter(probe => probe.outcome !== "hit"), viewport).toEqual([]);
      // Chromium can route near misses to a nearby key on touch devices.
      expect.soft(gaps.filter(gap => gap.actual !== null && !gap.between.includes(gap.actual)), viewport)
        .toEqual([]);
    }
  });

  test("dispatches fast taps and a held key exactly once per press", async ({ page, context }) => {
    await resize(page, sizes[2]);
    await page.goto("./");
    const expr = page.getByTestId("lcd-expr");
    const six = page.locator('[data-key="6"]');
    await expect(six).toBeVisible();
    const { x, y, width, height } = (await six.boundingBox())!;
    const center = { x: Math.round(x + width / 2), y: Math.round(y + height / 2) };
    await page.touchscreen.tap(center.x, center.y);
    await expect(expr).toHaveText("6");
    await tap(page, ["ac"]);

    for (let index = 0; index < 5; index++) await page.touchscreen.tap(center.x, center.y);
    await expect(expr).toHaveText("66666");

    // Playwright tap has no hold option. Send a real Chromium touch contact and release.
    const session = await context.newCDPSession(page);
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [center] });
    await expect(expr).toHaveText("666666");
    await page.waitForTimeout(600);
    await expect(expr).toHaveText("666666");
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await session.detach();
    await expect(expr).toHaveText("666666");
    await tap(page, ["del"]);
    await expect(expr).toHaveText("66666");
    await tap(page, ["ac"]);
    await expect(expr).toHaveText("");
  });

  test("uses modifiers and edits a fraction through rotation with touch", async ({ page }) => {
    await resize(page, sizes[0]);
    await page.goto("./");
    const expr = page.getByTestId("lcd-expr");
    await tap(page, ["alpha", "rparen"]);
    await expect(expr).toHaveText("X");
    await tap(page, ["ac", "9", "6", "frac", "6", "8"]);

    await resize(page, sizes[2]);
    await expect(page.getByTestId("lcd-caret")).toBeVisible();
    await tap(page, ["left", "del"]);
    const denominator = expr.locator(".nat-frac-den");
    await expect(denominator).toHaveText("8");
    await tap(page, ["6", "right", "del", "9"]);
    await expect(denominator).toHaveText("69");
    await tap(page, ["up"]);
    await expect(expr.locator(".nat-frac-num").getByTestId("lcd-caret")).toBeAttached();
    await tap(page, ["down"]);
    await expect(denominator.getByTestId("lcd-caret")).toBeAttached();
    await tap(page, ["equals"]);

    const result = page.getByTestId("nat-result-frac");
    await expect(result.locator(".nat-frac-num")).toHaveText("32");
    await expect(result.locator(".nat-frac-den")).toHaveText("23");
    await tap(page, ["shift", "sd"]);
    await expect(result.locator(".nat-frac-num")).toHaveText("9");
    await expect(result.locator(".nat-frac-den")).toHaveText("23");
  });
});
