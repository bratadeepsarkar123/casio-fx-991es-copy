# Second-edition manual ledger: errors, reference, and FAQs

## Source and scope

- Source ID: `CASIO-FX570-991ES-9910NG-2E-84P`, Casio *fx-570ES PLUS / fx-991ES PLUS / fx-9910NG PLUS User's Guide* (2nd edition / NATURAL-V.P.A.M.). Cover publication mark: 2/2024; copyright: 2019.
- Source file: `fx-570ES_991ES_9910NG_PLUS_EN.pdf`; SHA-256 `f6878c7c39c0ea3ab48fbe76ed1743907cf161dc84607d8062a8a504aa4421cb`.
- Scope: PDF pp72-84. PDF pp72-83 map to printed pp71-82; PDF p84 is an unnumbered back cover.
- The owner's selected 46-page guide remains the app-behavior authority. This is a separately cited 2nd-edition source; model-name overlap does not establish every regional variant's behavior or physical-device parity. See `../SELECTED_MANUAL.md` and `../MANUAL_REQUIREMENT_LEDGER.md` for the selected-source baseline.
- Full page text for this slice was extracted with `pypdf` using UTF-8 output. Tables and keycap images were checked on selected rendered pages; extracted text alone can lose formula layout and key legends. Unreadable/unchecked sequences and unsupported intermediate states are marked instead of inferred.

## Page ledger

### PDF p72 / printed p71 - Error screens and Math ERROR

- **2E-072-01 - Error-screen exits:** A calculation error displays a message. Left or right returns to the calculation with the cursor at the error location; AC returns to the calculation screen and clears both the message and erroneous expression. The page's display legend distinguishes AC as Cancel and the arrows as Goto.
- **2E-072-02 - Correction example:** For the mistaken `14 / 0 x 2`, either arrow opens the expression at the error. The illustrated correction changes the divisor to 10 and evaluates to `14/5`. The printed flow does not specify a universal cursor shape beyond positioning at the faulty location.
- **2E-072-03 - Math ERROR causes/actions:** Listed causes are an intermediate/final result beyond calculation range, input beyond an allowed range (especially for functions), or an illegal operation such as division by zero. The guide advises checking values, reducing digits, and retrying; a memory/variable used as a function argument must be within that function's range.
- **2E-072-04 - Visual evidence:** The error screen, Cancel/Goto legends, error-cursor correction sequence, and final fraction were visually checked. This is source evidence, not a physical-unit test.

### PDF p73 / printed p72 - Error messages, continued

- **2E-073-01 - Stack ERROR:** Numeric/command-stack capacity or matrix/vector-stack capacity was exceeded. The guide recommends simplifying the expression or splitting it into two or more calculations. It does not publish stack capacities here.
- **2E-073-02 - Syntax ERROR:** Cause is an invalid calculation format; action is to correct the expression.
- **2E-073-03 - Argument ERROR:** Cause is an invalid argument; action is to correct it. The page does not give a specific worked input.
- **2E-073-04 - Dimension ERROR (MATRIX/VECTOR only):** Begins with using a matrix/vector whose dimension was not specified; the incompatibility case and actions continue on printed p73.
- **2E-073-05 - Visual evidence:** The message names, cause/action blocks, and which stack classes are listed were visually checked. Exact message LCD raster is not treated as verified for the clone.

### PDF p74 / printed p73 - Error messages, continued

- **2E-074-01 - Dimension ERROR continuation:** Also occurs when matrix/vector dimensions do not support the requested operation. Specify dimensions and confirm the operands are compatible before retrying.
- **2E-074-02 - Variable ERROR (SOLVE only):** Occurs when no solution variable is selected and the equation has no X, or when a selected solution variable is absent from the equation. Include X when leaving the variable unspecified, or select a variable present in the equation.
- **2E-074-03 - Can't Solve Error (SOLVE only):** The calculator could not obtain a solution. Check the equation and try a starting value near the expected solution. No convergence algorithm, iteration count, or exact error-screen transition is specified here.
- **2E-074-04 - Insufficient MEM Error:** TABLE settings that would generate more than 30 X values exceed the table capacity. Narrow the range by changing Start, End, or Step.
- **2E-074-05 - Time Out Error:** The stated cause is a differential/integration calculation ending without its completion condition being met; the recovery instruction continues on printed p74.
- **2E-074-06 - Visual evidence:** The listed error names, mode qualifiers, and TABLE limit were visually checked. The guide does not provide a rendered worked error state for each one.

### PDF p75 / printed p74 - Timeout action, troubleshooting, battery warning

- **2E-075-01 - Timeout recovery:** Increasing `tol` is suggested; the guide warns this reduces solution precision.
- **2E-075-02 - Troubleshooting order:** Before assuming malfunction, check the expression, then the calculation mode. If unresolved, press ON to run the calculator's self-check. If it finds an abnormality, it initializes calculation mode and clears memory. The guide advises making separate copies of important data before this sequence.
- **2E-075-03 - Setup initialization:** As a final troubleshooting step, initialize modes/settings with CLR / Setup / Yes. This is distinct from the self-check's conditional action. Exact keycap modifiers for this row were visually checked in the page render.
- **2E-075-04 - Low-battery symptoms:** Replace a battery at the specified interval or when figures become dim. A dim display despite contrast adjustment, or figures failing to appear just after power-on, is identified as a low-battery sign.
- **2E-075-05 - Data loss and replacement begins:** Removing the battery erases all calculator memory. The page begins the physical battery-replacement procedure with power-off and screw/cover removal; remaining physical steps are on printed p75.
- **2E-075-06 - Visual evidence:** Troubleshooting order, ON self-check, setup-reset keycaps, low-battery warning, and the first replacement steps were visually checked. The hardware self-check and battery state are physical-only.

### PDF p76 / printed p75 - Battery replacement and priority 1-6

- **2E-076-01 - Physical battery replacement:** Remove and fit the battery with correct polarity, replace the cover, then initialize all with ON / SHIFT / 9 (CLR) / 3 (All) / equals (Yes). The guide says not to skip initialization. Battery removal, screws, cover, polarity, and battery chemistry are physical-only; no web-calculator equivalent is specified.
- **2E-076-02 - Evaluation order rule:** Equal-priority items evaluate left to right.
- **2E-076-03 - Priority levels 1-6:** (1) parenthesized expressions; (2) functions taking a right argument with its closing parenthesis; (3) postfix functions/markers (squares, cubes, reciprocal, factorial, sexagesimal/angle markers, percent, engineering notation), powers and roots; (4) fractions; (5) unary negative sign and BASE-N radix symbols; (6) metric-conversion commands and STAT estimated values.
- **2E-076-04 - Visual evidence:** Battery placement figures, the full initialization sequence, and priority rows 1-6 were visually checked. The guide provides no numerical stack capacity in this section.

### PDF p77 / printed p76 - Priority 7-13 and calculation range

- **2E-077-01 - Priority levels 7-13:** (7) implicit multiplication; (8) nPr, nCr, and complex polar-angle notation; (9) dot product; (10) multiplication/division; (11) addition/subtraction; (12) logical AND; (13) logical OR/XOR/XNOR.
- **2E-077-02 - Negative squaring:** Parenthesize a negative value when squaring it. The example distinguishes `(-2)^2` from `-2^2`: square has higher priority than unary minus, so the latter means `-(2^2)`.
- **2E-077-03 - General range and internal digits:** Results are zero or have magnitude from `1 x 10^-99` through `9.999999999 x 10^99`, with either sign (the manual prints this compactly as `+/-1 x 10^-99` to `+/-9.999999999 x 10^99` or 0). Internal calculation uses 15 digits.
- **2E-077-05 - Visual evidence:** Priority levels 7-13, the negative-square caution, and the general range/15-digit table were visually checked. The negative-sign key legend is not transcribed beyond the manual's parenthesized negative notation.

### PDF p78 / printed p77 - Trigonometric, hyperbolic, logarithmic, and exponential ranges

- **2E-078-00 - Precision statement:** For one calculation, the stated general precision is about +/-1 in the tenth digit; exponential display precision is +/-1 at its least significant digit. Error can accumulate across consecutive calculations.
- **2E-078-01 - sin/cos argument limits:** Deg: `0 <= |x| < 9 x 10^9`; Rad: `0 <= |x| < 157079632.7`; Gra: `0 <= |x| < 1 x 10^10`.
- **2E-078-02 - tan singularities:** Use the corresponding sin-range limit, excluding `|x| = (2n-1) x 90` in Deg, `(2n-1) x pi/2` in Rad, and `(2n-1) x 100` in Gra.
- **2E-078-03 - Inverse trig:** sin^-1 and cos^-1 require `|x| <= 1`; tan^-1 permits `|x| <= 9.999999999 x 10^99`.
- **2E-078-04 - Hyperbolic functions:** The table lists `|x| <= 230.2585092` for sinh/cosh; `|x| <= 4.999999999 x 10^99` for sinh^-1; `1 <= x <= 4.999999999 x 10^99` for cosh^-1; `|x| <= 9.999999999 x 10^99` for tanh; and `|x| <= 0.9999999999` for tanh^-1.
- **2E-078-05 - Log/exp:** log and ln require `0 < x <= 9.999999999 x 10^99`. For 10^x, the table gives `-9.999999999 x 10^99 <= x <= 99.99999999`; for e^x, `-9.999999999 x 10^99 <= x <= 230.2585092`.
- **2E-078-06 - Visual evidence:** The ranges and singular-point formulas on this table were visually checked. The guide's printed absolute-value limits are recorded as written; no alternative domain is inferred.

### PDF p79 / printed p78 - Power, combinatoric, coordinate, and sexagesimal ranges

- **2E-079-01 - Roots and simple powers:** sqrt requires `0 <= x < 10^100`; x^2 requires `|x| < 10^50`; reciprocal requires `|x| < 10^100` and x != 0; cube root requires `|x| < 10^100`.
- **2E-079-02 - Factorial/permutation/combination:** Factorial requires integer `0 <= x <= 69`. For nPr and nCr, n and r are integers with `0 <= n < 10^10` and `0 <= r <= n`. In addition, nPr requires `1 <= n!/(n-r)! < 10^100`; nCr requires at least one of `n!/r!` or `n!/(n-r)!` in `[1, 10^100)`.
- **2E-079-03 - Pol/Rec:** Pol accepts `|x|` and `|y|` up to `9.999999999 x 10^99`, with radius `sqrt(x^2+y^2)` no greater than that limit. Rec accepts radius `0 <= r <= 9.999999999 x 10^99`; theta uses the sin input limit.
- **2E-079-04 - Sexagesimal:** For `a degrees b minutes c seconds`, `|a|`, b, and c are below `10^100`, and b,c are nonnegative. Displayed seconds can err by +/-0.01 second. Decimal/sexagesimal conversion accepts `|x| < 10^100`; the shown sexagesimal magnitude range is 0 through 9,999,999 degrees 59 minutes 59 seconds.
- **2E-079-05 - General powers/roots:** For `x^y`, positive x is subject to `-10^100 < y log(x) < 100`; x=0 requires y>0; for x<0, y is an integer n or `m/(2n+1)` with integers m,n. The table also requires `-10^100 < y log(|x|) < 100`. For the xth root of y, positive y requires nonzero x and `-10^100 < (1/x) log(y) < 100`; y=0 requires x>0; for y<0, x is an odd integer `2n+1` or `(2n+1)/m`, with integers m,n and m != 0. The table also requires `-10^100 < (1/x) log(|y|) < 100`. These conditions are recorded from the visually checked table; preserve its variable roles when implementing.
- **2E-079-06 - Fraction input-range limit:** The function input-range table lists a maximum of 10 digits in total for the `a b/c` form, including integer, numerator, denominator, and separator. This row does not establish a separate result-display limit.
- **2E-079-07 - Visual evidence:** The function names and all range cells on this page were visually reviewed, including the branch formulas called out above.

### PDF p80 / printed p79 - Random integer, cumulative error, and first specifications

- **2E-080-01 - RanInt range:** `RanInt#(a,b)` requires `a < b`, `|a|` and `|b|` below `10^10`, and `b-a < 10^10`.
- **2E-080-02 - Accumulated precision:** Precision follows the general calculation table; repeated internal steps for powers, roots, factorial, nPr, and nCr can accumulate error. Error can grow near singular and inflection points.
- **2E-080-03 - Natural pi-form range:** A result may be displayed in pi form only for `|x| < 10^6`, subject to internal error. Error can prevent a result from appearing in pi form or make a result that would be decimal appear in pi form.
- **2E-080-04 - fx-570ES PLUS / fx-9910NG PLUS specifications:** One AAA-size R03 (UM-4) battery; approximate two-year life at one hour/day; 0.0002 W; operating temperature 0-40 C (32-104 F); 13.8 x 77 x 161.5 mm (1/2 x 3 x 6 3/8 in); approx. 105 g with battery.
- **2E-080-05 - fx-991ES PLUS specification begins:** Built-in solar cell plus one LR44 button battery. Remaining specs continue on printed p80.
- **2E-080-06 - Visual evidence:** RanInt limits, precision warnings, pi-form note, and model-specific table values visible on this page were checked. These physical specifications are not web-app behavior.

### PDF p81 / printed p80 - fx-991ES PLUS specifications and authenticity

- **2E-081-01 - fx-991ES PLUS specifications:** Approximate three-year battery life at one hour/day; operating temperature 0-40 C (32-104 F); 11.1 x 77 x 161.5 mm (3/8 x 3 x 6 3/8 in); approx. 95 g with battery. The listed power source is continued from printed p79: built-in solar cell and LR44 button battery.
- **2E-081-02 - Authenticity flow:** On the calculator, MODE then 0 displays a 24-character calculator ID and a QR code for Casio Worldwide Education Service (`https://wes.casio.com/calc/`). Follow the displayed/site instructions, then AC returns to the mode menu. This verifies a physical device; whether any corresponding app behavior belongs in scope is unresolved.
- **2E-081-03 - Visual evidence:** Dimensions, weight, model identity, MODE/0 keycaps, ID length, QR destination, and AC return are visually checked. No device was tested and no authenticity check was performed.

### PDF p82 / printed p81 - FAQ

- **2E-082-01 - Linear-style input:** To work like a model without Natural Textbook Format, select LineIO through Setup. The illustrated key sequence is SHIFT / MODE (SETUP) / 2 (LineIO).
- **2E-082-02 - Fraction to decimal:** The FAQ points to the calculation-result toggle procedure; it supplies no separate conversion rule.
- **2E-082-03 - Memory roles:** Ans carries one last result into the next calculation; independent memory totals results from multiple calculations; variables hold values reused in one or more calculations.
- **2E-082-04 - Return to arithmetic mode:** From STAT or TABLE, MODE / 1 selects COMP.
- **2E-082-05 - Return to defaults:** SHIFT / 9 (CLR) / 1 (Setup) / equals (Yes) restores the initial setup.
- **2E-082-06 - Parenthesis FAQ setup:** Natural Textbook Display requires a closing parenthesis after the argument of a parenthesized function; otherwise subsequent terms may become part of the argument. The example continues on printed p82.
- **2E-082-07 - Visual evidence:** FAQ key sequences, questions, and memory descriptions were visually checked. These directions are source claims; the application paths are not revalidated here.

### PDF p83 / printed p82 - FAQ example: closing parenthesis

- **2E-083-01 - Correct entry:** With Deg active, the example's parenthesized `sin(30) + 15` evaluates to 15.5 on a Natural Textbook Display model in LineIO; the older S-V.P.A.M. illustration also gives 15.5 for its corresponding key sequence.
- **2E-083-02 - Missing parenthesis:** In the Natural Textbook Display example, omitting the closing parenthesis makes the calculator evaluate sin 45 and display `0.7071067812`. This is the manual's concrete warning about different function-argument extent; do not generalize beyond the shown syntax.
- **2E-083-03 - Visual evidence:** The two entry sequences, closing-parenthesis position, and outputs 15.5 and 0.7071067812 were visually checked. The cursor state between key presses is not fully documented.

### PDF p84 / unnumbered back cover

- **2E-084-01 - Copyright:** The page contains © 2019 CASIO COMPUTER CO., LTD. Back matter only; no calculator behavior.

## Related repository evidence (not revalidated against the 84-page guide)

The following existing source/test files concern related topics. They are evidence pointers only: no test was run for this slice and their expectations have not been compared against these 84-page citations.

- **Error dispatch, evaluation, numeric bounds:** `src/calc/machine.ts`, `src/calc/evaluate.ts`, `src/calc/numeric-range.test.ts`, `src/calc/numeric.test.ts`.
- **Dimensions and mode-specific calculations:** `src/calc/matrixNumeric.test.ts`, `src/calc/vectorNumeric.test.ts`, `src/calc/eqnSolve.test.ts`, `src/calc/table-state.test.ts`.
- **FAQ-derived cases:** `src/calc/selected-manual-faq.test.ts`.

All other requirements here are **not assessed** against running code. In particular, this ledger makes no claim about hardware-only battery/self-check behavior, physical dimensions, CASIO authenticity verification, exact unseen error-screen glyphs, stack capacities, or matching runtime error timing.

## Visual review record

PyMuPDF rendered the pages under the OS temporary directory, not in the repository. Each listed full-page image was inspected with `view_image`:

| PDF page | Printed page | Visual checks made |
| ---: | ---: | --- |
| 72 | 71 | Math ERROR display; AC Cancel and arrow Goto legends; error cursor location; 14/0x2 correction path and 14/5 result. |
| 73 | 72 | Math, Stack, Syntax, Argument, and Dimension ERROR causes/actions; numeric/command/matrix/vector stack mentions. |
| 74 | 73 | Dimension continuation; SOLVE Variable/Can't Solve errors; TABLE >30 X-value Insufficient MEM; timeout cause. |
| 75 | 74 | Timeout action; troubleshooting order and ON self-check effects; Setup reset keycaps; low-battery cues and battery-removal warning. |
| 76 | 75 | Battery polarity/cover drawings; ON + SHIFT + 9 + 3 + equals initialization sequence; priority levels 1-6. |
| 77 | 76 | Priority levels 7-13; negative-square parenthesization; general range and internal-digit table. |
| 78 | 77 | Trig singularities and all trigonometric, inverse, hyperbolic, logarithm, and exponential range rows. |
| 79 | 78 | Root/power/factorial/nPr/nCr, Pol/Rec, sexagesimal and complex power/root range table formulas. |
| 80 | 79 | RanInt bounds, accumulated-precision/pi-form notes, first model-specification block. |
| 81 | 80 | fx-991ES PLUS specifications and authenticity-screen key sequence/contents. |
| 82 | 81 | FAQ text and illustrated LineIO, COMP, and Setup-reset key sequences. |
| 83 | 82 | Parenthesis example and the 15.5 versus 0.7071067812 outcomes. |

PDF p84 was text-extracted as a copyright back cover; it has no behavior or diagram to check. No calculator hardware was available or used.
