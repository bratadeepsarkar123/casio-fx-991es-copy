import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AUTO_OFF_MS, createInitialState, dispatchKeys, reduce } from "./calc/machine.ts";
import { lcdIndicators, lcdResult } from "./ui/lcdModel.ts";
import { CALCULATION_TIMEOUT_MS, useCalcStore } from "./store.ts";
import type { CalcState } from "./calc/types.ts";

interface Request {
  id: number;
  state: CalcState;
  event: Parameters<typeof reduce>[1];
}

class FakeWorker {
  static instances: FakeWorker[] = [];
  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: (() => void) | null = null;
  request: Request | null = null;
  terminated = false;

  constructor() {
    FakeWorker.instances.push(this);
  }

  postMessage(request: Request) {
    this.request = request;
  }

  terminate() {
    this.terminated = true;
  }

  complete() {
    this.queueCompletion()();
  }

  queueCompletion() {
    if (!this.request) throw new Error("No calculation request was posted");
    const { id, state, event } = this.request;
    const onmessage = this.onmessage;
    if (!onmessage) throw new Error("No calculation response handler was installed");
    // Capture a callback already queued before the worker is terminated.
    return () => onmessage({ data: { id, ok: true, state: reduce(state, event) } } as MessageEvent);
  }
}

function sigmaInput() {
  return dispatchKeys(createInitialState(0), [
    "shift", "logab", "alpha", "rparen", "add", "1", "right", "1", "right", "5",
  ], 0);
}

describe("cancellable numerical calculation dispatch", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(0);
    FakeWorker.instances = [];
    vi.stubGlobal("Worker", FakeWorker);
    useCalcStore.setState({ state: createInitialState(0) });
  });

  afterEach(() => {
    useCalcStore.getState().hydrate();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    useCalcStore.setState({ state: createInitialState(0) });
  });

  it("runs the canonical equals reducer in the worker and preserves SHIFT= formatting", () => {
    useCalcStore.setState({ state: sigmaInput() });
    useCalcStore.getState().dispatch({ keyId: "equals", source: "test", nowMs: 1 });
    expect(useCalcStore.getState().state.calculationPending).toBe(true);
    const worker = FakeWorker.instances.at(-1);
    worker?.complete();
    expect(worker?.terminated).toBe(true);
    expect(useCalcStore.getState().state.calculationPending).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
    vi.advanceTimersByTime(CALCULATION_TIMEOUT_MS);
    expect(lcdResult(useCalcStore.getState().state)).toBe("20");
    expect(useCalcStore.getState().state.history).toHaveLength(1);
    expect(useCalcStore.getState().state.ans).toBe("20");

    useCalcStore.getState().dispatch({ keyId: "shift", source: "test", nowMs: 2 });
    useCalcStore.getState().dispatch({ keyId: "equals", source: "test", nowMs: 3 });
    FakeWorker.instances.at(-1)?.complete();
    expect(useCalcStore.getState().state.resultDecimal).toBe(true);
    expect(lcdResult(useCalcStore.getState().state)).toBe("20");
  });

  it("keeps multi-statement progression and Disp while evaluating in the worker", () => {
    const sigma = sigmaInput().editor.root[0];
    if (!sigma) throw new Error("Missing Σ input");
    const state = {
      ...createInitialState(0),
      editor: { ...sigmaInput().editor, root: [sigma, { t: "colon" }, { t: "num", s: "1" }] },
    } as CalcState;
    useCalcStore.setState({ state });
    useCalcStore.getState().dispatch({ keyId: "equals", source: "test", nowMs: 1 });
    FakeWorker.instances.at(-1)?.complete();
    expect(lcdResult(useCalcStore.getState().state)).toBe("20");
    expect(useCalcStore.getState().state.multiStatement).not.toBeNull();
    expect(lcdIndicators(useCalcStore.getState().state).disp).toBe(true);

    useCalcStore.getState().dispatch({ keyId: "equals", source: "test", nowMs: 2 });
    FakeWorker.instances.at(-1)?.complete();
    expect(lcdResult(useCalcStore.getState().state)).toBe("1");
    expect(useCalcStore.getState().state.multiStatement).toBeNull();
    expect(lcdIndicators(useCalcStore.getState().state).disp).toBe(false);
  });

  it.each([
    { shift: false, expectedM: "51" },
    { shift: true, expectedM: "11" },
  ])("offloads numerical memory evaluation with SHIFT=$shift", ({ shift, expectedM }) => {
    const input = sigmaInput();
    useCalcStore.setState({
      state: { ...input, shift, memoryM: "31", variables: { ...input.variables, M: "31" } },
    });
    useCalcStore.getState().dispatch({ keyId: "mplus", source: "test", nowMs: 1 });
    expect(useCalcStore.getState().state).toMatchObject({ calculationPending: true, memoryM: "31" });
    FakeWorker.instances.at(-1)?.complete();
    const result = useCalcStore.getState().state;
    expect(lcdResult(result)).toBe("20");
    expect(result).toMatchObject({ calculationPending: false, memoryM: expectedM, variables: { M: expectedM } });
  });

  it("keeps ALPHA M insertion and post-result M+ synchronous for a numerical expression", () => {
    const input = sigmaInput();
    useCalcStore.setState({ state: { ...input, alpha: true } });
    const mplus = { keyId: "mplus", source: "test", nowMs: 1 } as const;
    useCalcStore.getState().dispatch(mplus);
    expect(FakeWorker.instances).toHaveLength(0);
    expect(useCalcStore.getState().state.editor).toEqual(reduce({ ...input, alpha: true }, mplus).editor);

    const result = reduce(input, { keyId: "equals", source: "test", nowMs: 1 });
    useCalcStore.setState({ state: result });
    useCalcStore.getState().dispatch({ ...mplus, nowMs: 2 });
    expect(FakeWorker.instances).toHaveLength(0);
    expect(useCalcStore.getState().state).toMatchObject({ calculationPending: false, memoryM: "20", variables: { M: "20" } });
  });

  it.each(["ac", "on"] as const)("%s cancels an in-flight worker, clears its timer and discards late results", (keyId) => {
    const input = sigmaInput();
    useCalcStore.setState({ state: input });
    useCalcStore.getState().dispatch({ keyId: "equals", source: "test", nowMs: 1 });
    const worker = FakeWorker.instances.at(-1);
    expect(worker?.terminated).toBe(false);
    const completeLate = worker?.queueCompletion();

    useCalcStore.getState().dispatch({ keyId: "9", source: "test", nowMs: 2 });
    expect(worker?.terminated).toBe(false);
    expect(useCalcStore.getState().state.editor.root).toEqual(input.editor.root);
    expect(useCalcStore.getState().state.calculationPending).toBe(true);

    useCalcStore.getState().dispatch({ keyId, source: "test", nowMs: 3 });
    expect(worker?.terminated).toBe(true);
    const afterCancel = useCalcStore.getState().state;
    expect(afterCancel.editor.root).toEqual(keyId === "ac" ? [] : input.editor.root);
    expect(afterCancel.calculationPending).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
    vi.advanceTimersByTime(CALCULATION_TIMEOUT_MS);
    completeLate?.();
    expect(useCalcStore.getState().state).toEqual(afterCancel);
  });

  it("times out a silent worker, preserves memory and recovers even if it replies late", () => {
    const input = sigmaInput();
    const memory = {
      ans: "17",
      memoryM: "31",
      variables: { ...input.variables, A: "29", M: "31" },
    };
    useCalcStore.setState({ state: { ...input, ...memory } });
    useCalcStore.getState().dispatch({ keyId: "equals", source: "test", nowMs: 1 });
    const worker = FakeWorker.instances.at(-1);
    const completeLate = worker?.queueCompletion();
    expect(useCalcStore.getState().state.calculationPending).toBe(true);

    vi.advanceTimersByTime(CALCULATION_TIMEOUT_MS - 1);
    expect(worker?.terminated).toBe(false);
    expect(useCalcStore.getState().state.calculationPending).toBe(true);

    vi.advanceTimersByTime(1);
    expect(worker?.terminated).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
    const timedOut = useCalcStore.getState().state;
    expect(timedOut).toMatchObject({
      ...memory,
      calculationPending: false,
      screen: { kind: "error", code: "Time Out Error" },
    });
    completeLate?.();
    expect(useCalcStore.getState().state).toEqual(timedOut);

    for (const keyId of ["ac", "2", "add", "3", "equals"] as const) {
      useCalcStore.getState().dispatch({ keyId, source: "test", nowMs: 1 + CALCULATION_TIMEOUT_MS });
    }
    const recovered = useCalcStore.getState().state;
    expect(lcdResult(recovered)).toBe("5");
    expect(recovered).toMatchObject({ ...memory, ans: "5" });
    completeLate?.();
    expect(useCalcStore.getState().state).toEqual(recovered);
  });

  it.each([
    { name: "CALC substitution", keys: ["alpha", "neg", "calc"] },
    { name: "SOLVE initial guess", keys: ["alpha", "rparen", "sub", "2", "shift", "calc"] },
  ] as const)("offloads a numerical $name and clears the prompt on timeout", ({ keys }) => {
    const input = dispatchKeys(createInitialState(0), [
      ...keys, "shift", "logab", "alpha", "rparen", "shift", "rparen", "1", "shift", "rparen", "5", "rparen",
    ], 0);
    expect(input.calcSession ?? input.solveSession).toBeTruthy();
    useCalcStore.setState({ state: input });
    useCalcStore.getState().dispatch({ keyId: "equals", source: "test", nowMs: 1 });
    expect(useCalcStore.getState().state.calculationPending).toBe(true);
    vi.advanceTimersByTime(CALCULATION_TIMEOUT_MS);
    expect(useCalcStore.getState().state).toMatchObject({
      screen: { kind: "error", code: "Time Out Error" },
      calcSession: null,
      solveSession: null,
    });
    useCalcStore.getState().dispatch({ keyId: "ac", source: "test", nowMs: CALCULATION_TIMEOUT_MS + 2 });
    expect(useCalcStore.getState().state.editor.root).toEqual([]);
  });

  it("cancels a SHIFT evaluation without switching off or accepting its reply during the next calculation", () => {
    useCalcStore.setState({ state: { ...sigmaInput(), shift: true } });
    const dispatch = useCalcStore.getState().dispatch;
    dispatch({ keyId: "equals", source: "test", nowMs: 1 });
    const previous = FakeWorker.instances[0]!.queueCompletion();
    dispatch({ keyId: "ac", source: "test", nowMs: 2 });
    expect(useCalcStore.getState().state.power).toBe("on");
    useCalcStore.setState({ state: sigmaInput() });
    dispatch({ keyId: "equals", source: "test", nowMs: 3 });
    previous();
    expect(useCalcStore.getState().state.calculationPending).toBe(true);
    expect(vi.getTimerCount()).toBe(1);
    FakeWorker.instances[1]!.complete();
    expect(lcdResult(useCalcStore.getState().state)).toBe("20");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("does not offload an active menu and lets a late equals trigger idle power-off", () => {
    useCalcStore.setState({ state: { ...sigmaInput(), menu: { kind: "setup", page: 0 } } });
    useCalcStore.getState().dispatch({ keyId: "equals", source: "test", nowMs: 1 });
    expect(FakeWorker.instances).toHaveLength(0);

    useCalcStore.setState({ state: { ...sigmaInput(), lastActivityMs: 0 } });
    useCalcStore.getState().dispatch({ keyId: "equals", source: "test", nowMs: AUTO_OFF_MS + 1 });
    expect(useCalcStore.getState().state.power).toBe("off");
    expect(useCalcStore.getState().state.screen.kind).toBe("off");
    expect(FakeWorker.instances).toHaveLength(0);
  });

  it.each([
    { elapsed: CALCULATION_TIMEOUT_MS + 1, screen: { kind: "error", code: "Time Out Error" } },
    { elapsed: AUTO_OFF_MS + 1, screen: { kind: "off" } },
  ])("rejects a reply after $elapsed ms even when the deadline callback has not run", ({ elapsed, screen }) => {
    useCalcStore.setState({ state: sigmaInput() });
    useCalcStore.getState().dispatch({ keyId: "equals", source: "test", nowMs: 1 });
    const worker = FakeWorker.instances.at(-1);
    vi.setSystemTime(1 + elapsed);
    expect(vi.getTimerCount()).toBe(1);
    expect(useCalcStore.getState().state.calculationPending).toBe(true);

    worker?.complete();
    expect(worker?.terminated).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
    expect(useCalcStore.getState().state).toMatchObject({ calculationPending: false, screen, ans: "0" });
  });

  it.each([
    { stop: "worker error", screen: "error" },
    { stop: "hydrate", screen: "input" },
    { stop: "idle shutdown", screen: "off" },
  ] as const)("clears the deadline on $stop", ({ stop, screen }) => {
    useCalcStore.setState({ state: sigmaInput() });
    useCalcStore.getState().dispatch({ keyId: "equals", source: "test", nowMs: 1 });
    const worker = FakeWorker.instances.at(-1);
    const completeLate = worker?.queueCompletion();
    expect(vi.getTimerCount()).toBe(1);

    if (stop === "worker error") worker?.onerror?.();
    if (stop === "hydrate") useCalcStore.getState().hydrate();
    if (stop === "idle shutdown") useCalcStore.getState().tick(AUTO_OFF_MS + 1);

    expect(worker?.terminated).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
    const settled = useCalcStore.getState().state;
    expect(settled.calculationPending).toBeFalsy();
    expect(settled.screen.kind).toBe(screen);
    vi.advanceTimersByTime(CALCULATION_TIMEOUT_MS);
    completeLate?.();
    expect(useCalcStore.getState().state).toEqual(settled);
  });

  it("returns Time Out Error instead of running unbounded calculus on the UI thread without workers", () => {
    vi.stubGlobal("Worker", undefined);
    useCalcStore.setState({ state: sigmaInput() });
    useCalcStore.getState().dispatch({ keyId: "equals", source: "test", nowMs: 1 });
    expect(useCalcStore.getState().state.screen).toMatchObject({ kind: "error", code: "Time Out Error" });
    expect(FakeWorker.instances).toHaveLength(0);
  });
});
