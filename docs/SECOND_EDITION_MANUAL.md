# Second-edition manual reference

This reference concerns Casio's **84-page fx-570ES PLUS / fx-991ES PLUS / fx-9910NG PLUS User's Guide (2nd edition / NATURAL-V.P.A.M.)**, published 2/2024. Its SHA-256 is `f6878c7c39c0ea3ab48fbe76ed1743907cf161dc84607d8062a8a504aa4421cb`. PDF pages 2–83 carry printed page numbers 1–82; the cover and back page are unnumbered.

The project currently uses the owner's separate 46-page guide as its expected-behavior baseline. This guide is an edition-specific comparison source; its use here does not silently replace that decision. See the [source comparison](SECOND_EDITION_COMPARISON.md).

## Find a page

- [Source identity, local text extracts, regeneration, and search](../sources/second-edition-manual/README.md). The 84 page extracts are local and Git-ignored; they are a text-layer index, not faithful reproductions of graphics, keycaps, or screen layouts.
- [Input, setup, and basic calculations — PDF pages 1–27](second-edition/01-input-and-basics.md).
- [Functions, scientific data, CALC, SOLVE, and complex numbers — PDF pages 28–47](second-edition/02-functions.md).
- [STAT, BASE-N, EQN, MATRIX, TABLE, and VECTOR — PDF pages 48–71](second-edition/03-modes.md).
- [Errors, ranges, specifications, and FAQs — PDF pages 72–84](second-edition/04-errors-and-reference.md).

Search the local page text with `rg -n -uuu -i "phrase" sources/second-edition-manual/pages`. Every hit identifies the PDF page; read the original PDF when symbols, illustrations, or layout affect the interpretation.

## Reading the records

Each page section describes source statements separately from any associated code or test. A related code or test path is a **lead**, not proof that the exact 84-page example was run. The records mark unchecked details and distinguish omitted or visually ambiguous keys from confirmed physical-key sequences. Intermediate cursor or screen states not shown by the guide are not invented. Refer to the existing [46-page evidence ledger](MANUAL_REQUIREMENT_LEDGER.md) and [discrepancy log](MANUAL_DISCREPANCIES.md) for the earlier source's test evidence and outstanding issues.

This index and the accompanying page records are a research and traceability system, not proof of exhaustive manual-to-code coverage or physical-device equivalence. Exact display glyphs, cursor positions, hardware timing, and undocumented behavior require additional evidence.

## Verified key sequences

These checks use the existing 84-page ledger alongside the 46-page guide. The [discrepancy log](MANUAL_DISCREPANCIES.md#keypad-and-lcd-follow-up-against-both-guides) records the selector, cursor and display fixes. The browser captures show the app running in desktop Chromium. Pixel 7 and iPad Mini profiles use Chromium emulation.

| Second-edition PDF | Observed in the local app | Reproducible evidence |
| --- | --- | --- |
| 17–20, 72 | Natural cursor wrap, Linear start/end and overwrite, error navigation and AC cancellation. Correcting `14÷0×2` gives `14/5`. | [Original editor tests](../src/calc/selected-editor-conformance.test.ts) and [additional traces](../src/calc/secondEditionEditing.test.ts) |
| 42, 44 | Direct and derived light speed both show 299792458. The three conversions show 1.968503937, 3.527396584 and −23.8. | [Scientific keypad tests](../src/calc/scientificData.test.ts) and [dataset comparison](SECOND_EDITION_COMPARISON.md#scientific-data-comparison) |
| 54, 57, 62, 67, 74 | The frequency example gives 3 and 1.154700538. Additional boundary tests check binary truncation, a 3×3 determinant, exactly 30 TABLE rows and the 31-row error. | [Mode tests](../src/calc/secondEditionModes.test.ts). The boundary inputs exercise printed rules and are not all printed examples. |
| 64–65, 69–71 | MatC transpose, VctC magnitude and both Fix 3 angle screens. | [Mode and grid browser tests](../e2e/grid.spec.ts) and [reducer tests](../src/calc/selected-e26-e35-audit.test.ts) |

The original PDFs were unavailable at their earlier paths during this follow-up. Retained page text, earlier visual review records and the selected guide's saved E-34 and E-35 page images supplied the evidence. No exact Stack ERROR threshold or hardware verification follows from these tests.
