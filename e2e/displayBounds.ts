import { expect, type Page } from "@playwright/test";

export async function press(page: Page, keys: readonly string[]) {
  for (const key of keys) await page.locator(`[data-key="${key}"]`).click();
}

// For examples where all content should fit, check every clipping ancestor.
// Range includes blank font leading. Measure the visible ink vertically so
// tightly typeset fractions aren't flagged just for trimming that whitespace.
export async function expectVisibleContentFits(page: Page, selector = "[data-testid=lcd]") {
  const failures = await page.locator(selector).evaluate((root) => {
    const errors: string[] = [];
    const context = document.createElement("canvas").getContext("2d")!;
    function check(el: Element, name: string, rect: Pick<DOMRect, "left" | "right" | "top" | "bottom">) {
      for (let p: Element | null = el; p; p = p.parentElement) {
        const clip = p.getBoundingClientRect();
        const style = getComputedStyle(p);
        const dx = style.overflowX === "visible" ? 0 : Math.max(clip.left - rect.left, rect.right - clip.right);
        const dy = style.overflowY === "visible" ? 0 : Math.max(clip.top - rect.top, rect.bottom - clip.bottom);
        if (dx > 1 || dy > 1) {
          errors.push(`${name} outside ${p.classList[0]} by x=${dx.toFixed(1)} y=${dy.toFixed(1)}`);
        }
      }
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const el = node.parentElement!;
      const text = node.textContent?.trim();
      if (!text || el.closest(".lcd-menu-linear")) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      const style = getComputedStyle(el);
      context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const ink = context.measureText(text);
      for (const rect of range.getClientRects()) {
        if (!rect.width) continue;
        const baseline = rect.top + ink.fontBoundingBoxAscent;
        check(el, text, {
          left: rect.left, right: rect.right,
          top: baseline - ink.actualBoundingBoxAscent,
          bottom: baseline + ink.actualBoundingBoxDescent,
        });
      }
    }
    for (const el of root.querySelectorAll(
      ".lcd-caret, .nat-frac, .nat-frac-bar, .nat-pow, .nat-sqrt, .nat-int-symbol, .nat-diff-operator, .nat-sigma-symbol",
    )) check(el, el.className, el.getBoundingClientRect());
    return errors;
  });
  expect(failures).toEqual([]);
}
