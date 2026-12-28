# Casio 84-page second-edition manual corpus

This namespace indexes the separate Casio **User's Guide (2nd edition / NATURAL-V.P.A.M.)** whose cover names the fx-570ES PLUS, fx-991ES PLUS, and fx-9910NG PLUS. The source PDF remains outside the repository. It is distinct from both the owner's selected 46-page guide and the older 105-page fx-115ES PLUS / fx-991ES PLUS C combined manual. This corpus does not change the owner's decision about which source governs app behavior.

The supplied PDF has 84 pages and SHA-256 `f6878c7c39c0ea3ab48fbe76ed1743907cf161dc84607d8062a8a504aa4421cb`. Its cover says `Published: 2/2024`; PDF metadata says creation in July 2019 and modification in February 2024. See [manifest.json](manifest.json) for the complete source identity, page-label mapping, and metadata.

## Local page text

After regeneration, `pages/pdf-001.md` through `pages/pdf-084.md` contain one PDF page each. The Markdown header gives the PDF page and printed page when present. PDF page 1 is the cover, PDF pages 2–83 carry printed pages 1–82, and PDF page 84 is unnumbered copyright back matter. These per-page extracts are ignored by Git and live outside Vite's `public/` publishing directory. Do not commit or publish the source PDF or extracted page text.

The extraction uses the PDF text layer through the repository's existing `pypdf` dependency/tooling; it does not run OCR. Text is kept in extraction order inside a fenced block to retain line breaks and make the cache searchable. Text extraction cannot preserve page geometry, typography, diagrams, keycap shapes, or the visual relationships among equations and screen illustrations. Pypdf may reorder multi-column or positioned content. Consult the original PDF for layout-sensitive instructions, cautions, symbols, and examples; the text cache is an index, not a visual substitute or independent validation of meaning.

## Search

Use ripgrep against the ignored local cache (`-uuu` includes ignored files):

```powershell
rg -n -uuu -i "Math ERROR|Safety Precautions|Calculation Range" sources/second-edition-manual/pages
rg -n -uuu -i "printed page: 42" sources/second-edition-manual/pages
```

Each hit names a PDF-page file; its header supplies the printed-page citation where the PDF has one.

## Regenerate

Use the unchanged owner-supplied source PDF at any local path. The script verifies the expected SHA-256 and 84-page count before writing or replacing page files. It never copies the PDF:

```powershell
python sources/second-edition-manual/extract_pages.py "C:\path\to\fx-570ES_991ES_9910NG_PLUS_EN.pdf"
```

The only runtime dependency is `pypdf`, already used by `sources/selected-manual/extract_pages.py`; install it with `python -m pip install pypdf` if it is missing. Search-before-building check: public results included [ali5ter/publication-library](https://github.com/ali5ter/publication-library), which converts library PDFs into searchable Markdown, [renvk/pdf-search-mcp](https://github.com/renvk/pdf-search-mcp), and [mshea/pdf_search](https://github.com/mshea/pdf_search); [A-Mardi/local-document-search](https://github.com/A-Mardi/local-document-search) is a broader multi-format local search application. These are useful alternatives for a searchable library or service. This task needs only a page-addressable local text cache, and the repository already has a checksum-guarded pypdf extractor plus ripgrep, so the implementation reuses those existing tools without adding another search application. The neighboring selected-manual guide also records prior comparison of `IgorOffline/ripgrep-all` and `M-Agoumi/pdf-searcher`.

After regeneration, verify that 84 `pdf-NNN.md` files exist and that each starts with the corresponding PDF-page header. Search examples in the text and use the cited PDF page to inspect the original layout whenever symbols, warnings, or spatial arrangement matter.
