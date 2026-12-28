# Second-edition manual ledger: STAT, BASE-N, EQN, MATRIX, TABLE, VECTOR

## Source and scope

- Source ID: `CASIO-FX570-991ES-9910NG-2E-84P`, Casio *fx-570ES PLUS / fx-991ES PLUS / fx-9910NG PLUS User's Guide (2nd edition / NATURAL-V.P.A.M.)*. SHA-256: `f6878c7c39c0ea3ab48fbe76ed1743907cf161dc84607d8062a8a504aa4421cb`; 84 PDF pages. Cover publication label: 2/2024; copyright 2019.
- This ledger covers PDF pp48-71, printed pp47-70 (printed page = PDF page - 1). Page references below cite both numbers.
- Authority boundary: the owner's selected 46-page guide remains the app-behavior authority. This separate 84-page guide records source-specific behavior only; matching mode names do not prove app or regional-hardware equivalence. No physical calculator verification is claimed.
- Each rule and example below is stated by this 84-page source. Code references are topic matches only and are marked `related; 84p source not separately verified`; they do not mean the cited tests were run or derived from this edition. Unchecked behavior is marked `not assessed`.
- The full local text-layer extracts were read for every page in scope. The initial visual review covered PDF pp48, 55, 57, 61, 63, 66, and 68; PDF pp58 and 71 were subsequently checked during integration. These page-level checks do not establish implementation or hardware equivalence. Text extraction does not retain all symbols, physical keycaps, diagrams, matrix/vector arrays, LCD values, or intermediate cursor/display states. Where these are absent from the extract and were not visible on a reviewed page, they are marked `visual check needed` or `not stated` rather than inferred.

## Page ledger

### STAT mode — PDF pp48-56 / printed pp47-55

Related files: `src/calc/stat.ts`, `src/calc/statNumeric.ts`, `src/calc/stat-state.test.ts`, `src/calc/statNumeric.test.ts` — **related; 84p source not separately verified**.

#### PDF p48 / printed p47 — Calculation types and editor entry

- **2E-048-01 — Available calculations:** STAT offers `1-VAR` for X-only data and seven paired-variable regressions: linear `y = A + Bx`, quadratic `y = A + Bx + Cx²`, logarithmic `y = A + B ln x`, e exponential `y = A e^(Bx)`, ab exponential `y = A B^x`, power `y = A x^B`, and inverse `y = A + B/x`.
- **2E-048-02 — Selecting a type:** Select a numbered type 1–8; this opens the Statistics Editor. The page's type table, formulas, numbered selections, and in-mode path `STAT → Type` were visually checked. Cursor state inside the newly opened editor is **not stated**.
- **2E-048-03 — Opening the editor:** From the Statistics Menu, choose `2 (Data)` to open the Statistics Editor; PDF p50 shows the full path `SHIFT`, `1 (STAT)`, `2 (Data)`.

#### PDF p49 / printed p48 — Data capacity, frequency, and editing

- **2E-049-01 — Editor capacity:** The editor allows 80 rows with X only, 40 rows with X and FREQ or X and Y, and 26 rows with X, Y, and FREQ.
- **2E-049-02 — Frequency values:** FREQ stores the count of identical data items. Its column can be shown or hidden with the setup menu's Stat Format setting.
- **2E-049-03 — Paired-data entry example:** Select linear regression with `MODE`, `3 (STAT)`, `2 (A+BX)`. Enter X values `170`, `173`, `179` with `=` between entries, move down to Y, then enter `66`, `68`, `75`. The guide gives no regression result on this page.
- **2E-049-04 — Data loss:** All Statistics Editor data is erased when leaving STAT, changing between single-variable and paired-variable calculation types, or changing Stat Format.
- **2E-049-05 — Editing rows:** To replace a cell value, move to it, enter the replacement, and press `=`. To delete a row, move to it and press `DEL`. To insert a row at the cursor, use `SHIFT`, `1 (STAT)`, `3 (Edit)`, `1 (Ins)`.
- **2E-049-06 — Clear and unsupported editor input:** `M+`, `M-`, `STO`, `Pol`, `Rec`, and multi-statements are unsupported in the editor. Delete all editor data with `SHIFT`, `1 (STAT)`, `3 (Edit)`, `2 (Del-A)`.

#### PDF p50 / printed p49 — Statistics calculation screen and common menu items

- **2E-050-01 — Switching screens:** The Statistics Calculation Screen calculates from editor data. Press `AC` while the Statistics Editor is displayed to switch to the Statistics Calculation Screen. Related clone evidence (source/test inspected; not run in this audit): `src/calc/stat.ts:307-319` changes the editor phase to `calc` on AC, and `src/calc/stat-state.test.ts:55-62` checks the transition and retained data. This evidence comes from the selected-manual app path; it does not independently verify the 84-page source.
- **2E-050-02 — Statistics Menu:** On the calculation screen, press `SHIFT`, `1 (STAT)` to open the Statistics Menu. Its contents depend on whether the selected calculation uses one variable or paired variables.
- **2E-050-03 — Statistics Menu selectors:** `1 (Type)` opens the type selector, `2 (Data)` the editor, `3 (Sum)` the sum commands, and `4 (Var)` the mean/standard-deviation commands. In single-variable STAT, `5 (Distr)` opens distribution commands; in paired-variable STAT, `5 (Reg)` opens regression commands. `6 (MinMax)` is available for both.

#### PDF p51 / printed p50 — Single-variable commands

- **2E-051-01 — Sum:** In 1-VAR, `SHIFT`, `1 (STAT)`, `3 (Sum)`, then `1 (Σx^2)` returns the sum of squares and `2 (Σx)` returns the sum of sample data.
- **2E-051-02 — Variable statistics:** In 1-VAR, `SHIFT`, `1 (STAT)`, `4 (Var)`, then `1 (n)`, `2 (xbar)`, `3 (sigma x)`, or `4 (s x)` returns sample count, mean, population SD, or sample SD.
- **2E-051-03 — Normal-distribution menu:** In 1-VAR, `SHIFT`, `1 (STAT)`, `5 (Distr)` offers `1 (P)`, `2 (Q)`, `3 (R)`, and `4 (t)`; the normal-distribution page explains these commands.
- **2E-051-04 — Min/max:** In 1-VAR, `SHIFT`, `1 (STAT)`, `6 (MinMax)`, then `1 (minX)` or `2 (maxX)` returns the minimum or maximum.
- **2E-051-05 — Paired-linear sums begin:** The linear-regression Sum submenu is opened with `SHIFT`, `1 (STAT)`, `3 (Sum)`; its numbered sum commands continue on PDF p52. The menu heading and selector keycaps were visually reviewed.

#### PDF p52 / printed p51 — Linear-regression sum commands

- **2E-052-01 — Linear-regression sums:** In the Linear Regression Sum submenu (`SHIFT`, `1 (STAT)`, `3 (Sum)`), selectors `1`-`8` return, respectively, `sum(x^2)`, `sum(x)`, `sum(y^2)`, `sum(y)`, `sum(xy)`, `sum(x^3)`, `sum(x^2*y)`, and `sum(x^4)`.
- **2E-052-02 — Selector presentation:** The page displays the Linear Regression Sum submenu path `SHIFT`, `1 (STAT)`, `3 (Sum)` and selectors `1`-`8` for the listed X/Y sums and higher powers. The table has no intermediate LCD or cursor state.

#### PDF p53 / printed p52 — Paired-variable result commands

- **2E-053-01 — Paired-variable statistics:** In `SHIFT`, `1 (STAT)`, `4 (Var)`, selectors `1`-`7` return `n`, X mean, X population SD, X sample SD, Y mean, Y population SD, and Y sample SD.
- **2E-053-02 — Regression outputs:** In `SHIFT`, `1 (STAT)`, `5 (Reg)`, selectors `1`-`5` return coefficient `A`, coefficient `B`, correlation `r`, estimated `xhat`, and estimated `yhat`.
- **2E-053-03 — Estimated-value commands:** In paired-variable STAT, `SHIFT`, `1 (STAT)`, `6 (MinMax)`, selectors `1`-`4` return `minX`, `maxX`, `minY`, and `maxY`. `xhat`, `xhat1`, `xhat2`, and `yhat` are commands that take an argument immediately before them, not variables; quadratic-regression X estimates are `xhat1` and `xhat2`.
- **2E-053-04 — Menu selectors:** The page shows `SHIFT`, `1 (STAT)`, `4 (Var)`, `5 (Reg)`, and `6 (MinMax)` as submenu paths, with numbered selectors for each command. The tables do not specify intermediate LCD or cursor states.

#### PDF p54 / printed p53 — Quadratic-regression commands and frequency example

- **2E-054-01 — Quadratic regression outputs:** The Reg menu returns coefficients `A`, `B`, `C`, estimates `x̂1`, `x̂2`, and estimate `ŷ`.
- **2E-054-02 — Frequency example setup and outcome:** Turn on FREQ with `SHIFT, MODE (SETUP), Down, 4 (STAT), 1 (ON)`, then select `MODE, 3 (STAT), 1 (1-VAR)`. The pictured editor entry is `1=2=3=4=5=`, `Down, Right` to FREQ, then `1=2=3=2=1=`. The mean query is `AC, SHIFT, 1 (STAT), 4 (Var), 2 (x̄), =` -> `3`; population SD is `AC, SHIFT, 1 (STAT), 4 (Var), 3 (σx), =` -> `1.154700538`.
- **2E-054-03 — Following example:** The page starts the paired-data linear/logarithmic regression comparison with `(20,3150)`; the remaining data, numbered commands, and reported results continue on PDF p55 / printed p54.

#### PDF p55 / printed p54 — Regression comparison, estimate, and compute-time note

- **2E-055-01 — Regression comparison:** For `(20,3150)`, `(110,7310)`, `(200,8800)`, `(290,9310)`, set FREQ off with `SHIFT, MODE (SETUP), Down, 4 (STAT), 2 (OFF)` and Fix 3 with `SHIFT, MODE (SETUP), 6 (Fix), 3`; choose `MODE, 3 (STAT), 2 (A+BX)`. Enter X as `20=110=200=290=`, `Down, Right`, then Y as `3150=7310=8800=9310=`. Linear `r` is queried with `AC, SHIFT, 1 (STAT), 5 (Reg), 3 (r), =` -> `0.923`. Change the type to logarithmic using `AC, SHIFT, 1 (STAT), 1 (Type), 4 (ln X)`; the same `r` query gives `0.998`, and Reg selectors `1 (A)` and `2 (B)` return `-3857.984` and `2357.532`, respectively. The printed formula is `y = -3857.984 + 2357.532 ln x`.
- **2E-055-02 — Estimated X:** Using the logarithmic regression above, the guide estimates `x` for `y=-130` as `4.861` with Fix 3. The pictured sequence is `AC, (−), 130, SHIFT, 1 (STAT), 5 (Reg), 4 (x̂), =`. This relies on the preceding regression setup.
- **2E-055-03 — Performance:** Regression coefficient, correlation coefficient, and estimate calculations can take considerable time for a large number of data items. The manual gives no numerical threshold.
- **2E-055-04 — Distribution precondition:** Normal-distribution calculations are available while single-variable STAT is selected. The functions and definitions continue on PDF p56.

#### PDF p56 / printed p55 — Normal distribution and BASE-N transition

- **2E-056-01 — Standard normal probabilities:** `P(t)`, `Q(t)`, and `R(t)` take a standard-normal variate `t` and return the probability regions pictured on the page: P shades left of t, Q shades between 0 and t, and R shades right of t (the diagrams show positive t).
- **2E-056-02 — Normalized variate:** The `t` command is preceded by X and computes `(X − x̄)/σx`.
- **2E-056-03 — Worked result:** The pictured setup turns on FREQ with `SHIFT, MODE (SETUP), Down, 4 (STAT), 1 (ON)`, selects Fix 3 with `SHIFT, MODE (SETUP), 6 (Fix), 3`, and enters STAT via `MODE, 3 (STAT), 1 (1-VAR)`. The editor sequence is `0=1=2=3=4=5=6=7=9=10=`, `Down, Right`, then `1=2=1=2=2=2=3=4=2=1=` for FREQ. For `x=3`, `AC, 3, SHIFT, 1 (STAT), 5 (Distr), 4 (►t), =` displays `-0.762`; `SHIFT, 1 (STAT), 5 (Distr), 1 (P), Ans, ), =` displays `0.223` under Fix 3.
- **2E-056-04 — Next mode:** The page introduces BASE-N as calculations on decimal, hexadecimal, binary, and/or octal values.

### BASE-N mode — PDF pp57-60 / printed pp56-59

Related files: `src/calc/baseN.ts`, `src/calc/baseNNumeric.ts`, `src/calc/baseN-state.test.ts`, `src/calc/baseNNumeric.test.ts` — **related; 84p source not separately verified**.

#### PDF p57 / printed p56 — Radix selection and word widths

- **2E-057-01 — Default and radix selection:** BASE-N opens in decimal; the displayed radix controls input and result format. The mode keys select DEC, HEX, BIN, or OCT. The examples and their printed keycaps/results were visually checked.
- **2E-057-02 — Arithmetic examples:** Example 1 enters BASE-N with `MODE, 4 (BASE-N)`, selects binary with `log (BIN)`, then `11, +, 1, =` -> `0000000000000100`. Example 2 begins from there: `AC, x^□ (HEX), 1, tan (F), +, 1, =` -> `00000020`. Example 3 is `AC, ln (OCT), 7, +, 1, =` -> `00000000010`.
- **2E-057-03 — Hexadecimal letters:** A–F are entered with their shown alternate-function keys; exact key legends were visually checked on this page.
- **2E-057-04 — Input and result limits:** Fractional input and exponents are unsupported. A result's fractional part is cut off. Binary input/output is 16 bits; all other bases are 32 bits. The binary and octal ranges are printed here, with decimal and hexadecimal ranges continuing on PDF p58.

#### PDF p58 / printed p57 — Ranges, per-literal bases, and conversions

- **2E-058-01 — Decimal range:** `−2147483648 ≤ x ≤ 2147483647`.
- **2E-058-02 — Hexadecimal ranges:** Positive `00000000 ≤ x ≤ 7FFFFFFF`; negative `80000000 ≤ x ≤ FFFFFFFF`.
- **2E-058-03 — Per-literal base:** The prose says a radix command follows its value: `d` decimal, `h` hexadecimal, `b` binary, `o` octal. The pictured sequence instead selects before each literal: `AC, x² (DEC), SHIFT, 3 (BASE), Down, 1 (d), 10, +`; then `SHIFT, 3 (BASE), Down, 2 (h), 10, +`; the `3 (b)` and `4 (o)` selectors each precede `10, +` as well. The diagram displays decimal result `36` but shows no final `=` key, so its final confirmation sequence is unresolved. This remains a source prose/illustration conflict, not verified hardware behavior.
- **2E-058-04 — Result conversion:** The pictured decimal calculation is `AC, x² (DEC), 15, ×, 37, =` -> `555`. Then `x^□ (HEX)` displays `0000022B`, `log (BIN)` displays `0000001000101011`, and `ln (OCT)` displays `00000001053`, with fixed-width zero padding.
- **2E-058-05 — Logical operations:** The BASE menu supplies the logical and negation commands described on PDF pp59-60. The visually checked page shows the menu accessed by `SHIFT` then `3` (`BASE`).

#### PDF p59 / printed p58 — Bitwise operator meanings and examples

- **2E-059-01 — Operator definitions:** `and`, `or`, `xor`, and `xnor` return bitwise AND, OR, XOR, and XNOR. `Not(` returns a bitwise complement; `Neg(` returns a two's complement.
- **2E-059-02 — Required calculation radix:** The manual performs all examples in binary mode.
- **2E-059-03 — AND, OR, XOR:** In binary mode the pictured sequences are Example 1 `AC, 1010, SHIFT, 3 (BASE), 1 (and), 1100, =` -> `0000000000001000`; Example 2 `AC, 1011, SHIFT, 3 (BASE), 2 (or), 11010, =` -> `0000000000011011`; and Example 3 `AC, 1010, SHIFT, 3 (BASE), 3 (xor), 1100, =` -> `0000000000000110`.
- **2E-059-04 — XNOR:** In binary mode, the pictured `AC`, `1111`, `SHIFT`, `3 (BASE)`, `4 (xnor)`, `101`, `=` sequence gives `1111 xnor 101 = 1111111111110101`.
- **2E-059-05 — Complement example:** In binary mode, the guide begins `Not(1010)` here; its result and key sequence continue on PDF p60. The BASE menu uses `SHIFT`, `3 (BASE)`; the operation selector and example keycaps were visually reviewed.

#### PDF p60 / printed p59 — Negation and EQN type menu

- **2E-060-01 — Binary complement examples:** In binary, `AC`, `SHIFT`, `3 (BASE)`, `5 (Not)`, `1010`, `)`, `=` displays `1111111111110101`; the second example starts with `AC`, then `SHIFT`, `3 (BASE)`, `6 (Neg)`, `101101`, `)`, `=`, displaying `1111111111010011`.
- **2E-060-02 — Negative values:** For a negative binary, octal, or hexadecimal value, the calculator converts to binary, takes the two's complement, and converts back to the original base. For decimal it adds a minus sign.
- **2E-060-03 — EQN equation families:** EQN solves simultaneous linear equations with two or three unknowns, quadratic equations `aX² + bX + c = 0`, and cubic equations `aX³ + bX² + cX + d = 0`. After choosing the type, the Coefficient Editor appears.
- **2E-060-04 — EQN entry and type selectors:** The page shows `MODE`, `5 (EQN)` to open the type menu. Select `1` for two unknowns, `2` for three unknowns, `3` for quadratic, or `4` for cubic equations; the Coefficient Editor then opens. Its initial cursor state is not stated.

### EQN mode — PDF pp60-62 / printed pp59-61

Related files: `src/calc/eqn.ts`, `src/calc/eqnSolve.ts`, `src/calc/eqn-state.test.ts`, `src/calc/eqnSolve.test.ts` — **related; 84p source not separately verified**.

#### PDF p61 / printed p60 — Coefficient editor and solution navigation

- **2E-061-01 — Coefficient editing:** For `2x² + x − 3 = 0`, enter coefficients `a=2`, `b=1`, `c=−3`. To change one, move to its cell, enter a replacement, and confirm. The page's displayed keycaps and solution navigation were visually checked.
- **2E-061-02 — Clear and unsupported operations:** AC zeros all coefficient values. The Coefficient Editor does not support `M+`, `M−`, `STO`, `Pol`, `Rec`, or multi-statements.
- **2E-061-03 — Show and navigate solutions:** Confirm after coefficient entry to display a solution; each further confirm shows another solution. At the final solution confirm returns to the Coefficient Editor. Up/down moves among solutions; AC returns to the editor from any solution. No intermediate cursor shape is specified.
- **2E-061-04 — Solution display constraints:** Simultaneous linear-equation solutions do not use radical form even when Natural Display is selected. Engineering notation cannot be selected on the solution screen.
- **2E-061-05 — Changing equation family:** Choosing a new EQN type zeros all Coefficient Editor values.
- **2E-061-06 — 2×2 example:** The pictured sequence is `MODE, 5 (EQN), 1 (anX + bnY = cn)`, then coefficients `1=2=3=2=3=4=`, followed by `=` for `X=−1` and `Down` for `Y=2` in `x+2y=3`, `2x+3y=4`. The three-unknown example begins here; its result is on PDF p62.

#### PDF p62 / printed p61 — Equation examples and MATRIX introduction

- **2E-062-01 — 3x3 example:** The pictured sequence is `MODE, 5 (EQN), 2`; enter coefficient rows `1=(−)1=1=2=`, `1=1=(−)1=0=`, `(−)1=1=1=4=`, then `=`. For `x−y+z=2`, `x+y−z=0`, `−x+y+z=4`, the displayed solutions are `X=1`, `Down` -> `Y=2`, `Down` -> `Z=3`.
- **2E-062-02 — Quadratic examples:** For Example 3, `MODE, 5 (EQN), 3`; enter `1=1=3, fraction-template, 4=, =` for `x²+x+3/4=0`. The source's fraction-template key legend is visually unclear in this render; only the key position and numerator/denominator entry are apparent. The pictured solutions are `−1/2+(sqrt(2)/2)i` and, after `Down`, `−1/2−(sqrt(2)/2)i` in MthIO-MathO. Example 4 uses `MODE, 5 (EQN), 3`, then `1=(−),2,√,2,),=,2=,=` for `x²−2sqrt(2)x+2=0`; the repeated root is `sqrt(2)`.
- **2E-062-03 — Cubic example:** The pictured sequence is `MODE, 5 (EQN), 4`; enter `1=(−)2=(−)1=2=`, then `=` for `x³−2x²−x+2=0`. The displayed roots are `X1=−1`, `Down` -> `X2=2`, `Down` -> `X3=1`.
- **2E-062-04 — MATRIX introduction:** MATRIX handles matrices up to 3 rows by 3 columns. Assign data first to `MatA`, `MatB`, or `MatC`, then use those variables in calculations.
- **2E-062-05 — Matrix illustrations:** This page pictures `MatA=[[2,1],[1,1]]`, `MatB=[[2,-1],[-1,2]]`, and the example expressions `MatA×MatB` and `MatA+MatB`. PDF p63 / printed p62 gives the assignment and calculation key sequences and result screens.

### MATRIX mode — PDF pp62-66 / printed pp61-65

Related files: `src/calc/matrix.ts`, `src/calc/matrixNumeric.ts`, `src/calc/matrix-state.test.ts`, `src/calc/matrixNumeric.test.ts` — **related; 84p source not separately verified**.

#### PDF p63 / printed p62 — Matrix assignment and products

- **2E-063-01 — Assign dimensions/data:** The pictured assignment sequence is `MODE, 6 (MATRIX), 1 (MatA), 5 (2×2)`, then `2=1=1=1=`. For MatB use `SHIFT, 4 (MATRIX), 2 (Data), 2 (MatB), 5 (2×2)`, then `2=(−)1=(−)1=2=`. The page's steps and editor screens were visually checked.
- **2E-063-02 — Product:** From the calculation screen, the pictured sequence `AC, SHIFT, 4 (MATRIX), 3 (MatA), ×, SHIFT, 4 (MATRIX), 4 (MatB), =` displays MatAns `[[3,0],[1,1]]`.
- **2E-063-03 — Sum:** The pictured next calculation is `AC, SHIFT, 4 (MATRIX), 3 (MatA), +, SHIFT, 4 (MATRIX), 4 (MatB), =`; MatAns displays `[[4,0],[0,3]]`.
- **2E-063-04 — Answer name:** In the pictured result display, `Ans` means `MatAns` (Matrix Answer Memory). The page introduces its reuse; details continue on PDF p64.

#### PDF p64 / printed p63 — MatAns, assignment/editing, and copy setup

- **2E-064-01 — MatAns persistence:** Whenever a MATRIX calculation returns a matrix, its result appears on the MatAns screen and is assigned to variable `MatAns`.
- **2E-064-02 — Reuse and continuation:** Insert MatAns with `SHIFT`, `4 (MATRIX)`, `6 (MatAns)`. From the MatAns screen, `+`, `-`, `×`, `÷`, `x^□`, `x^2`, or `SHIFT`+`x^2` (x^3) returns to calculation entry with MatAns followed by that operation; the illustrated cursor state is not described.
- **2E-064-03 — Matrix-editor restrictions:** The Matrix Editor does not support `M+`, `M−`, `STO`, `Pol`, `Rec`, or multi-statements.
- **2E-064-04 — New assignment:** Use `SHIFT`, `4 (MATRIX)`, `1 (Dim)`, select MatA/B/C, then select dimension `m x n` and enter elements. The pictured MatC sequence selects `3 (MatC)`, `4 (2x3)` and enters `1=0=-1=0=-1=1=`, assigning `[[1,0,-1],[0,-1,1]]`. The earlier selected-manual fixture used key 6 for the same grid. The corrected [key trace](../../src/calc/selected-e26-e35-audit.test.ts) and [browser test](../../e2e/grid.spec.ts) use key 4 as printed in both guides.
- **2E-064-05 — Edit existing data:** Use `SHIFT`, `4 (MATRIX)`, `2 (Data)`, choose a variable, move to a cell, enter a replacement, and press `=`. The guide does not specify cursor shape or movement between cells.
- **2E-064-06 — Copy workflow begins:** The page says to show the source matrix in the Matrix Editor before copying; PDF p65 gives the source selection, MatAns display, and destination key sequences.

#### PDF p65 / printed p64 — Copy destinations and matrix operations

- **2E-065-01 — Copy destination:** To copy MatA, show it with `SHIFT`, `4 (MATRIX)`, `2 (Data)`, `1 (MatA)`. To copy MatAns, display it with `AC`, `SHIFT`, `4 (MATRIX)`, `6 (MatAns)`, `=`. Then press `SHIFT`, `RCL (STO)` and choose destination `(-)` (MatA), `DMS` (MatB), or `hyp` (MatC); the destination Matrix Editor opens with the copied values.
- **2E-065-02 — Scalar multiplication:** With `MatA=[[2,1],[1,1]]`, the pictured entry `AC`, `3`, `×`, `SHIFT`, `4 (MATRIX)`, `3 (MatA)`, `=` gives `[[6,3],[3,3]]` on MatAns.
- **2E-065-03 — Determinant and transpose:** The pictured `AC`, `SHIFT`, `4 (MATRIX)`, `7 (det)`, `SHIFT`, `4 (MATRIX)`, `3 (MatA)`, `)`, `=` sequence returns `1`. For MatC from PDF p64, `AC`, `SHIFT`, `4 (MATRIX)`, `8 (Trn)`, `SHIFT`, `4 (MATRIX)`, `5 (MatC)`, `)`, `=` displays `[[1,0],[0,-1],[-1,1]]`.
- **2E-065-04 — Inverse:** For `MatA=[[2,1],[1,1]]`, the pictured `AC`, `SHIFT`, `4 (MATRIX)`, `3 (MatA)`, `x^-1`, `=` sequence returns `[[1,-1],[-1,2]]`. The guide says to use the dedicated `x^-1` key, not the generic power key.
- **2E-065-05 — Elementwise absolute value:** With `MatB=[[2,-1],[-1,2]]`, the pictured `AC`, `SHIFT`, `hyp (Abs)`, `SHIFT`, `4 (MATRIX)`, `4 (MatB)`, `)`, `=` sequence returns `[[2,1],[1,2]]`.
- **2E-065-06 — Powers:** The guide specifies `x^2` for `MatA^2` and `SHIFT`+`x^2` for `MatA^3`, rather than the generic power key. The page does not picture result displays for these two powers.

### TABLE mode — PDF pp66-68 / printed pp65-67

Related files: `src/calc/table.ts`, `src/calc/table.test.ts`, `src/calc/table-state.test.ts` — **related; 84p source not separately verified**.

#### PDF p66 / printed p65 — Function and bounds

- **2E-066-01 — Table purpose:** TABLE generates a numerical table containing X and `f(X)` values from an entered function.
- **2E-066-02 — Function input:** Enter `f(x)` in TABLE mode and explicitly insert X. Any variable besides X is treated as a constant. `Pol`, `Rec`, `∫`, `d/dx`, and `Σ` cannot be used in the function.
- **2E-066-03 — Start/End prompts:** Start sets the lower bound and defaults to 1. End sets the upper bound and defaults to 5; End must be greater than Start. The prompt table and exact mode entry/function cautions were visually checked.
- **2E-066-04 — Example boundary:** A worked `x^2 + 1/2` table over `-1 <= x <= 1` with step `0.5` continues on PDF p67, which pictures the input sequence and generated table.

#### PDF p67 / printed p66 — Step, generated rows, and limit

- **2E-067-01 — Step prompt:** Step is the increment, defaults to 1, and is added repeatedly from Start until End is reached. For Start=1 and Step=1 the documented X sequence is 1,2,3,4,… up to End.
- **2E-067-02 — Generate/view:** Press `=` after entering Step to generate the table. Press `AC` on the table screen to return to the function-input screen. The numerical table is view-only and cannot be edited. Related clone evidence (source/test inspected; not run in this audit): `src/calc/table.ts:394-399` routes AC from table view to the function editor, `src/calc/table.ts:242-249` restores the function input, and `src/calc/table-state.test.ts:70-80` checks the return and preserved expression. This evidence comes from the selected-manual app path; it does not independently verify the 84-page source.
- **2E-067-03 — X side effect:** Generating the table changes variable X. The manual gives no preservation/restoration behavior for the previous X value.
- **2E-067-04 — Row cap:** Start, End, and Step must yield at most 30 X values. A combination producing more than 30 causes an error; this page does not name the error message.
- **2E-067-05 — Worked table output:** The pictured entry starts `MODE, 7 (TABLE)`; function keys are `ALPHA, ) (X), x², +, 1, fraction-template, 2`. The fraction-template key legend is unclear in the image and is identified by its visible template position, not guessed. At the prompts enter `=, (−)1, =, 1, =, 0, decimal, 5, =` for Start −1, End 1, Step 0.5. The table visibly shows `X=−1,−0.5,0` with `f(X)=1.5,0.75,0.5`; the illustration highlights an X cell and does not show later rows or specify cursor behavior.

#### PDF p68 / printed p67 — Setup interaction and VECTOR introduction

- **2E-068-01 — TABLE function clearing:** The entered function is deleted when, from TABLE mode, the setup menu is displayed and Natural/Linear Display is switched. The warning and following VECTOR page were visually checked; exact intermediate screen/cursor state is not stated.
- **2E-068-02 — Vector scope:** VECTOR performs 2D and 3D vector calculations using `VctA`, `VctB`, and `VctC`; assign vector data before using the variables.
- **2E-068-03 — Addition example:** The pictured assignment sequence is `MODE, 8 (VECTOR), 1 (VctA), 2 (dimension), 1=2=`; for VctB use `SHIFT, 5 (VECTOR), 2 (Data), 2 (VctB), 2 (dimension), 3=4=`. Then `AC, SHIFT, 5 (VECTOR), 3 (VctA), +, SHIFT, 5 (VECTOR), 4 (VctB), =` displays VctAns `(4,6)`.

### VECTOR mode — PDF pp68-71 / printed pp67-70

Related files: `src/calc/vector.ts`, `src/calc/vectorEval.ts`, `src/calc/vectorNumeric.ts`, `src/calc/vector-state.test.ts`, `src/calc/vectorNumeric.test.ts` — **related; 84p source not separately verified**.

#### PDF p69 / printed p68 — VctAns and vector data

- **2E-069-01 — Vector answer memory:** Whenever VECTOR calculation returns a vector, it appears on VctAns and is assigned to variable `VctAns`.
- **2E-069-02 — Reuse/continuation:** Insert VctAns with `SHIFT`, `5 (VECTOR)`, `6 (VctAns)`. From the VctAns screen, `+`, `-`, `*`, or `/` switches to calculation entry with VctAns followed by that operator.
- **2E-069-03 — Editor restrictions:** `M+`, `M−`, `STO`, `Pol`, `Rec`, and multi-statements are unsupported in the Vector Editor.
- **2E-069-04 — Assignment and edit:** Assign with `SHIFT`, `5 (VECTOR)`, `1 (Dim)`, choose VctA/B/C and dimension 2 or 3, then enter components. The pictured VctC sequence selects `3 (VctC)`, `1 (3)`, then enters `2=(-)1=2=`, assigning `(2,-1,2)`. Edit with `SHIFT`, `5 (VECTOR)`, `2 (Data)`, then choose a vector and replace the selected cell value. The image highlights the current input cell; later cursor movement is not stated.
- **2E-069-05 — Copy begins:** Show the source vector in the Vector Editor; PDF p70 specifies the `SHIFT`, `5 (VECTOR)`, `2 (Data)` source path and destination keys.

#### PDF p70 / printed p69 — Copying and vector-operation examples

- **2E-070-01 — Copy:** To show VctA, use `SHIFT`, `5 (VECTOR)`, `2 (Data)`, `1 (VctA)`; for VctAns, use `AC`, `SHIFT`, `5 (VECTOR)`, `6 (VctAns)`, `=`. Then press `SHIFT`, `RCL (STO)` and choose `(-)` (VctA), `DMS` (VctB), or `hyp` (VctC); the destination Vector Editor opens with the copied contents.
- **2E-070-02 — Scalar and compound example:** With `VctA=(1,2)` and `VctB=(3,4)`, the pictured `AC`, `3`, `×`, `SHIFT`, `5 (VECTOR)`, `3 (VctA)`, `=` sequence displays `(3,6)` on VctAns. Press `-`, then `SHIFT`, `5 (VECTOR)`, `4 (VctB)`, `=` to get `3×VctA-VctB=(0,2)`.
- **2E-070-03 — Dot and cross products:** For `VctA=(1,2)` and `VctB=(3,4)`, the pictured dot sequence `AC, SHIFT, 5 (VECTOR), 3 (VctA), SHIFT, 5 (VECTOR), 7 (Dot), SHIFT, 5 (VECTOR), 4 (VctB), =` gives `VctA·VctB=11`. The cross-product sequence is `AC, SHIFT, 5 (VECTOR), 3 (VctA), ×, SHIFT, 5 (VECTOR), 4 (VctB), =`; its screen shows `(0,0,−2)`.
- **2E-070-04 — Magnitude:** For `VctC=(2,-1,2)`, the pictured `AC`, `SHIFT`, `hyp (Abs)`, `SHIFT`, `5 (VECTOR)`, `5 (VctC)`, `)`, `=` sequence returns `3`.

#### PDF p71 / printed p70 — Angle between vectors

- **2E-071-01 — Angle formula and setup:** With VctA and VctB, the guide calculates `θ = cos⁻¹((A·B)/(|A||B|))` in Deg. The pictured setup sequence is `SHIFT, MODE (SETUP), 6 (Fix), 3`; the Deg condition is stated, but its selection sequence is not pictured.
- **2E-071-02 — Example result and cursor path:** The pictured ratio-entry sequence is `AC, (, SHIFT, 5 (VECTOR), 3 (VctA), SHIFT, 5 (VECTOR), 7 (Dot), SHIFT, 5 (VECTOR), 4 (VctB), ), ÷, (, SHIFT, hyp (Abs), SHIFT, 5 (VECTOR), 3 (VctA), ), SHIFT, hyp (Abs), SHIFT, 5 (VECTOR), 4 (VctB), ), ), =` -> `0.984` under Fix 3. Then `SHIFT, cos (cos⁻¹), Ans, ), =` displays `10.305`. The source pictures the cursor/action order; no unpictured cursor transition is inferred.

## Visual review record and remaining gaps

- **Reviewed:** PDF pp48-71 (printed pp47-70), every page in this slice. Earlier renders reviewed pp48, 55, 57, 58, 61, 63, 66, 68, and 71. In this pass, PyMuPDF rendered at 2x and `view_image` inspected pp49-54, 56, 59-60, 62, 64-65, 67, and 69-70. Checks included STAT editor and menus/examples; normal-distribution diagrams; BASE-N operators and complements; EQN examples; matrix assignment/copy/operation displays; TABLE setup and sample rows; and VECTOR answer memory, editing, copying, and operation results. These are page-level visual checks, not runtime or hardware verification.
- **Visual scope:** The reviewed renders cover contiguous PDF pp48-71; printed-page citations remain PDF page minus one. The radix prose/illustration conflict on p58 remains recorded as a source conflict. No source claim was changed based only on visual inference.
- **Visual-review gaps:** No whole pages remain unreviewed in PDF pp48-71. Specific key/layout details that were not shown remain marked **visual check needed**; unpictured cursor transitions remain **not stated**.
- The [follow-up verification](../SECOND_EDITION_MANUAL.md#verified-key-sequences) covers individual examples. Remaining rules still need independent tests. No physical hardware verification was performed.
- **Source authority remains unchanged:** Use the owner's selected 46-page manual for expected app behavior. This second-edition ledger records another source's wording/examples and must not silently override that decision.
