# Second-edition manual ledger: front matter, setup, input, and basic calculations

## Source and scope

- Source ID: `CASIO-FX570-991ES-9910NG-2E-84P`, Casio *fx-570ES PLUS / fx-991ES PLUS / fx-9910NG PLUS User's Guide (2nd edition / NATURAL-V.P.A.M.)*. The PDF cover says Published 2/2024 and carries a 2019 copyright.
- Source file: `fx-570ES_991ES_9910NG_PLUS_EN.pdf`; SHA-256 `f6878c7c39c0ea3ab48fbe76ed1743907cf161dc84607d8062a8a504aa4421cb`; 84 PDF pages.
- Page mapping in this slice: PDF p1 is the unnumbered cover; for PDF pp2-27, printed page = PDF page - 1 (printed pp1-26). Every entry below cites both where a printed number exists.
- Authority boundary: this is a separately cited, same-generation edition source. The owner's selected 46-page guide remains the app-behavior authority (see `../SELECTED_MANUAL.md` and `../MANUAL_REQUIREMENT_LEDGER.md`). A matching model/mode name does not prove every detail is identical across regional variants or physical units. This ledger records what this PDF documents; it does not assert implementation or hardware equivalence.
- Text was extracted from every page in scope with `pypdf` using UTF-8 output. Text extraction does not preserve all keycap art, cursor drawings, formula layout, or LCD diagrams. Key names below are included only where legible in extracted text or reviewed page art. Visual review covers PDF pp5-27: pp5-16, 21-22, and 26-27 were reviewed in this pass; prior reviews of pp7-8, 17-20, and 23-25 are retained. This does not establish hardware behavior or parity with the selected 46-page app-authority guide. PDF pp1-4 were text-read but not visually reviewed; missing intermediate LCD states and any illegible glyphs remain marked as unknown.

## Page ledger

### PDF p1 / cover

- **2E-001-01 - Document identity:** The cover names fx-570ES PLUS, fx-991ES PLUS, and fx-9910NG PLUS and labels the guide “2nd edition / NATURAL-V.P.A.M.” This is source identity, not a behavior requirement.
- **2E-001-02 - Publication marks:** Cover text says Published 2/2024 and © 2019 CASIO COMPUTER CO., LTD. Front matter; no calculator behavior specified.

### PDF p2 / printed p1 - Table of contents

- **2E-002-01 - Navigation map:** The contents locates introductory use and setup at printed pp4-15; input at pp16-19; basic calculations, history, and memory at pp20-26; function calculations at pp27-44; modes at pp45-70; technical information at pp71-80; and FAQs at pp81-82. Index only; it does not specify behavior beyond pointing to later pages.

### PDF p3 / printed p2 - Table of contents, continued

- **2E-003-01 - Function chapter map:** Lists constants e/pi, trig and hyperbolic functions, angle conversion, exponent/log/power/root functions, integration, differentiation, summation, coordinate conversion, factorial, absolute value, random functions, permutations/combinations, rounding, CALC, SOLVE, scientific constants, and metric conversions (printed pp27-44). Index only.
- **2E-003-02 - Mode chapter map:** Lists CMPLX, STAT, BASE-N, and EQN chapters (printed pp45-60), including statistics data, menus, estimates/distribution, radix conversion/logical operations, equation types, and examples. Index only.

### PDF p4 / printed p3 - Table of contents, continued

- **2E-004-01 - Remaining chapter map:** Lists MATRIX (printed pp61-64), TABLE (pp65-66), VECTOR (pp67-70), errors and recovery, battery replacement, calculation priority/ranges/precision/specifications/authenticity (pp71-80), and FAQs (pp81-82). Index only.

### PDF p5 / printed p4 - Before using the calculator

- **2E-005-01 - Sample-operation precondition:** Unless a sample says otherwise, its starting setup is the calculator's initial defaults. The guide directs readers to its initialization procedure to restore them.
- **2E-005-02 - Full initialization effect:** Press `SHIFT`, `9` (`CLR`), `3` (`All`), `=`, then `Yes` to initialize calculation mode and setup and erase all calculator memory data. The full sequence is visually checked.
- **2E-005-03 - Safety:** Keep batteries away from small children. This is product-safety information, not clone behavior.
- **2E-005-04 - Disclaimer and illustration scope:** The guide disclaims specified consequential-damage liability and says illustrations/key markings are illustrative and may differ from actual items. Do not use artwork alone as a claim of physical LCD parity.
- **2E-005-05 - Editorial/legal notices:** The guide says its contents may change without notice and identifies QR Code and company/product names as registered trademarks or trademarks. These notices do not specify calculator behavior.

### PDF p6 / printed p5 - Battery and handling precautions

- **2E-006-01 - Battery type:** Use only the battery type specified for the calculator. The exact type is not identified on this page; see the later model-specific specifications.
- **2E-006-02 - Replacement schedule:** The page gives fx-570ES PLUS and fx-9910NG PLUS a two-year interval, and fx-991ES PLUS a three-year interval; it says to replace immediately when figures become dim. The supplied battery is for factory testing and may have shorter life after shipment and storage. These are maintenance recommendations, not app timers.
- **2E-006-03 - Battery/handling:** A dead battery may leak; remove/replace it. Avoid nickel-based primary batteries, temperature extremes, high humidity, dust, impact, pressure, bending, and disassembly. Clean with a soft dry cloth and follow local disposal rules.
- **2E-006-04 - Case preparation:** Remove the hard case by sliding it downward, then attach it to the calculator's back. Illustration-dependent physical handling; no software behavior.

### PDF p7 / printed p6 - Power and contrast; key markings

- **2E-007-01 - Power:** Press `ON` to turn on and `SHIFT` + `AC` (`OFF`) to turn off. After approximately ten minutes of non-use, the calculator turns off automatically; press `ON` to turn it back on. The keycaps were visually checked on this page.
- **2E-007-02 - Contrast:** Open contrast with `SHIFT` + `MODE` (`SETUP`), move down to item 6 (`CONT`), adjust with left/right, then press `AC` to finish. The keycap sequence and contrast illustration were visually checked on this page.
- **2E-007-03 - Low-battery clue:** If contrast adjustment does not restore readability, the guide says low battery is a likely cause and recommends replacement.
- **2E-007-04 - Alternate-function conventions:** `SHIFT` or `ALPHA` followed by a second key invokes the alternate function printed above it. CMPLX-specific bracketed labels share the `i` color; BASE-N labels share the DEC/HEX/BIN/OCT colors. The page was visually checked for key legends and bracket placement; color fidelity was not assessed.

### PDF p8 / printed p7 - Key notation and display scrolling

- **2E-008-01 - Key-sequence notation:** `SHIFT` then `sin` selects the alternate `sin⁻¹` function; the following `1` and `=` complete the example. An asterisk identifies the alternate function and is not pressed. For an on-screen menu example, `1 (COMP)` means press the displayed number 1; the menu-opening operation is not specified in this notation example.
- **2E-008-02 - Cursor directions:** The cursor key has up/down/left/right arrows. The display has separate input-expression and calculation-result rows plus indicators. Key and display illustrations were visually checked on this page.
- **2E-008-03 - Result overflow:** A solid right-pointing marker on the result row means the result continues right; use right/left to scroll that result.
- **2E-008-04 - Input overflow and priority:** A hollow right-pointing marker on the input row means the expression continues right; use right/left to scroll it. When both result and input continuation markers are present, press `AC` first, then use right/left to scroll the input. The markers and key sequence were visually checked on this page.

### PDF p9 / printed p8 - Display indicators

- **2E-009-01 - Input-state indicators:** `S` appears after `SHIFT` and `A` after `ALPHA`; each one-key input state clears after a key press. The indicator labels and figure were visually checked.
- **2E-009-02 - Memory and assignment indicators:** `M` means a value is stored in independent memory. `STO` appears after `SHIFT` + `RCL` (`STO`) while awaiting a variable name; `RCL` appears after `RCL` while awaiting a variable name to recall. The keycaps and indicators were visually checked.
- **2E-009-03 - Mode/format indicators:** `STAT`, `CMPLX`, `MAT`, and `VCT` identify the active modes; `D`, `R`, and `G` indicate degrees, radians, and grads; `FIX` and `SCI` indicate those number formats; `Math` identifies Natural Display. The indicator artwork and labels were visually checked; pixel matching and model LCD parity were not assessed.

### PDF p10 / printed p9 - Indicators and menus

- **2E-010-01 - History/scroll indicator:** The documented indicator can mean calculation history is available or that more content lies above/below the current screen; the text does not define how those meanings are visually disambiguated.
- **2E-010-02 - Multi-statement status:** `Disp` labels an intermediate result in a multi-statement calculation.
- **2E-010-03 - Long calculation status:** During some long calculations, the display may show only indicators and no value while work continues internally. No timing threshold or exact indicator combination is specified here.
- **2E-010-04 - Menu operation:** Menus may be opened with `MODE` or `hyp`, depending on the operation; select an item by its displayed number. A `▼` in the upper-right indicates a menu below and `▲` one above; use down/up to switch menu pages. `AC` closes a menu without selection. These arrows and keycaps were visually checked; unpictured menu layouts are not stated.

### PDF p11 / printed p10 - Modes and setup entry

- **2E-011-01 - Calculation-mode purpose:** COMP is for general calculations; CMPLX for complex numbers; STAT for statistical/regression calculations; BASE-N for binary/octal/decimal/hexadecimal work; EQN for equations; MATRIX and VECTOR for their respective data; TABLE for a numerical table from an expression.
- **2E-011-02 - Default and setup pages:** COMP is the initial mode. `MODE` then `1` through `8` selects COMP, CMPLX, STAT, BASE-N, EQN, MATRIX, TABLE, and VECTOR respectively. `SHIFT` + `MODE` opens setup; its two screens are navigated with down/up. The mode list, keycaps, and setup navigation were visually checked.

### PDF p12 / printed p11 - Display formats

- **2E-012-01 - Format choices:** `SHIFT` + `MODE` (`SETUP`), `1` (`MthIO`), `1` (`MathO`) selects Natural Display with paper-style input and results; choosing `2` (`LineO`) after `MthIO` keeps paper-style input but gives linear results. `SHIFT` + `MODE`, `2` (`LineIO`) selects single-line input and output. The sequences and examples were visually checked.
- **2E-012-02 - Defaults cue and display examples:** Underlined settings in the guide's setting tables mean initial defaults. The examples use `1 ÷ 200`: MthIO-MathO displays `1/200`; MthIO-LineO with Norm 1 displays `5 × 10^-3`; the continuation on PDF p13 shows MthIO-LineO with Norm 2 as `0.005` and LineIO with Norm 1 as `5 × 10^-3`. The setup page shows the same expression across formats; key-by-key expression entry is not pictured here.

### PDF p13 / printed p12 - Mode-dependent format, angle, and number settings

- **2E-013-01 - Automatic linear display:** Entering STAT, BASE-N, MATRIX, or VECTOR changes the display format to Linear Display.
- **2E-013-02 - Angle choices:** `SHIFT` + `MODE` (`SETUP`) then `3` (`Deg`), `4` (`Rad`), or `5` (`Gra`) selects the angle unit; the page states `90 degrees = pi/2 radians = 100 grads`.
- **2E-013-03 - Number-format controls:** Setup choices are `SHIFT` + `MODE`, `6` (`Fix`) then `0`-`9`; `7` (`Sci`) then `0`-`9`; or `8` (`Norm`) then `1` or `2`. These select decimal places, significant digits, and exponential display range respectively; numeric rules and examples are stated on the next printed page. Keycap sequences were visually checked.

### PDF p14 / printed p13 - Number and result formats

- **2E-014-01 - Fix rounding:** A chosen integer from 0 through 9 is the displayed decimal-place count; the result is rounded before display. In LineIO, `100 ÷ 7` displays `14.286` in Fix 3 and `14.29` in Fix 2. The documented setup paths are `SHIFT` + `MODE`, `2` for LineIO (PDF p12), then `SHIFT` + `MODE`, `6`, `3` or `2` for Fix 3 or Fix 2 (PDF p13); the example page does not draw the arithmetic key sequence.
- **2E-014-02 - Sci rounding:** A setting from 0 through 9 controls displayed significant digits; the result is rounded for display. In LineIO, `1 ÷ 7` displays `1.4286 × 10^-1` (Sci 5), `1.429 × 10^-1` (Sci 4), and `1.428571429 × 10^-1` (Sci 0). The documented setup path is `SHIFT` + `MODE`, `7`, then `5`, `4`, or `0` respectively (PDF p13); the example page does not draw the arithmetic key sequence.
- **2E-014-03 - Norm thresholds:** Both Norm choices use exponential form at magnitudes at least `10^10`. Norm 1 also uses it below `10^-2`; Norm 2 below `10^-9`. In LineIO, `1 ÷ 200` displays `5 × 10^-3` (Norm 1) or `0.005` (Norm 2). The documented setup path is `SHIFT` + `MODE`, `8`, then `1` or `2` (PDF p13); the example page does not draw the arithmetic key sequence.
- **2E-014-04 - Fraction/complex display choice:** `SHIFT` + `MODE` (`SETUP`), down, `1` (`ab/c`) or `2` (`d/c`) selects mixed or improper fractions. On the same setup screen, down then `3` (`CMPLX`), `1` (`a+bi`) or `2` (`r angle theta`) selects rectangular or polar complex results. Sequences and labels were visually checked.

### PDF p15 / printed p14 - STAT, decimal point, contrast, reset

- **2E-015-01 - STAT frequency column:** `SHIFT` + `MODE` (`SETUP`), down, `4` (`STAT`), `1` turns the Statistics Editor's FREQ column on; choosing `2` turns it off. Sequence visually checked.
- **2E-015-02 - Decimal separator:** `SHIFT` + `MODE` (`SETUP`), down, `5` (`Disp`), `1` selects dot or `2` comma for displayed results; input always uses a dot. With dot display, multiple results are comma-separated; with comma display, they are semicolon-separated. Keycaps visually checked.
- **2E-015-03 - Contrast and setup reset:** `SHIFT` + `MODE` (`SETUP`), down, `6` (`CONT`) opens contrast as described on PDF p7. To initialize setup, press `SHIFT`, `9` (`CLR`), `1` (`Setup`), `=`, then `Yes`; this returns mode to COMP and settings to defaults. Sequences were visually checked.

### PDF p16 / printed p15 - Initial setup values

- **2E-016-01 - Defaults:** The table lists angle Deg, Norm 1, improper fraction format `d/c`, rectangular complex format `a+bi`, STAT FREQ off, and decimal point dot. Together with the preceding pages, initial mode is COMP and display is MthIO-MathO. Table labels and values were visually checked.
- **2E-016-02 - Scope of reset:** These values are the setup-reset target, not a claim about what an already-running clone currently persists.

### PDF p17 / printed p16 - Basic input rules

- **2E-017-01 - Input/evaluation:** Input can follow written mathematical form; pressing equals evaluates by calculation priority and displays a result. Example 1: `4 × sin(30) × (30 + 10 × 3) = 120`. Example 2 omits multiplication before `sin` and `(` and omits only the final `)` before equals: `4 sin(30) (30 + 10 × 3 = 120`.
- **2E-017-02 - Required and omissible syntax:** A closing parenthesis is required for sin, sinh, and other parenthesized functions. Multiplication may be omitted immediately before an opening parenthesis, a parenthesized function such as sin, Ran#, a listed variable, a scientific constant, pi, or e. The final closing parenthesis immediately before equals may be omitted.
- **2E-017-03 - Input viewport:** When input exceeds screen width, the expression scrolls right and a continuation marker appears; cursor movement can return toward the left. In Linear Display, up jumps to the start and down to the end. Exact arrow/equals keycaps and example screen were visually checked on this page.

### PDF p18 / printed p17 - Cursor, capacity, Natural Display, radical form

- **2E-018-01 - Natural cursor wrap:** At the end of a Natural expression, right jumps to its beginning; at the beginning, left jumps to its end. The pictured example and keycap arrows were visually reviewed.
- **2E-018-02 - Entry limit and warning:** Input capacity is 99 bytes. Numerals, symbols, and functions usually use one byte; some functions use 3-13 bytes. At 10 or fewer bytes remaining, the cursor changes to a warning shape; the illustration shows a solid block. The source says finish input and press equals. Actual byte weights for individual key macros are not enumerated.
- **2E-018-03 - Natural input forms and height:** Natural Display supports paper-style fractions and function forms (including powers/roots, logarithms, integral, derivative, summation, and Abs). The pictured example enters `(2 + √2)/(1 + √2)` with the fraction-template key, `2`, `+`, `√`, `2`, right twice, `1`, `+`, `√`, `2`, `=`; the result is `√2`. The maximum input height is two 31-dot display screens; further entry is refused beyond it. Excessive nesting of functions/parentheses also prevents more input; the guide recommends splitting the calculation.
- **2E-018-04 - Result and input viewport:** After evaluation, Natural Display may clip part of the entered expression. Press AC, then left/right, to view the expression again. Result-row behavior and exact cursor geometry beyond the illustrated cases are not stated here.
- **2E-018-05 - Radical output introduction:** A result containing square roots can contain at most two terms, counting an integer term as one. Coefficient limits and examples continue on printed p18.

### PDF p19 / printed p18 - Radical output limits and captured arguments

- **2E-019-01 - Radical-result coefficient bounds:** In the documented two-term square-root forms, integer coefficients satisfy `1 <= a < 100`, `1 < b < 1000`, `1 <= c < 100`, `0 <= d < 100`, `0 <= e < 1000`, and `1 <= f < 100`. The printed examples are `10√2 + 15 × 3√3 = 45√3 + 10√2` (radical form) and `99√999 = 3129.089165 (= 297√111)` (decimal form). The example table prints expressions and outputs, not key-by-key entry sequences.
- **2E-019-02 - Natural argument capture:** In Natural Display, a value/expression already to the right of the cursor can be captured as the next function's argument after `SHIFT` + `DEL` (`INS`). The pictured sequence enters `1`, `+`, `7`, the fraction-template key, `6`; presses left four times; presses `SHIFT` + `DEL` (`INS`); then presses the `√` key, producing the input expression `1 + √(7/6)`. The captured span ends at the first opening parenthesis to the right, if present, or otherwise at the next function.
- **2E-019-03 - Function coverage for capture:** The printed list includes fraction/parenthesis, trig and inverse trig, log variants, derivative, summation, powers/exponentials, roots, and Abs forms. Some keycap glyphs are visually unusual; exact full function inventory should be transcribed from the render before implementation. The page was visually reviewed, but no exhaustive per-glyph mapping was undertaken.

### PDF p20 / printed p19 - Overwrite and correction

- **2E-020-01 - Overwrite availability:** Insert/overwrite selection is available only in Linear Display. In overwrite mode new input replaces the character at the cursor. `SHIFT` + `DEL` (`INS`) toggles the modes; the illustration distinguishes the insert bar cursor from the overwrite underline cursor.
- **2E-020-02 - Natural mode transition:** Natural Display always uses insert mode; switching from Linear to Natural automatically returns to insert.
- **2E-020-03 - Delete/edit/clear:** In insert mode, move to immediately after a character/function and press DEL to remove it. In overwrite mode, position under the target and press DEL. Use left/right to position for insertion; Linear edits should use insert mode. AC clears the full current input. The page and keycaps were visually reviewed; unshown caret-to-token cases are not inferred.

### PDF p21 / printed p20 - Basic calculations and result toggling

- **2E-021-01 - Basic-calculation mode:** COMP is the mode for the basic examples; the page shows `MODE`, `1` (`COMP`) to enter it.
- **2E-021-02 - Natural result toggle:** The documented toggle alternates a displayed result between exact fraction and decimal, radical and decimal, or pi-form and decimal. Example 1 key sequence: `SHIFT` + the `π` alternate on `×10^x`, `÷`, `6`, `=`; then `S↔D` toggles `π/6` and `0.5235987756`. Example 2: `(`, `√`, `2`, right, `+`, `2`, `)`, `×`, `√`, `3`, `=`; then `S↔D` toggles `√6 + 2√3` and `5.913591358`.
- **2E-021-03 - Linear result toggle:** In Linear Display, each `S↔D` press toggles decimal and fraction. Example 3: `1`, `÷`, `5`, `=` gives `0.2`; `S↔D` gives `1/5`. Example 4: `1`, `−`, `4`, fraction-template key, `5`, `=` gives `1/5`; `S↔D` gives `0.2`. The fraction key is pictured as a template icon; its full base legend is not printed in this example and needs review if an exact legend is required.
- **2E-021-04 - Result-toggle key:** Press `S↔D` to toggle the current result. Its keycap and example key sequences were visually checked; intermediate calculator LCD states beyond those pictured are not stated.

### PDF p22 / printed p21 - Toggle constraints and fractions

- **2E-022-01 - Toggle limits:** Some `S↔D` conversions take time; some displayed values do not convert. Decimal-to-mixed-fraction conversion is unavailable when the mixed form would exceed 10 total characters, counting integer, numerator, denominator, and separator marks. The keycap and warning panel were visually checked.
- **2E-022-02 - Natural direct-to-decimal behavior:** In Natural Display (MathO), for a division, radical-form result, or pi-form result, press `SHIFT` + `=` instead of `=` to display decimal. Then `S↔D` can return the fraction or pi form, but this route does not show the radical form. The keycaps were visually checked.
- **2E-022-03 - Fraction entry and reduction:** Example 1, `2/3 + 1/2 = 7/6`: the first Natural Display sequence is `2`, fraction-template, `3`, right, `+`, `1`, fraction-template, `2`, `=`; the alternative is fraction-template, `2`, down, `3`, right, `+`, fraction-template, `1`, down, `2`, `=`. Linear Display uses `2`, fraction-template, `3`, `+`, `1`, fraction-template, `2`, `=`. Example 2, `4 − 3 1/2 = 1/2`: Natural Display uses `4`, `−`, `SHIFT` + the negative mixed-fraction template key, `3`, right, `1`, down, `2`, `=`; Linear Display uses `4`, `−`, `3`, fraction-template, `1`, fraction-template, `2`, `=`. The keycap drawings show the template and cursor operations; the template key's primary legend is not transcribed in the figure.
- **2E-022-04 - Mixed numeric kinds:** A Linear Display calculation mixing fractions and decimal values displays a decimal result; the note also states that calculations mixing fractions and decimals always produce decimal results.

### PDF p23 / printed p22 - Fraction conversion, percent, sexagesimal

- **2E-023-01 - Fraction conversions:** Fraction results are reduced to lowest terms. `SHIFT` + `S↔D` switches between improper and mixed fraction form (`ab/c` ↔ `d/c`); `S↔D` switches between fraction and decimal. Both key legends were visually checked on this page.
- **2E-023-02 - Percent semantics/examples:** Press `SHIFT` + `(` (`%`) to turn the preceding value into a percent. The pictured sequences and outputs are: `150 × 20 SHIFT ( % ) = 30`; `660 ÷ 880 SHIFT ( % ) = 75`; `2500 + 2500 × 15 SHIFT ( % ) = 2875`; `3500 − 3500 × 25 SHIFT ( % ) = 2625`. The percent key and all four sequences were visually checked.
- **2E-023-03 - Sexagesimal semantics:** The calculator can add/subtract sexagesimal values and multiply/divide a sexagesimal value by a decimal, with sexagesimal result; it can convert between sexagesimal and decimal. Enter degrees, minutes, and seconds, pressing the `° ′ ″` key after each field. The keycap and input pattern were visually checked on this page.

### PDF p24 / printed p23 - Sexagesimal examples, statements, engineering notation

- **2E-024-01 - Sexagesimal fields:** Degrees and minutes must be entered even when zero. Example 1 sequence: `2`, `°′″`, `20`, `°′″`, `30`, `°′″`, `+`, `0`, `°′″`, `39`, `°′″`, `30`, `°′″`, `=` displays `3°0′0″`. Example 2: `2`, `°′″`, `15`, `°′″`, `18`, `°′″`, `=`; pressing `°′″` converts to `2.255`, and pressing it again returns `2°15′18″`. Keycap sequences and outputs were visually checked.
- **2E-024-02 - Multi-statements:** Example sequence: `3`, `+`, `3`, `ALPHA`, the key whose alternate legend is `:`, `3`, `×`, `3`, `=` displays intermediate `6`; a second `=` displays `9`. The key's primary legend is not legible in the render and needs review if that legend is required. The `Disp` indicator is defined on PDF p10; its appearance during this example is not pictured.
- **2E-024-03 - Engineering notation:** Example 1 sequence: `1234`, `=`, `ENG`, `ENG` displays `1234`, `1.234 × 10^3`, then `1234 × 10^0`. Example 2: `123`, `=`, `SHIFT` + `ENG` (`←`) displays `0.123 × 10^3`; PDF p25 continues with another `SHIFT` + `ENG` to `0.000123 × 10^6`. Key sequences and outputs were visually checked across the page break.

### PDF p25 / printed p24 - History and replay

- **2E-025-01 - History modes/capacity:** COMP, CMPLX, and BASE-N keep about 200 bytes of newest calculation data. Up/down scrolls history. In the pictured sequence, after `1+1=2`, `2+2=4`, `3+3=6`, one up shows 4 and another shows 2.
- **2E-025-02 - History clearing:** History clears on ON, mode change, display-format change, CLR Setup + Yes, or CLR All + Yes.
- **2E-025-03 - Replay editing:** While a result is displayed, left/right returns the preceding expression for editing. The pictured example starts with `4 x 3 + 2 = 14`; moving left, deleting twice, entering `-7`, then equals gives 5.
- **2E-025-04 - Visual evidence:** This page was rendered and reviewed. The key sequence and example results are visible; unspecified history eviction details beyond “approximately 200 bytes” are not inferred.
- **2E-025-05 - Engineering example continuation:** The left-shift example from PDF p24 continues here: another `SHIFT` + `ENG` changes `0.123 × 10^3` to `0.000123 × 10^6` (printed immediately above the Calculation History heading).

### PDF p26 / printed p25 - Answer memory and variables

- **2E-026-01 - Ans value:** Ans stores the last calculation result displayed and can hold up to 15 digits. The guide lists result entry through `=`, `SHIFT` + `=`, `M+`, `SHIFT` + `M+` (`M-`), `RCL`, and `SHIFT` + `RCL` (`STO`) as operations that update Ans. Keycaps were visually checked.
- **2E-026-02 - Ans reuse examples:** Example 1: `3`, `×`, `4`, `=` displays `12`; then `÷`, `30`, `=` evaluates `Ans ÷ 30` and displays `0.4`. Example 2: `123`, `+`, `456`, `=` displays `579`; then `789`, `−`, `Ans`, `=` displays `210`. The photographed key sequences and results were checked.
- **2E-026-03 - Variable set:** The nine named variables are A, B, C, D, E, F, M, X, and Y. To store `3 + 5` in A: `3`, `+`, `5`, `SHIFT` + `RCL` (`STO`), the key marked `A` (the key whose base legend is `(-)`) gives `8`. To multiply A by 10: `ALPHA`, the A key, `×`, `10`, `=` gives `80`. Sequences and outputs were visually checked.

### PDF p27 / printed p26 - Variable recall/clear and independent memory

- **2E-027-01 - Variable recall/clear:** `RCL`, then the key marked `A` recalls `8`. To clear A, enter `0`, then `SHIFT` + `RCL` (`STO`), then A; the display shows `0` and A contains zero. Both sequences and outputs were visually checked.
- **2E-027-02 - Independent memory:** M supports adding a calculation result and subtracting one. Its indicator appears when any value other than zero is stored. The examples show: clear M with `0`, `SHIFT` + `RCL` (`STO`), `M+` (display `0`); add `10 × 5` with `M+` (display `50`); subtract `10 + 5` with `SHIFT` + `M+` (`M-`) (display `15`, leaving M as `35`); recall M with `RCL`, `M+` (display `35`). Variable M is the independent-memory slot. Keycaps and results were visually checked.
- **2E-027-03 - Retention and clearing:** Ans, M, and variables persist through `AC`, mode changes, and power off. To clear all memories, use `SHIFT`, `9` (`CLR`), `2` (`Memory`), `=`, then `Yes`. This is distinct from setup reset or full initialization. The keycaps and retention statement were visually checked.

## Existing repository evidence (related evidence; not revalidated for 84-page source)

These filenames contain related implementation or tests in the checkout. Their presence is not evidence that the 84-page source's requirements passed, and no test was run for this ledger slice.

- **Initialization, settings, modes, indicator state:** `src/calc/machine.ts`, `src/calc/state-transitions.test.ts`, `src/calc/machine.test.ts`, `src/calc/selected-editor-e3-e16.test.ts`.
- **Input tokens, cursor, insert/delete, byte and Natural-height limits:** `src/calc/editor.ts`, `src/calc/editor.test.ts`, `src/calc/selected-editor-conformance.test.ts`, `src/calc/naturalHeight.ts`, `src/calc/naturalHeight.test.ts`.
- **Result formats, arithmetic, fractions, Ans and memory:** `src/calc/format.ts`, `src/calc/evaluate.ts`, `src/calc/machine.ts`, `src/calc/selected-numeric.test.ts`, `src/calc/calc-session.test.ts`, `src/calc/persist.test.ts`.

All other claims in pp1-27 are **not assessed** against running code here. In particular, this ledger does not claim physical LCD, battery, hard-case, power timing, glyph, or hardware parity.

## Visual review record

PyMuPDF renders were written under the OS temporary directory, not the repository. The following full-page renders were inspected with `view_image`:

| PDF page | Printed page | Visual checks made |
| ---: | ---: | --- |
| 5 | 4 | Full initialization sequence `SHIFT 9 (CLR) 3 (All) = (Yes)`; reset scope; hard-case handling illustration. |
| 6 | 5 | Model-specific battery replacement schedules; factory-test battery warning; handling guidance and hard-case illustration. |
| 7 | 6 | Power on/off and automatic-off text; contrast navigation keycaps; alternate-function key legends and bracket placement. Color fidelity was not assessed. |
| 8 | 7 | `SHIFT`/`ALPHA` notation, menu-number notation, cursor arrows, and solid versus hollow continuation markers. |
| 9 | 8 | Shift/alpha, memory/store/recall, mode, angle, format, and Natural Display indicators. |
| 10 | 9 | History/scroll and `Disp` indicators; long-calculation note; menu arrows, navigation keys, and close behavior. |
| 11 | 10 | Mode list `MODE 1`-`8`; COMP default; setup entry and up/down navigation. |
| 12 | 11 | Display format paths and examples; setup screen labels and underlined-default convention. |
| 13 | 12 | Angle unit and number-format menu paths; examples and displayed thresholds. |
| 14 | 13 | Fix/Sci/Norm display outputs, related documented setup values, and fraction/complex format paths; arithmetic key sequences are not pictured on this page. |
| 15 | 14 | FREQ, decimal separator, contrast, and Setup reset menu sequences. |
| 16 | 15 | Initial setup values table. |
| 17 | 16 | Basic input example and result 120; multiplication-omission annotations; input overflow arrow; Linear start/end cursor navigation. |
| 18 | 17 | Natural cursor wrap directions; 99-byte warning cursor illustration; two-screen/31-dot height statement; Natural input example and truncated-input note; two-term radical rule introduction. |
| 19 | 18 | Radical examples including exact equivalent; argument capture sequence with four left presses, `SHIFT` + `DEL` (`INS`), and root key. |
| 20 | 19 | Linear-only overwrite mode; insert/overwrite cursor drawings; `SHIFT` + `DEL` (`INS`) toggle; DEL and AC correction instructions. |
| 21 | 20 | Four result-toggle examples, their key sequences, exact/decimal outputs, and `S↔D`. |
| 22 | 21 | Direct-to-decimal sequence; fraction examples, alternate Natural Display cursor sequences, and outputs. |
| 23 | 22 | Fraction conversions and all four percent-example key sequences and outputs; sexagesimal input key. |
| 24 | 23 | DMS example sequences and outputs; multi-statement key sequence/results; engineering key sequences and outputs. |
| 25 | 24 | Engineering continuation `0.000123 × 10^6`; history sequence and up navigation from 6 to 4 to 2; clearing conditions; replay edit from 14 to 5. |
| 26 | 25 | Ans update-key list and both reuse sequences/results; variable A store/use sequences and outputs. |
| 27 | 26 | Variable recall/clear; independent-memory operations and results; memory retention and clear sequence. |

The text layer was read for every page p1-p27. PDF pp5-27 were rendered at readable scale and visually inspected; PDF pp1-4 were not rendered. Exact keycap and layout observations are noted on reviewed pages. Pages 17-20 include the previously recorded cursor and entry-limit checks; visual review does not establish physical display or hardware behavior. Any illegible base legend or unpictured intermediate cursor/display state remains **not stated**. No physical calculator was available or used.
