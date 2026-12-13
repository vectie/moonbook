# MoonBook artifact and CLI verification

Run the native MoonBit verifier from the repository root. All checks inspect
the CLI process or its retained outputs. Use a fresh directory for each
CLI smoke run to avoid mixing evidence across runs.

```sh
moon build --target native --strip -j 2 cmd/main
BINARY="$PWD/_build/native/debug/build/vectie/moonbook/cmd/main/main.exe"
moon run cmd/verify -- compare "$BINARY" "$PWD/_build/compare-check"
moon run cmd/verify -- dossier "$BINARY" "$PWD/_build/dossier-check"
moon run cmd/verify -- bibtex "$BINARY" examples/bibtex-library/synthetic-library.bib "$PWD/_build/bibtex-check"
```

Build and retain the renderer fixtures, then check their structure.

```sh
export MOONBOOK_OUTLINE_EVIDENCE="$PWD/_build/outline-check"
export MOONBOOK_CONNECTIONS_EVIDENCE="$PWD/_build/connections-check"
export MOONBOOK_WHOLE_BOOK_EVIDENCE="$PWD/_build/whole-check"
export MOONBOOK_EPUB_EVIDENCE="$PWD/_build/epub-check"
moon test --target native --strip -j 2 chapter_outline_tests chapter_connections_tests whole_book_tests epub_export_tests
moon run cmd/verify -- outline "$MOONBOOK_OUTLINE_EVIDENCE"
moon run cmd/verify -- connections "$MOONBOOK_CONNECTIONS_EVIDENCE"
moon run cmd/verify -- whole "$MOONBOOK_WHOLE_BOOK_EVIDENCE/book/book/__moonbook/print.html"
moon run cmd/verify -- epub "$MOONBOOK_EPUB_EVIDENCE"/book/*.epub "$MOONBOOK_EPUB_EVIDENCE/book/exports/__moonbook/book.epub"
```

The HTML inspector targets MoonBook's generated fixtures and skips script
and style bodies. It does not assess the visual rendering or PDF output.
The EPUB inspector checks ZIP integrity, the OCF header, OPF metadata,
manifest and spine, XHTML identities, local resources and TOC order.
