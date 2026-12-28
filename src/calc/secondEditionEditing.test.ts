import { describe, expect, it } from "vitest";
import { createInitialState, dispatchKeys } from "./machine.ts";
import type { KeyId } from "./keys.ts";
import { lcdExpression, lcdExpressionParts, lcdResult } from "../ui/lcdModel.ts";

function run(keys: KeyId[]) {
  return dispatchKeys(createInitialState(0), keys, 0);
}

describe("second-edition input and error-recovery traces", () => {
  // CASIO-FX570-991ES-9910NG-2E-84P, PDF p72 / printed p71, 2E-072-01/02.
  it("uses LEFT to return to the divide-by-zero location and corrects the printed 14/0×2 example", () => {
    let state = run(["1", "4", "div", "0", "mul", "2", "equals"]);
    expect(state.screen).toMatchObject({ kind: "error", code: "Math ERROR" });

    state = dispatchKeys(state, ["left"], 0);
    expect(state.screen.kind).toBe("input");
    expect(lcdExpression(state)).toBe("14÷0×2");
    expect(lcdExpressionParts(state)).toMatchObject({ before: "14÷0", after: "×2" });
    expect(state.editor.cursor).toMatchObject({ path: [], index: 3, offset: null });

    state = dispatchKeys(state, ["left", "1", "equals"], 0);
    expect(lcdExpression(state)).toBe("14÷10×2");
    expect(state.screen.kind).toBe("result");
    expect(lcdResult(state)).toBe("14/5");
  });

  it("keeps the caret between register tokens and operators without empty parentheses", () => {
    // PDF pp65, 70. The printed tokens are MatC, VctA and VctB.
    const matrix = run(["mode", "6", "ac", "shift", "4", "8", "shift", "4", "5", "rparen", "left"]);
    expect(lcdExpressionParts(matrix)).toMatchObject({ before: "Trn(MatC", after: ")", showCaret: true });
    const vector = run(["mode", "8", "ac", "shift", "5", "3", "shift", "5", "7", "shift", "5", "4", "left"]);
    expect(lcdExpressionParts(vector)).toMatchObject({ before: "VctA·", after: "VctB", showCaret: true });
    const end = dispatchKeys(vector, ["right"], 0);
    expect(lcdExpressionParts(end)).toMatchObject({ before: "VctA·VctB", after: "" });
    expect(end.editor.cursor.path).toEqual([]);
  });

  // PDF p72 / printed p71, 2E-072-01: AC is the Cancel exit from an error screen.
  it("uses AC to cancel an error and clear the erroneous input", () => {
    let state = run(["1", "4", "div", "0", "mul", "2", "equals"]);
    expect(state.screen).toMatchObject({ kind: "error", code: "Math ERROR" });

    state = dispatchKeys(state, ["ac"], 0);
    expect(state.screen.kind).toBe("input");
    expect(state.editor.root).toEqual([]);
    expect(lcdExpression(state)).toBe("");
    expect(state.result).toBeNull();
  });
});
