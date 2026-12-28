import { describe, expect, it } from "vitest";
import { createInitialState, dispatchKeys } from "./machine.ts";
import { lcdExpression, lcdResult } from "../ui/lcdModel.ts";
import { matrixToDecGrid } from "./matrixNumeric.ts";
import { vectorToDecCells } from "./vectorNumeric.ts";
import type { KeyId } from "./keys.ts";
import type { CalcState } from "./types.ts";

function run(keys: KeyId[], start?: CalcState): CalcState {
  return dispatchKeys(start ?? createInitialState(0), keys, 0);
}

describe("second-edition mode examples against the selected 46-page baseline", () => {
  it("STAT frequency example retains its weighted rows and gives the printed mean and population deviation", () => {
    // 2E-054-02 (PDF 54 / printed 53); selected manual E-24, PDF 25.
    const state = run([
      "shift", "mode", "down", "4", "1", "mode", "3", "1",
      "1", "equals", "2", "equals", "3", "equals", "4", "equals", "5", "equals",
      "down", "right", "1", "equals", "2", "equals", "3", "equals", "2", "equals", "1", "equals",
      "ac",
    ]);
    expect(state.stat?.rows.slice(0, 5).map(({ x, freq }) => [x, freq])).toEqual([
      ["1", "1"], ["2", "2"], ["3", "3"], ["4", "2"], ["5", "1"],
    ]);
    const mean = run(["shift", "1", "4", "2", "equals"], state);
    expect(lcdResult(mean)).toBe("3");
    const populationDeviation = run(["ac", "shift", "1", "4", "3", "equals"], mean);
    expect(lcdResult(populationDeviation)).toBe("1.154700538");
  });

  it("BASE-N binary division cuts off the fractional result", () => {
    // 2E-057-04 (PDF 57 / printed 56); selected manual E-26, PDF 27.
    const state = run(["mode", "4", "log", "1", "1", "div", "1", "0", "equals"]); // 11₂ / 10₂ = 1.1₂
    expect(state.baseN?.radix).toBe(2);
    expect(state.baseN?.value).toBe("1");
    expect(lcdResult(state)).toBe("0000000000000001");
  });

  it("MATRIX accepts and evaluates a populated 3×3 boundary register", () => {
    // 2E-062-04 states the 3×3 maximum; selected manual E-29, PDF 30, has the same limit.
    // The determinant key sequence uses the documented E-32 operation (PDF 33).
    const state = run([
      "mode", "6", "1", "1",
      "1", "equals", "0", "equals", "0", "equals",
      "0", "equals", "1", "equals", "0", "equals",
      "0", "equals", "0", "equals", "1", "equals",
      "ac", "shift", "4", "7", "shift", "4", "3", "rparen", "equals",
    ]);
    const matrixA = state.matrix?.registers.A;
    if (!matrixA) throw new Error("Expected MatA to be assigned");
    expect(matrixToDecGrid(matrixA)).toEqual([["1", "0", "0"], ["0", "1", "0"], ["0", "0", "1"]]);
    expect(lcdResult(state)).toBe("1");
  });

  it("VECTOR enters the documented three-component VctC and returns its magnitude", () => {
    // 2E-069-04 (PDF 69 / printed 68); selected manual E-34, PDF 35.
    const entered = run([
      "mode", "8", "shift", "5", "1", "3", "1", "2", "equals", "neg", "1", "equals", "2", "equals",
    ]);
    expect(entered.vector?.phase).toBe("editor");
    expect(entered.vector?.editorReg).toBe("C");
    const vectorC = entered.vector?.registers.C;
    if (!vectorC) throw new Error("Expected VctC to be assigned");
    expect(vectorToDecCells(vectorC)).toEqual(["2", "-1", "2"]);

    const state = run(["ac", "shift", "hyp", "shift", "5", "5", "rparen", "equals"], entered);
    expect(lcdExpression(state)).toBe("Abs(VctC)");
    expect(lcdResult(state)).toBe("3");
  });

  it("TABLE permits exactly 30 generated rows and rejects a 31st", () => {
    // 2E-067-04 (PDF 67 / printed 66) gives the 30-row ceiling. The selected 46-page
    // baseline E-33 (PDF 34) documents the TABLE function and inclusive generated rows.
    const makeRange = (end: "29" | "30"): CalcState => run([
      "mode", "7", "alpha", "rparen", "equals",
      "0", "equals", ...[...end].map((digit) => digit as KeyId), "equals", "1", "equals",
    ]);
    const thirty = makeRange("29");
    expect(thirty.table?.rows).toHaveLength(30);
    expect(thirty.table?.rows[0]?.xApprox).toBe("0");
    expect(thirty.table?.rows[29]?.xApprox).toBe("29");
    expect(lcdExpression(thirty)).toBe("X=0");

    const thirtyOne = makeRange("30");
    expect(thirtyOne.screen).toMatchObject({ kind: "error", code: "Insufficient MEM Error" });
  });
});
