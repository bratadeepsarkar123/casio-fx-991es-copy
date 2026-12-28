# Calculation recovery and keypad touch results

## Long calculations

The browser can now recover from a numerical worker that stops responding. The [store](../src/store.ts) gives each request **30 seconds**. This is a web safeguard chosen from the measurements below. The selected guide does not specify a matching hardware deadline. A slow device can time out on a valid calculation.

The timer covers numerical COMP calculations, including M+ and M− on unfinished input, CALC substitutions and SOLVE guesses. The worker still receives the full input and modifier state. The live keypad consumes the modifier so AC can cancel a SHIFT operation without switching the calculator off. Finishing, canceling, loading saved state or powering off clears the timer and terminates the worker. A reply from an old request cannot replace a newer one. If a suspended tab resumes after the idle deadline, automatic power-off takes priority.

### Production Chromium measurements

The local run used the built calculator and actual worker. A browser observer measured elapsed time from activating equals to the LCD clearing its busy flag. The first submission and repeated submissions on the same expression are included. These are local samples of end-to-end calculation time, excluding key entry and final screen paint.

| Input | Answer | Runs | Median | Range |
| --- | ---: | ---: | ---: | ---: |
| E-17 integral of ln(X) from 1 to e | 1 | 10 | 66.55 ms | 50.9–87.1 ms |
| E-17 derivative of sin(X) at π/2 in radians | 0 | 10 | 51.15 ms | 44.4–78.6 ms |
| E-17 sum of X+1 from 1 to 5 | 20 | 10 | 36.2 ms | 33.9–42.7 ms |
| Sum of X from 9,999,999,999 to itself | 9,999,999,999 | 10 | 35.8 ms | 32.8–49.8 ms |
| Sum of X+1 from 1 to 100,000 | 5,000,150,000 | 5 | 1,169.1 ms | 1,053.8–1,590.8 ms |

A separate Node 22.14.0 sample of five 100,000-term evaluations peaked at 5.79 seconds under concurrent work. The 30-second safeguard leaves roughly five times that observed duration. A one-term sum near the allowed upper endpoint remains fast, so the numerical endpoint limit stays unchanged.

One live sum of X from 1 to 9,999,999,999 reached **Time Out Error after 30,004.7 ms**. AC followed by 2+3 returned 5. The [automated browser check](../e2e/selected-calculus.spec.ts) advances the page clock with a real worker running and also checks Ans. The [store tests](../src/store-calculus.test.ts) cover memory, late replies, a silent worker, cancellation, reloading and delayed callbacks.

| Deadline reached | E-40 correction at 568×320 |
| --- | --- |
| ![Time Out Error and recovery choices](selected-manual-evidence/calculation-timeout.png) | ![14 divided by 10 times 2 equals 14 over 5](selected-manual-evidence/e40-recovered.png) |

The [E-40 browser trace](../e2e/display-resize.spec.ts) enters 14÷0×2 and presses equals. Math ERROR appears. RIGHT then LEFT returns the caret to the divisor. Inserting 1 changes the expression to 14÷10×2 and equals returns 14/5.

## Touch accuracy

At 568×320 a single tap on 6 produced 66. Five rapid taps produced ten digits. Chromium emitted a touch pointer-down followed by a touch click with detail zero. The [key handler](../src/ui/Chassis.tsx) now processes the press once and keeps click activation for assistive and programmatic use.

![Keypad hit map for three window sizes](selected-manual-evidence/touch-targets.png)

| Viewport | Intended targets | Gap taps reaching a bordering key | Gap taps reaching no key |
| --- | ---: | ---: | ---: |
| 390×844 | 250/250 | 65 | 16 |
| 639×516 | 250/250 | 75 | 6 |
| 568×320 | 250/250 | 80 | 0 |

The [touch suite](../e2e/touch.spec.ts) probes the center of each of 50 keys and four points inset 20% from the sides. It records trusted browser touch targets while suppressing dispatch during mapping. Separate functional tests check single, repeated and held presses, release, direction keys, modifiers, DEL, AC and editing 96/69 through rotation. The reduced answer is 32/23 and the mixed form is 1 9/23.

Of 242 taps between keys, Chromium routed 220 to one of the two bordering keys. No other key received a gap tap. Browser touch targeting can extend beyond key rectangles. The map was identical before and after the dispatch fix, so the photographed keypad and hit zones remain unchanged. Actual finger accuracy and installed Android behavior still require device evidence.

### Repeat the focused checks

Use the pinned Node and npm versions in the [README](../README.md) and a production preview. The mobile project runs the three-size touch suite once and attaches the measured `touch-map.json` to the Playwright result.

```sh
npm test -- src/store-calculus.test.ts src/store-activity.test.ts
npm run test:e2e -- e2e/touch.spec.ts e2e/selected-calculus.spec.ts e2e/display-resize.spec.ts
```
