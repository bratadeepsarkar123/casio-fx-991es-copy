# Selected Manual vs. 2nd-Edition Guide

## Source identity and authority

| Source | Identity | Role here |
| --- | --- | --- |
| Owner-selected guide | 46-page `fx-570ES PLUS / fx-991ES PLUS User's Guide`; cover does not name an edition; SHA-256 `1d2cd62e3af88b404dbc5db87646016e9e4a927f7798db8c89112777168d2686`; 2011 PDF metadata. | Remains the expected-behavior authority for the app by owner decision (`OWNER-SELECTED-MANUAL`). |
| 2nd-edition guide | 84-page `fx-570ES PLUS / fx-991ES PLUS / fx-9910NG PLUS User's Guide (2nd edition / NATURAL-V.P.A.M.)`; cover says published 2/2024; SHA-256 `f6878c7c39c0ea3ab48fbe76ed1743907cf161dc84607d8062a8a504aa4421cb`. | Edition-specific comparison source. Its cover names fx-991ES PLUS and labels the guide as 2nd edition; it is a multi-model guide. |

This comparison does not replace the selected manual or promote every 2nd-edition statement into the app's behavior contract. The target chassis is an fx-991ES PLUS 2nd edition; transfer from the selected, edition-unspecified guide remains an open hardware-equivalence question.

## Method and limits

Compared the complete 46-page selected-manual text cache with text extracted from all 84 pages of the supplied 2nd-edition PDF. Checked both tables of contents and targeted the edition-sensitive constants, conversion, and end-matter sections. Visually inspected the available selected-manual renders for PDF pages 38-39 and rendered 2nd-edition pages 1-4, 43, 45, and 81. Citations below give PDF page first and the printed page where present; the 46-page guide uses `E-` labels, while the 84-page guide uses plain numbers.

Text extraction was used to find and compare passages, not to interpret keycap drawings or complex page layout. The 2nd-edition conversion tables split entries across columns in extracted text; the rendered pages were used to confirm the cited source notes and table context. No physical calculator was available, and this was not a full key-by-key or output-by-output equivalence audit.

## Confirmed documentation differences

| Topic | Selected guide | 2nd-edition guide | What is established |
| --- | --- | --- | --- |
| Built-in scientific constants | Says values use CODATA recommended values (March 2007), PDF p.38, E-37; lists `Vm` as molar volume of ideal gas on PDF p.37, E-36. | Says values use CODATA (2014); labels `Vm` with reference conditions **237.15 K** and 100 kPa (PDF p.43, printed p.42). | The documented dataset vintage and `Vm` description differ. The temperature is transcribed as printed; whether it is an error in the guide is unresolved. The cited pages do not establish which individual displayed constant values differ or by how much. |
| Metric conversion data | Attributes conversion formula data to NIST Special Publication 811 (1995) (PDF p.39, E-38). | Attributes it to NIST Special Publication 811 (2008) (PDF p.45, printed p.44). | The stated data source edition differs. Both guides specify that J↔cal conversion is for 15°C (selected PDF p.39, E-38; 2nd-edition PDF p.45, printed p.44). The source-note change alone does not prove a changed conversion result. |
| Calculator authenticity flow | The 46-page guide has no corresponding authenticity-verification section in its contents or extracted pages. | Adds “Verifying the Authenticity of Your Calculator”; describes displaying a calculator ID and QR code, then returning to the mode menu (PDF p.81, printed p.80). | This is a documented 2nd-edition operation. Its omission from the shorter guide does not prove the feature is absent on earlier hardware. |

The current [`scientificData.ts`](../src/calc/scientificData.ts) identifies its constant and conversion inputs with the older March 2007 and 1995 sources. [`scientificData.test.ts`](../src/calc/scientificData.test.ts) is related test evidence for that implementation; it is not an independent check of the 84-page guide's individual displayed outputs. The 84-page source notes do not by themselves establish a particular wrong app result.

## Scientific data comparison

The [NIST 2014 archive](https://physics.nist.gov/cuu/Constants/ArchiveASCII/allascii_2014.txt) provides a point of comparison for the values stored in the app. With the same reference conditions for molar volume, **33 of 40** input values differ from the later dataset. These are codes 01–27, 29–31, 34, 36 and 39. Codes 28, 32, 33, 35, 37 and 40 agree at the app's stored precision. Code 38 is the fixed Celsius offset of 273.15 K. These counts describe source data. For example, the two Rydberg values both round to `10973731.57` at ten significant digits.

| Code | Quantity | App baseline | CODATA 2014 |
| --- | --- | --- | --- |
| 06 | Planck constant | 6.62606896e−34 | 6.626070040e−34 |
| 16 | Rydberg constant | 10973731.568527 | 10973731.568508 |
| 26 | Ideal-gas molar volume at 273.15 K and 101.325 kPa | 22.413996e−3 | 22.413962e−3 |
| 28 | Speed of light in vacuum | 299792458 | 299792458 |
| 39 | Newtonian constant of gravitation | 6.67428e−11 | 6.67408e−11 |

For code 26 the comparison holds the app's reference conditions fixed. NIST also gives 22.710947e−3 at 273.15 K and 100 kPa. Neither row matches the printed conditions of 237.15 K and 100 kPa on second-edition PDF p43. The app retains the selected guide's dataset pending an edition decision.

The two p42 speed-of-light examples and all three p44 conversions agree with the app in [keypad tests](../src/calc/scientificData.test.ts). The [2008 edition of SP 811](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication811e2008.pdf), Appendix B.8, lists the avoirdupois ounce factor as 0.02834952 kg, consistent with the app's `100 g → 3.527396584 oz`. The three examples do not establish equivalence across all 40 conversions.

## Shared scope and unresolved equivalence

Both contents list the same eight calculation modes: COMP, CMPLX, STAT, BASE-N, EQN, MATRIX, TABLE, and VECTOR (selected PDF p.2, E-1; 2nd-edition PDF pp.2-4, printed pp.1-3). The selected guide also documents normal-distribution STAT commands, so those are not a 2nd-edition-only capability based on this comparison (selected PDF pp.26-27, E-25-E-26; 2nd-edition PDF pp.55-56, printed pp.54-55).

Matching mode lists and overlapping examples do not establish that setup defaults, input limits, editor navigation, errors, key sequences, display indicators, or edge-case results all match. In particular, this pass did not compare every operation or independently measure the updated constants and conversion outputs on an fx-991ES PLUS 2nd edition. Keep those details unresolved unless an exact cited rule or physical observation confirms them.

The 84-page guide also repeats a BASE-N ambiguity already recorded for the selected guide: its prose places the radix command after a value, but its illustrated sequence selects the radix before entering the value (PDF p.58, printed p.57; selected guide PDF p.28, E-27). The illustration was visually reviewed; no physical-device resolution is claimed. See `2E-058-03` in [the mode ledger](second-edition/03-modes.md) and `MD-009` in [the discrepancy log](MANUAL_DISCREPANCIES.md).
