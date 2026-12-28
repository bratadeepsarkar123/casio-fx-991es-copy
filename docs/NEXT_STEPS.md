# Calculator roadmap after the LCD stress tests

**Days 1 and 2 implemented locally.** The [calculation and touch report](CALCULATION_AND_TOUCH.md) records the deadline, tap measurements and two reproduced failures. The next work is to reconcile the six shorthand key sequences and expand the error recovery matrix.

The six-day sequence is an estimate. The starting baseline was 601 passing unit and golden checks, 216 browser checks across three Chromium profiles, 12 explicit viewport sizes and all eight modes. The [requirement ledger](MANUAL_REQUIREMENT_LEDGER.md) tracks coverage against the selected 46-page guide.

## Work order

| When | Work | Evidence needed to finish |
| --- | --- | --- |
| Day 1 | **Keep lengthy calculations interruptible.** Measure normal and unusually large sums, integration and differentiation. Exercise a worker that never replies. | Valid examples still give their documented answers. AC, ON, timeout and a late reply leave the calculator usable. |
| Day 2 | **Test taps where space is tight.** Add real touch events to the existing browser suite. Sample inside each key and near shared boundaries. | A map of all 50 keys shows any misses or unintended neighbors. Each intended tap dispatches exactly once. |
| Days 3–4 | **Close calculation and recovery gaps.** Reconcile the key catalog, test remaining range boundaries and check visible error recovery. | Each new case has a manual page, setup, key sequence, expected display and a linked test or a documented unknown. |
| Day 5 | **Check visual regressions and measure speed.** Review the same LCD states across compact landscape, the reported window and portrait. Profile long input and scrolling. | Reviewed screen comparisons and reproducible before/after timings for any optimization that ships. |
| Day 6 | **Rehearse an offline update.** Use two consecutive local production builds under the same base path. | After an update and offline restart, the chassis, keymap, stored settings and calculation worker still work. |

The first two workstreams ran in parallel. Recheck the affected screens after any code fixes, then run the offline update rehearsal on the final build.

## 1. Calculation reliability

The [summation loop](../src/calc/calculus.ts) validates the endpoints and iterates once per term. The [store](../src/store.ts) now enforces a 30-second deadline for numerical workers. The [browser tests](../e2e/selected-calculus.spec.ts) exercise both user cancellation and expiry.

- Keep the E-17 control Σ(X+1) from 1 to 5 = 20. Include a one-term sum at 9,999,999,999 to distinguish a large endpoint from a large workload.
- Measure ordinary and long valid calculations first. Simulate the unresponsive worker with fake timers in [store-calculus.test.ts](../src/store-calculus.test.ts). Avoid running billions of terms to completion.
- Choose a documented web safety deadline from the measurements. Clear the timer on every exit, terminate overdue work, clear the busy indicator and preserve memory. A late reply must never overwrite a new result. Verify that 2+3=5 works immediately after recovery.
- Keep any web safeguard distinct from Casio's undocumented timing and Stack ERROR thresholds.

## 2. Touch accuracy and visual review

![Comparison of SHIFT, fraction and equals hit areas at three viewport sizes](selected-manual-evidence/key-targets-plan.png)

The illustration uses the [chassis image](../public/assets/chassis-fx-991es-plus-2.png), [key rectangles](../public/keymap.json) and [layout rules](../src/ui/Chassis.tsx). Sizes are estimated CSS pixels before browser rounding. The crops are enlarged four times. At 568×320, the fraction key is about 14.5×11.4 pixels. That makes it a good test target. Actual tap failure rates have yet to be measured.

- Extend [the rotation checks](../e2e/display-resize.spec.ts) beyond center-point hit testing. For 390×844, 639×516 and 568×320, sample each center and four points inset from the side midpoints. That gives 750 target probes. Inspect gaps separately. Use touch input for representative SHIFT, ALPHA, direction, fraction, DEL, AC and equals sequences. Test rapid taps, holding, release and rotation mid-entry.
- **Visualize** hits, misses and neighboring activations on the photographed keypad. Retain the original coordinates unless evidence shows a reproducible problem. Recheck adjacent keys after each adjustment.
- **Build a comparison sheet** using the existing Playwright captures. Put fraction entry, 32/23, the longest menu, 3×3 MATRIX, TABLE, VECTOR, a long expression, SOLVE and an error screen in rows, with one column per size. Include the full chassis once per size. Stabilize blinking carets for screenshots and retain live bounds checks for clipping. Review image changes before accepting new baselines.

## 3. Manual examples and recovery

A read-only check of the [86 catalog records](../sources/selected-manual/examples.jsonl) against the public keymap found **60 single sequences, 18 multi-sequence records containing only known key IDs, 6 shorthand records and 2 source references**. Key names alone cannot establish a passing calculation. Twenty-five records lack a trace status, including the two references.

1. Replace shorthand with explicit fixtures for E-7 input limits, E-9 capture, E-12 history, E-8 height and the two E-4 overflow probes. Link each record to a current reducer or browser assertion. Preserve historical observations separately. Reconcile the E-39 mixed-fraction record with [the current test](../e2e/selected-numeric.spec.ts) by replaying both starting configurations.
2. Use the [requirement ledger](MANUAL_REQUIREMENT_LEDGER.md) to select untested E-38/E-39 boundaries. Check the nearest practical inside value, the endpoint and an outside value. Keep an observed outside-range response labeled as an observation if the guide gives no required response.
3. For reachable E-40/E-41 errors, verify the visible title, instructions, cursor, AC and supported correction actions. Begin with Math, Syntax, Argument, Dimension, Variable, Can't Solve, Insufficient MEM and Time Out. Replay [the E-40 correction](../src/calc/selected-editor-conformance.test.ts) by entering 14÷0×2, equals, RIGHT, LEFT, 1, equals. Verify the result 14/5. Check memory and the next calculation after recovery.

## 4. Optimize only where measurements justify it

| Measure | Reproducible workload | Decision |
| --- | --- | --- |
| Key press to painted LCD | Run the same 89-digit entry, cursor traversal, nested fraction and rotation on the same browser and device profile. Record median, 95th percentile and long tasks over repeated runs. | Use a browser performance trace to separate LCD layout, React rendering and synchronous storage writes. Change the largest measured contributor first. |
| Equals to result or cancellation | Compare the E-17 sum, derivative and integral with a long canceled sum. Separate first use from repeated use. | Investigate worker startup only if it contributes materially. Retain cancellation and stale-reply protection. |
| Startup and offline return | Record cold load, warm reload and offline startup. Check the 1.32 MB chassis PNG, main script and worker separately. | Consider lossless image optimization if transfer or decoding dominates. Verify identical decoded pixels and key alignment. |

Record device, browser version, build and run count with each comparison. Ship an optimization only if it improves the measured workload beyond run-to-run variation and preserves correctness, persistence and visual checks.

## 5. Release rehearsal and open evidence

- Warm build A, save an angle setting and a memory value, update to B at the same local origin, and verify the new service worker takes control. Restart offline, confirm the chassis image decodes, inspect the saved state and evaluate the E-17 integral. Repeat on an installed Android PWA when a device is available. Keep browser emulation and physical-device evidence separate.
- Run the pinned unit, TypeScript, build and Playwright checks. Refresh the Pages fallback with `npm run pages:sync` and compare generated files with the production output. Local verification is independent of publishing.
- **Keep open** the E-40 stack trigger, MATRIX one-row keys 7–9, the E-27 BASE-N prose/diagram conflict and constant 26 reference conditions. Capture model, edition, setup, exact keys, display and recovery when matching evidence becomes available. Keep the selected constants dataset. See [discrepancies](MANUAL_DISCREPANCIES.md) and [edition comparison](SECOND_EDITION_COMPARISON.md).

The [first review](CALCULATION_AND_TOUCH.md) includes the keypad map, a recovered calculation and the E-40 correction trace.
