# Second-edition manual ledger: functions and complex numbers

## Source and scope

- Source ID: `CASIO-FX570-991ES-9910NG-2E-84P`, Casio *fx-570ES PLUS / fx-991ES PLUS / fx-9910NG PLUS User's Guide (2nd edition / NATURAL-V.P.A.M.)*; 84-page PDF SHA-256 `f6878c7c39c0ea3ab48fbe76ed1743907cf161dc84607d8062a8a504aa4421cb`.
- Scope: PDF pp28-47; printed page = PDF page - 1 (printed pp27-46). The entries report only what this edition's guide states. They do not transfer authority from the owner's selected 46-page guide, establish calculator hardware behavior, or claim exact app equivalence.
- The local per-page text cache was read for every page in scope. Its text layer omits many physical key legends and LCD drawings and can misread glyphs or spatially arranged formulas. Where a key legend, diagram, or intermediate screen is not recoverable from the text, the status is called out below.

## Page ledger

### PDF p28 / printed p27 - function calculations, pi/e, trigonometric and hyperbolic functions

- **2E-028-01 - COMP mode and interruption:** Function calculations use COMP; the page's pictured entry is MODE, 1. The guide warns that functions can delay results and says AC interrupts a calculation before a result appears. The pictured mode/AC keys were visually reviewed.
- **2E-028-02 - pi and e precision:** The displayed approximations are shorter than the internal values used in calculations: pi displays as 3.141592654 while the internal value is 3.14159265358980; e displays as 2.718281828 while the internal value is 2.71828182845904.
- **2E-028-03 - Trigonometric functions:** Set the angle unit first. In Deg, Example 1 enters `sin, 3, 0, ), =` and returns 0.5; Example 2 enters `SHIFT, sin (sin^-1), 0, decimal, 5, ), =` and returns 30 degrees. Both pictured sequences were visually checked.
- **2E-028-04 - Hyperbolic functions:** Pressing `hyp` opens the function menu; the angle-unit setting does not affect these calculations. Example 1 gives sinh(1) = 1.175201194, but the source does not picture the example's full key sequence after opening that menu.

### PDF p29 / printed p28 - hyperbolic, angle-unit conversion, exponential and logarithmic functions

- **2E-029-01 - Inverse hyperbolic example:** The pictured hyp, 5 (cosh^-1), 1, close-parenthesis, equals sequence returns 0.
- **2E-029-02 - Angle-unit conversion:** Degrees, radians, and grads are selectable through SHIFT, Ans (DRG), then a menu choice; the example uses menu choices 2 for radians and 3 for grads. With Deg active, pi/2 radians returns 90 degrees and 50 grads returns 45 degrees. The key sequence and both displays were visually checked.
- **2E-029-03 - Exponential input:** Entry differs between Natural and Linear Display. With Sci 3 selected by SHIFT, MODE (SETUP), 7 (Sci), 3, both displayed methods for e^5 times 2 return 2.97 x 10^2. The Natural example moves right from the exponent before multiplying; the Linear example closes the exponential argument. Keycaps were visually checked.
- **2E-029-04 - Logarithm bases:** The `log` key enters `log(a,b)`; base 10 is assumed when a is omitted. A separate `log□` base-template key is available only in Natural Display and requires an explicit base. The page shows `log(1000)=3`; the base-2 example continues on p30. Both key legends and input form were visually checked.

### PDF p30 / printed p29 - logarithmic and power/root functions

- **2E-030-01 - Logarithm examples:** Example 2's base-2 log of 16 returns 4: Linear keys are `log, 2, SHIFT, ), (comma), 16, ), =`; Natural keys are `log-base template, 2, Right, 16, =`. Example 3, log base 2 of 4^3, returns 6 with the pictured `log-base template, 2, Right, 4, SHIFT, x² (x³), =`; Example 4, (log base 2 of 4)^3, returns 8 with `log-base template, 2, Right, 4, Right, SHIFT, x² (x³), =`. Although Examples 3–4 are labeled for Natural and Linear Display, the source pictures only these Natural-template key strings; it does not show separate Linear sequences.
- **2E-030-02 - Natural logarithm:** Select Sci 3 with `SHIFT, MODE (SETUP), 7 (Sci), 3`; then `ln, 9, 0, ), =` displays 4.50 x 10^0.
- **2E-030-03 - Power and root entry:** The pictured Natural sequence for 1.2 x 10^3 is `1, decimal, 2, ×10^x, 3, =` -> 1200; for (1+1)^(2+2), `(, 1, +, 1, ), x^□, 2, +, 2, =` -> 16; for (5^2)^3, `(, 5, x², ), SHIFT, x² (x³), =` -> 15625. For the fifth root of 32, Natural keys are `SHIFT, x^□ (ⁿ√□), 5, Right, 32, =`; Linear keys are `5, SHIFT, x^□ (ⁿ√□), 32, ), =`; both return 2. The diagrams give the Fix 3 setup for the following sqrt(2) x 3 example; its expression keys and displays are recorded under p31. These sequences were visually checked.

### PDF p31 / printed p30 - power/root examples and integration

- **2E-031-01 - Power/root results:** Continuing Example 5 from p30, select Fix 3 with `SHIFT, MODE (SETUP), 6 (Fix), 3`. Natural input `√□, 2, Right, ×, 3, =` first displays exact `3√2`; `SHIFT, =` gives 4.243. Linear input `√□, 2, ), ×, 3, =` gives 4.243. Example 6's Linear sequence is `SHIFT, cube-root, 5, ), +, SHIFT, cube-root, (−), 27, ), =` -> -1.290024053. Example 7's Linear sequence is `(, 3, x^-1, −, 4, x^-1, ), x^-1, =` -> 12. The page shows all three examples' keycaps and results.
- **2E-031-02 - Consecutive postfix operations:** The guide warns that certain power/root/inverse operations cannot be entered consecutively; in the shown Natural Display case, pressing Right between powers permits a repeated-power expression. It also says x^2, x^3, and x^-1 can be used in complex calculations. The pictured operation icons and example were visually reviewed.
- **2E-031-03 - Integration method and syntax:** Integration is numerical and uses Gauss-Kronrod. Natural Display uses a bounded integral template; Linear Display uses `integral(f(x), a, b, tol)`. Omitted `tol` defaults to 1 x 10^-5. Example 1, integral from 1 to e of ln(x), returns 1 in both displays. Natural keys shown are `integral template, ln, ALPHA, ) (X), ), Right, 1, Right, ALPHA, e, =`; Linear keys are `integral, ln, ALPHA, ) (X), ), SHIFT, ), (comma), 1, SHIFT, ), (comma), ALPHA, e, ), =`. These key sequences and the output were visually checked.

### PDF p32 / printed p31 - integration examples, precautions, and tips

- **2E-032-01 - Integration examples:** Example 2's Linear key sequence is `integral, 1, ÷, ALPHA, ) (X), x², SHIFT, ), (comma), 1, SHIFT, ), (comma), 5, SHIFT, ), (comma), 1, ×10^x, (−), 7, ), =`; with `tol` 1 x 10^-7 it returns 0.8. Example 3 uses Rad and omits `tol`; the pictured Natural sequence is `integral template, (, sin, ALPHA, ) (X), ), +, cos, ALPHA, ) (X), ), ), x², Right, 0, Up, SHIFT, ×10^x (π), =` and returns pi. The source identifies Rad as the angle unit but does not show the key sequence for setting it. Both worked sequences were visually checked.
- **2E-032-02 - Mode and expression limits:** Integration is available in COMP only. Pol, Rec, integral, d/dx, and Sigma are disallowed in the integrand, bounds, or tolerance positions.
- **2E-032-03 - Tolerance and error conditions:** Trigonometric integrands require Rad. A smaller `tol` requests more precision and takes longer; an entered `tol` must be at least 1 x 10^-14. The guide warns of tolerance errors and large result errors for discontinuities, abrupt changes, sign-changing regions, or wide intervals; subdividing the interval may improve accuracy.
- **2E-032-04 - Combining positive and negative areas:** For periodic functions or intervals with positive and negative function values, the guide recommends separate integrations by cycle or sign and combining the results. The graph and split-integral diagram were visually reviewed.

### PDF p33 / printed p32 - integration subdivision and differential calculations

- **2E-033-01 - Fluctuating integration values:** If tiny changes to the interval cause large changes in results, divide it at points x1, x2, and so on, integrate each segment, and combine the partial results. The diagram shows smaller subintervals in the region where the function fluctuates rapidly; that visual guidance was checked.
- **2E-033-02 - Differential method and syntax:** Differentiation approximates derivatives with the central-difference method. Natural Display uses a derivative template evaluated at x=a; Linear Display uses `d/dx(f(x), a, tol)`. If omitted, `tol` defaults to 1 x 10^-10.
- **2E-033-03 - Differential examples:** In Rad, the derivative of sin(x) at pi/2 is 0 in both Natural and Linear Display. The key diagrams use SHIFT plus the integral/derivative template key; the Natural example moves to the evaluation slot with Right. A Linear Display example differentiates 3x^2 - 5x + 2 at 2 with `tol` 1 x 10^-12 and returns 7. The pictured keys and outputs were visually checked; no unpictured cursor state is inferred.

### PDF p34 / printed p33 - differential limits and Sigma

- **2E-034-01 - Differential constraints:** Differentiation is COMP-only; Pol, Rec, integral, d/dx, and Sigma are disallowed in the function, evaluation point, or tolerance fields. Trigonometric functions require Rad. Smaller `tol` increases precision and time; an entered value must be at least 1 x 10^-14.
- **2E-034-02 - Differential convergence and precision:** If omitted tolerance does not converge, the calculator adjusts it automatically. Nonconsecutive or rapidly changing points, extreme magnitudes, inflection points, nondifferentiable points, and near-zero derivative values may reduce precision or cause an error.
- **2E-034-03 - Sigma definition and range:** Sigma sums f(a), f(a+1), through f(b), inclusive. Natural and Linear Display use different templates. Bounds must be integers with -1 x 10^10 < a <= b < 1 x 10^10.
- **2E-034-04 - Sigma example and exclusions:** The example sums x+1 from 1 through 5 and returns 20. Natural keys shown are `SHIFT, log/Sigma, ALPHA, ) (X), +, 1, Right, 1, Right, 5, =`; Linear keys are `SHIFT, log/Sigma, ALPHA, ) (X), +, 1, SHIFT, ), (comma), 1, SHIFT, ), (comma), 5, ), =`. Pol, Rec, integral, d/dx, and Sigma are disallowed inside the function or bounds. Both key layouts and results were visually checked.

### PDF p35 / printed p34 - rectangular/polar coordinate conversion

- **2E-035-01 - Coordinate conversions:** Pol converts rectangular (x,y) coordinates to polar (r,theta); Rec performs the reverse. Set the angle unit first. Results are assigned to X and Y (r and theta for Pol; x and y for Rec).
- **2E-035-02 - Angle range and examples:** The displayed theta range is -180 degrees < theta <= 180 degrees. In Deg, Pol(sqrt(2),sqrt(2)) returns r=2, theta=45 degrees; Rec(sqrt(2),45 degrees) returns X=1, Y=1. In Linear Display, Pol places r and theta on separate result lines.
- **2E-035-03 - Key sequences and diagrams:** The coordinate diagrams show the direction of Pol and Rec. The pictured keys are SHIFT + for Pol and SHIFT - for Rec; input/result diagrams and keycaps were visually checked. No cursor state beyond the pictured templates is specified.

### PDF p36 / printed p35 - factorial, absolute value, random functions

- **2E-036-01 - Factorial:** The pictured sequence enters (5+3), presses SHIFT and x^-1 (x!), and returns 40320.
- **2E-036-02 - Absolute value:** Natural and Linear Display have different input templates. The example uses SHIFT, hyp (Abs) on |2-7|, then multiplies by 2; both formats return 10.
- **2E-036-03 - Random decimal:** Ran# generates a pseudo-random value from 0.000 through 0.999; Natural Display shows its result as a fraction. The pictured sequence uses 1000, SHIFT, decimal (Ran#), equals, then equals to generate further samples 634, 92, and 175. The guide says these values are illustrative; actual results differ.
- **2E-036-04 - Random integer:** RanInt(a,b) generates a random integer from a through b. The example asks for the range 1 to 6; the key sequence and outputs continue on p37.

### PDF p37 / printed p36 - random integers, permutations, combinations, rounding

- **2E-037-01 - Random integer example:** The pictured sequence enters RanInt(1,6) using ALPHA, decimal (RanInt), then the two bounds; equals generates 2, then further equals presses show 6 and 1. The guide says these values are illustrative and actual results differ.
- **2E-037-02 - Permutations and combinations:** For selecting four people from ten, SHIFT + multiplication (nPr) returns 5040; SHIFT + division (nCr) returns 210.
- **2E-037-03 - Rnd behavior:** Rnd first makes its argument decimal, then rounds according to current display digits. Norm 1/2 uses ten digits; Fix/Sci use their selected digit. Rnd also replaces the internal value with the rounded value, unlike display formatting alone.
- **2E-037-04 - Rnd example:** Under Fix 3, (10/3) x 3 displays 10.000, while Rnd(10/3) x 3 gives 9.999. The example invokes Rnd with SHIFT, 0; the Fix 3 setup and operation keys were visually checked.

### PDF p38 / printed p37 - CALC expressions and substitutions

- **2E-038-01 - CALC scope:** CALC stores variable-containing expressions for later use in COMP or CMPLX. Accepted forms include ordinary expressions, multi-statements, and equations with one variable on the left. Enter equality with ALPHA, CALC, (=), then press CALC to begin. The illustrated keys and prompts were visually reviewed.
- **2E-038-02 - Variable prompts and reuse:** In the 3A+B example, CALC prompts for A and then B; entering (5,10) yields 25, and a subsequent (7,20) yields 41. Press AC to exit CALC.
- **2E-038-03 - Complex CALC continuation:** The page begins an A+Bi expression example evaluated in polar format; its sequence/results continue on PDF p39.

### PDF p39 / printed p38 - complex CALC and SOLVE rules

- **2E-039-01 - Complex CALC example:** In CMPLX, store A+Bi and select polar output with SHIFT, 2 (CMPLX), 3 (r-angle-theta). CALC evaluates the pictured pairs sqrt(3)+i and 1+sqrt(3)i as 2 angle 30 degrees and 2 angle 60 degrees. AC exits CALC. While in CALC, use Linear Display input procedures.
- **2E-039-02 - SOLVE method and mode:** SOLVE uses Newton's method and works in COMP only.
- **2E-039-03 - SOLVE equation forms:** An expression containing X is treated as equal to zero and solved for X. The guide also permits `{equation}, {solution variable}` to choose another variable, e.g. solve Y from Y=X+5.
- **2E-039-04 - SOLVE restrictions:** Functions with opening parentheses must be closed. Integral, derivative, Sigma, Pol, and Rec are prohibited in the equation.
- **2E-039-05 - Example continuation and keycaps:** The pictured example enters Y=AX^2+B, using ALPHA for variables and ALPHA, CALC (=) for equality; the parameter prompts and initial guess continue on p40. The equation-entry keys were visually checked; the later cursor transitions are not specified on this page.

### PDF p40 / printed p39 - SOLVE prompts, solution, and limitations

- **2E-040-01 - Prompt sequence:** The illustrated SOLVE flow asks for Y's value, shows its current value, then asks for an initial X value. The sample uses Y=0, A=1, B=-2 and initial X=1; the solution screen shows X=1.414213562 with residual 0. These screen stages and keycaps were visually reviewed.
- **2E-040-02 - Session controls:** Enter SOLVE with SHIFT, CALC (SOLVE). While the session is active, use Linear Display input procedures; AC exits SOLVE. The entry/exit keys are visible in the page examples.
- **2E-040-03 - Newton-method limitations:** The initial guess may need to be moved closer to a solution; SOLVE can fail despite a solution and returns only one solution when several exist. The guide lists sine, exponential, and square-root equations as difficult cases.
- **2E-040-04 - Solution output:** Solutions are always displayed in decimal form.

### PDF p41 / printed p40 - SOLVE result and continuation screens

- **2E-041-01 - Result fields and residual:** The solution screen includes the input equation, solved variable, solution, and left-side-minus-right-side residual. A residual closer to zero indicates a more accurate solution.
- **2E-041-02 - Continue prompt:** After a preset number of convergence attempts without a solution, SOLVE asks `Continue: [=]`. The page says to press equals to continue or AC to cancel. Prompt text and buttons were visually checked; no number of attempts is stated.
- **2E-041-03 - Example:** For y=x^2-x+1, enter the equation with `ALPHA, S⇔D (Y), ALPHA, CALC (=), ALPHA, ) (X), x², −, ALPHA, ) (X), +, 1`; then `SHIFT, CALC (SOLVE), 3, =, 1, =` supplies y=3 and the stated initial X=1, returning X=2 with residual 0. The p42 continuation shows X=3/residual 0 for y=7 and X=4/residual 0 for y=13, alongside the pictured follow-up key strings `=, 7, =, =` and `=, 13, =, =`; the guide does not explain the intermediate screen state for these repeats. The entry and first solution sequence were visually checked; full repeated sequences are not specified.

### PDF p42 / printed p41 - scientific constants, first codes

- **2E-042-01 - Availability and entry:** The calculator has 40 named built-in scientific constants usable in every mode except BASE-N. Insert a constant by opening CONST and entering its two-digit code; the page art shows SHIFT, 7 (CONST). This key path and code entry were visually reviewed.
- **2E-042-02 - Examples:** Example 1 uses `AC, SHIFT, 7 (CONST), 2, 8, =` and displays C0 = 299792458. Example 2 enters `AC, fraction-template, 1, Down, √, SHIFT, 7 (CONST), 3, 2 (epsilon0), SHIFT, 7 (CONST), 3, 3 (mu0), =` for 1/sqrt(epsilon0 times mu0), which also displays 299792458. Both sequences and outputs were visually checked.
- **2E-042-03 - Catalog start:** Codes 01-06 identify proton mass, neutron mass, electron mass, muon mass, Bohr radius, and Planck constant.

### PDF p43 / printed p42 - remaining constants and data vintage

- **2E-043-01 - Catalog:** Codes 07-40 name the remaining constants, including the magnetic moment, molar-volume, radiation, and electromagnetic entries. The guide states that values use CODATA (2014).
- **2E-043-02 - Molar-volume condition:** Code 26 (Vm) is printed as ideal-gas molar volume at 237.15 K and 100 kPa. The text extract and high-resolution render agree on `237.15`; whether this is an error in the guide is unresolved, and no correction is inferred.
- **2E-043-03 - Individual displayed values:** This catalog page does not list all numeric outputs; no claim is made here about exact constant result values beyond examples on PDF p42.

### PDF p44 / printed p43 - metric-conversion commands

- **2E-044-01 - Availability and selection:** Metric conversion works in all calculation modes except BASE-N and TABLE. Press SHIFT, 8 (CONV), then the two-digit command number. The command prompt and key sequence were visually checked.
- **2E-044-02 - Examples and catalog:** In LineIO, code 02 converts 5 cm to inches and displays 1.968503937; code 22 converts 100 g to ounces and displays 3.527396584; code 38 converts -31 degrees C to Fahrenheit and displays -23.8. Codes 01-16 list paired conversion directions. The shown LCD results and table were visually checked.
- **2E-044-03 - Cursor/state detail:** No cursor path or intermediate input state beyond the pictured conversion-number prompt is specified.

### PDF p45 / printed p44 - conversion catalog and provenance

- **2E-045-01 - Remaining commands:** Codes 17-40 cover the remaining conversion pairs, including pressure, power, force/energy, temperature, and J/cal directions.
- **2E-045-02 - Data basis and temperature:** Conversion formula data cites NIST Special Publication 811 (2008). J/cal conversion is specified for values at 15 degrees C. The page was visually reviewed for its data note and table layout.

### PDF p46 / printed p45 - complex-number mode

- **2E-046-01 - Mode and input forms:** Enter CMPLX with MODE, 2. Complex values may use rectangular a+bi or polar r angle theta form; output follows the complex-format setup setting. Mode and key legends were visually reviewed.
- **2E-046-02 - Examples:** With CMPLX active, Example 1 enters `(, 2, +, 6, ENG (i), ), ÷, (, 2, ENG (i), ), =` -> 3-i. Example 2 enters `2, SHIFT, (−) (∠), 45, =` -> sqrt(2)+sqrt(2)i with a+bi result format. Example 3 enters `√□, 2, Right, +, √□, 2, Right, ENG (i), =` -> 2∠45 with r∠theta result format. The three pictured key sequences and outputs were visually checked.
- **2E-046-03 - Angle/output rules:** For polar results, select the angle unit before calculating. Displayed theta satisfies -180 degrees < theta <= 180 degrees. In Linear Display, real/imaginary or radius/angle components appear on separate lines.

### PDF p47 / printed p46 - complex examples and result-format commands

- **2E-047-01 - Complex examples:** Example 1 enters `(, 1, −, ENG (i), ), x^-1, =` -> 1/2 + (1/2)i. Example 2 enters `(, 1, +, ENG (i), ), x², +, (, 1, −, ENG (i), ), x², =` -> 0. Example 3 enters `SHIFT, 2 (CMPLX), 2 (Conjg), 2, +, 3, ENG (i), ), =` -> 2-3i. For Example 4 in Deg, Abs keys are `SHIFT, hyp (Abs), 1, +, ENG (i), =` -> sqrt(2), and arg keys are `SHIFT, 2 (CMPLX), 1 (arg), 1, +, ENG (i), ), =` -> 45. The source diagrams and outputs were visually checked.
- **2E-047-02 - Format override:** The guide permits an r∠theta or a+bi command at the end of a calculation to override the complex-format setup for that result. The pictured r∠theta case enters `√□, 2, Right, +, √□, 2, Right, ENG (i), SHIFT, 2 (CMPLX), 3 (▶r∠theta), =` -> 2∠45. The reverse case enters `2, SHIFT, (−) (∠), 45, SHIFT, 2 (CMPLX), 4 (▶a+bi), =` -> sqrt(2)+sqrt(2)i. The command key sequences and outputs were visually checked.
- **2E-047-03 - STAT transition:** The next section says enter STAT with MODE, 3, then select a statistics type from the screen. The mode key and transition heading were visually reviewed; later STAT behavior is outside this page slice.

## Existing repository evidence

These filenames contain related implementation or tests in the checkout. Their presence is only a navigation hint; each is **related; 84p source not separately verified** and does not establish that the linked test covers this edition's exact rule.

- **COMP functions and numeric operations, pp27-36:** `src/calc/evaluate.ts`, `src/calc/numeric.ts`, `src/calc/calculus.ts`, `src/calc/numeric.test.ts`, `src/calc/calculus.test.ts`, `golden/comp-leftovers.test.ts`.
- **Random and rounding operations, pp35-36:** `src/calc/evaluate.ts`, `src/calc/numeric.ts`, `src/calc/numeric.test.ts`, `src/calc/selected-numeric.test.ts`, `src/calc/state-transitions.test.ts`.
- **CALC and SOLVE, pp37-40:** `src/calc/calcSession.ts`, `src/calc/calc-session.test.ts`, `src/ui/calc-solve-lcd.test.tsx`.
- **Scientific constants and unit conversions, pp41-44:** `src/calc/scientificData.ts`, `src/calc/scientificData.test.ts`.
- **Complex numbers and mode state, pp45-46:** `src/calc/complex.ts`, `src/calc/cmplx-state.test.ts`, `golden/cmplx.test.ts`.

Other rules in this slice are **not assessed** against the running app here. This ledger asserts no physical-calculator behavior or cross-edition equivalence. No tests were run.

## Visual review record

PyMuPDF renders were made temporarily and inspected with `view_image`; temporary images were removed after review. Full-page source renders reviewed:

| PDF page | Printed page | Checks made |
| ---: | ---: | --- |
| 28 | 27 | COMP entry and AC interruption; pi/e precision text; trig Example 1–2 sequences and outputs. The sinh example's full key sequence is not pictured. |
| 29 | 28 | DRG menu key and choices; angle-conversion outputs; exponential Natural/Linear entry and Sci 3 results; log/log-base key labels. |
| 30 | 29 | Base-2 logarithm sequences and outputs; distinct log-exponent outputs 6 and 8; ln sequence/result; pictured power/root key sequences. Linear log-base example sequences are not transcribed in the ledger. |
| 31 | 30 | Power/root Example 5–7 sequences and results; consecutive-postfix note; Natural/Linear integration Example 1 sequences and result. |
| 32 | 31 | Both integral example sequences and results; cautions, tolerance constraints, sign-splitting diagram. The Rad setup sequence is not pictured. |
| 33 | 32 | Interval subdivision diagram for fluctuating integrals; differential template examples, key movement and results 0 and 7. |
| 34 | 33 | Differential constraints and auto-tolerance rule; inclusive Sigma formula/range and both pictured example sequences/results. |
| 35 | 34 | Pol/Rec coordinate diagrams and direction; SHIFT+plus/minus keycaps; Linear result-line split and sample outputs. |
| 36 | 35 | Factorial and Abs keys/results; Ran# invocation and illustrative samples; RanInt section lead-in. |
| 37 | 36 | RanInt key sequence and illustrative results; nPr/nCr keys and values; Rnd setup/key and contrasting outputs. |
| 38 | 37 | CALC modes/forms, prompts, values 25 and 41, AC exit. |
| 39 | 38 | Complex CALC polar-format command and outputs; AC exit; SOLVE equation input and restrictions. |
| 40 | 39 | SOLVE prompts, initial guess, solution screen, exit and Newton limitations. |
| 41 | 40 | Residual labels/value, Continue prompt controls, SOLVE equation entry and y=3 sequence/result; follow-up y=7/13 screens are on p42. |
| 42 | 41 | Scientific-constant availability, SHIFT+7 entry, both example sequences and outputs (299792458), code 28 / codes 32–33. |
| 43 | 42 | At 2.3x render, confirmed the printed `Vm` condition is 237.15 K / 100 kPa. |
| 44 | 43 | SHIFT+8 CONV key path, number prompt, three conversion outputs and codes 01-16. |
| 45 | 44 | Conversion catalog layout, NIST (2008) note, 15-degree-C condition. |
| 46 | 45 | CMPLX mode entry and all three worked-example sequences/results; rectangular/polar rules and Linear Display note. |
| 47 | 46 | Four complex worked-example sequences/results, conjugate/absolute-value/argument operations, both format-override sequences, STAT transition. |

All source pages PDF pp28-47 now have full-page visual review records above. Some cursor movement is shown only as a key icon without a separately pictured cursor position, and the guide does not show every intermediate LCD state or timing; those states remain unstated. Visual review confirms what the manual prints, not calculator hardware behavior. No physical calculator was available or used.
