#!/usr/bin/env python3
"""Regenerate the ignored local text cache from the unchanged Casio PDF."""

import argparse
import hashlib
import re
from pathlib import Path

from pypdf import PdfReader


EXPECTED_SHA256 = "f6878c7c39c0ea3ab48fbe76ed1743907cf161dc84607d8062a8a504aa4421cb"
EXPECTED_PAGES = 84
SOURCE_ID = "CASIO-FX570-991ES-9910NG-2E-84P"
GENERATED_PAGE_NAME = re.compile(r"pdf-\d{3}\.md\Z")


def printed_page_label(pdf_page: int) -> str:
    if pdf_page == 1 or pdf_page == EXPECTED_PAGES:
        return "unpaginated"
    return str(pdf_page - 1)


def markdown_for_page(pdf_page: int, text: str) -> str:
    label = printed_page_label(pdf_page)
    body = text.rstrip()
    # Four backticks keep an accidental triple-backtick sequence in source text
    # from prematurely ending the block.
    return (
        f"# PDF page {pdf_page:03d} | Printed page: {label}\n\n"
        f"Source: {SOURCE_ID}; SHA-256 {EXPECTED_SHA256}.\n\n"
        f"````text\n{body}\n````\n"
    )


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path, help="path to the unchanged source PDF")
    args = parser.parse_args()

    pdf = args.pdf.expanduser().resolve()
    if not pdf.is_file():
        raise SystemExit(f"PDF not found: {pdf}")

    actual_sha256 = hashlib.sha256(pdf.read_bytes()).hexdigest()
    if actual_sha256 != EXPECTED_SHA256:
        raise SystemExit(f"SHA-256 mismatch: expected {EXPECTED_SHA256}, found {actual_sha256}")

    reader = PdfReader(str(pdf))
    if len(reader.pages) != EXPECTED_PAGES:
        raise SystemExit(f"Expected {EXPECTED_PAGES} pages, found {len(reader.pages)}")

    # Validate the complete extraction before changing the local cache.
    page_texts = [page.extract_text() or "" for page in reader.pages]
    empty_pages = [number for number, text in enumerate(page_texts, 1) if not text.strip()]
    if empty_pages:
        joined = ", ".join(map(str, empty_pages))
        raise SystemExit(f"No extractable text on PDF page(s): {joined}")

    output_dir = Path(__file__).resolve().parent / "pages"
    output_dir.mkdir(parents=True, exist_ok=True)

    # This directory is the generated cache; remove only this script's own
    # numbered page files so stale pages cannot appear in searches.
    for existing in output_dir.iterdir():
        if existing.is_file() and GENERATED_PAGE_NAME.fullmatch(existing.name):
            existing.unlink()

    for number, text in enumerate(page_texts, 1):
        destination = output_dir / f"pdf-{number:03d}.md"
        destination.write_text(markdown_for_page(number, text), encoding="utf-8")

    print(f"Wrote {len(page_texts)} page files under {output_dir}")


if __name__ == "__main__":
    main()
