import { create } from "zustand";
import { applyIdleTimeout, AUTO_OFF_MS, commitEqualsError, createInitialState, reduce } from "./calc/machine.ts";
import { containsNumericalCall } from "./calc/calculus.ts";
import { loadPersisted, savePersisted } from "./calc/persist.ts";
import type { KeyEvent } from "./calc/keys.ts";
import type { CalcState, ErrorCode } from "./calc/types.ts";

export interface CalcStore {
  state: CalcState;
  dispatch: (event: KeyEvent) => void;
  recordActivity: (nowMs?: number) => boolean;
  tick: (nowMs?: number) => void;
  hydrate: () => void;
}

// Web safety deadline, independent of the calculator's numerical input range.
export const CALCULATION_TIMEOUT_MS = 30_000;

let nextCalculationId = 1;
let pendingCalculation: { id: number; worker: Worker; timer: ReturnType<typeof setTimeout> } | null = null;

function cancelPendingCalculation(): void {
  const pending = pendingCalculation;
  if (!pending) return;
  pendingCalculation = null;
  clearTimeout(pending.timer);
  pending.worker.terminate();
}

function shouldUseCalculationWorker(state: CalcState, event: KeyEvent): boolean {
  if (state.pendingInputRecall || state.power !== "on" || state.mode !== "COMP" ||
      state.menu.kind !== "none" || state.screen.kind === "error") return false;

  // M+ and M− evaluate unfinished input. ALPHA M just inserts a variable.
  const isSubmit = event.keyId === "equals" ||
    (event.keyId === "mplus" && !state.alpha && state.screen.kind !== "result") ||
    (event.keyId === "calc" && !state.shift && !state.alpha && !state.calcSession);
  if (!isSubmit) return false;
  // A CALC substitution or SOLVE guess can itself contain a numerical call.
  const source = state.calcSession?.source ?? state.multiStatement?.source;
  return containsNumericalCall(state.editor.root) || Boolean(source && containsNumericalCall(source));
}

function calculationError(snapshot: CalcState, code: ErrorCode): CalcState {
  // A prompt left active here would consume AC or the next equals after recovery.
  return commitEqualsError({ ...snapshot, calcSession: null, solveSession: null, multiStatement: null }, code);
}

export const useCalcStore = create<CalcStore>((set, get) => ({
  state: createInitialState(Date.now()),
  recordActivity: (nowMs = Date.now()) => {
    const current = get().state;
    if (current.power !== "on" || current.calculationPending) {
      return false;
    }
    const timedOut = applyIdleTimeout(current, nowMs);
    if (timedOut !== current) {
      set({ state: timedOut });
      savePersisted(timedOut);
      return false;
    }
    const next = { ...current, lastActivityMs: nowMs };
    set({ state: next });
    savePersisted(next);
    return true;
  },
  hydrate: () => {
    cancelPendingCalculation();
    set({ state: loadPersisted(Date.now()) });
  },
  dispatch: (event) => {
    const nowMs = event.nowMs ?? Date.now();
    const current = get().state;
    if (pendingCalculation && current.power === "on" && nowMs - current.lastActivityMs >= AUTO_OFF_MS) {
      cancelPendingCalculation();
      const next = applyIdleTimeout({ ...current, calculationPending: false }, nowMs);
      set({ state: next });
      savePersisted(next);
      return;
    }
    if (pendingCalculation && event.keyId !== "ac" && event.keyId !== "on") {
      return;
    }
    cancelPendingCalculation();
    const ready = current.calculationPending ? { ...current, calculationPending: false } : current;
    const dispatched = { ...event, nowMs };
    if (nowMs - ready.lastActivityMs < AUTO_OFF_MS && shouldUseCalculationWorker(ready, dispatched)) {
      const id = nextCalculationId++;
      const snapshot: CalcState = {
        ...ready,
        lastActivityMs: nowMs,
        calculationPending: false,
      };
      const pending = {
        ...snapshot,
        shift: false,
        alpha: false,
        hyp: false,
        screen: { kind: "input" as const },
        result: null,
        resultDecimal: false,
        calculationPending: true,
      };
      const startedAt = Date.now();
      const finish = (response: { ok: true; state: CalcState } | { ok: false; code: ErrorCode }) => {
        if (pendingCalculation?.id !== id) return;
        cancelPendingCalculation();
        if (!get().state.calculationPending) return;
        // A throttled tab may deliver the completion before an overdue timer.
        const elapsed = Date.now() - startedAt;
        let next: CalcState;
        if (elapsed >= AUTO_OFF_MS) {
          next = applyIdleTimeout(snapshot, nowMs + elapsed);
        } else if (elapsed >= CALCULATION_TIMEOUT_MS) {
          next = calculationError(snapshot, "Time Out Error");
        } else {
          next = response.ok ? { ...response.state, calculationPending: false } : calculationError(snapshot, response.code);
        }
        set({ state: next });
        savePersisted(next);
      };
      const timeout = () => finish({ ok: false, code: "Time Out Error" });
      try {
        const worker = new Worker(new URL("./calc/calculation.worker.ts", import.meta.url), { type: "module" });
        pendingCalculation = { id, worker, timer: setTimeout(timeout, CALCULATION_TIMEOUT_MS) };
        set({ state: pending });
        savePersisted(pending);
        worker.onmessage = (message: MessageEvent<{ id: number; ok: true; state: CalcState } | { id: number; ok: false; code: ErrorCode }>) => {
          if (message.data.id === id) finish(message.data);
        };
        worker.onerror = timeout;
        worker.onmessageerror = timeout;
        worker.postMessage({ id, state: snapshot, event: dispatched });
        return;
      } catch {
        cancelPendingCalculation();
        const next = calculationError(snapshot, "Time Out Error");
        set({ state: next });
        savePersisted(next);
        return;
      }
    }
    const next = reduce(ready, dispatched);
    set({ state: next });
    savePersisted(next);
  },
  tick: (nowMs = Date.now()) => {
    const current = get().state;
    const next = applyIdleTimeout(current, nowMs);
    if (next !== current) {
      cancelPendingCalculation();
      const settled = next.calculationPending ? { ...next, calculationPending: false } : next;
      set({ state: settled });
      savePersisted(settled);
    }
  },
}));
