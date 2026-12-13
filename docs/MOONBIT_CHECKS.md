# MoonBook source and checks

## Native workspace

Check out the three sibling dependencies at the revisions in
[CI](../.github/workflows/ci.yml). The [workspace setup](DOCX_SOURCES.md)
describes MoonLeaf's patched PDF dependency. Build the CLI and run the tests
from the MoonBook root.

```sh
moon build --target native --strip -j 2 cmd/main
moon test --target native --strip -j 2
```

The native evidence checks live in [scripts/checks](../scripts/checks).
Use the path printed by `moon build` as `BINARY`. Set `OUT` to a fresh
absolute directory. The first three checks exercise the built CLI on local
synthetic input. The others inspect output from the corresponding native
test packages.

```sh
moon run cmd/verify -- compare "$BINARY" "$OUT/compare"
moon run cmd/verify -- dossier "$BINARY" "$OUT/dossier"
moon run cmd/verify -- bibtex "$BINARY" examples/bibtex-library/synthetic-library.bib "$OUT/bibtex"
moon run cmd/verify -- outline "$MOONBOOK_OUTLINE_EVIDENCE"
moon run cmd/verify -- connections "$MOONBOOK_CONNECTIONS_EVIDENCE"
moon run cmd/verify -- whole "$MOONBOOK_WHOLE_BOOK_EVIDENCE/book/book/__moonbook/print.html"
moon run cmd/verify -- epub "$MOONBOOK_EPUB_EVIDENCE/book/before.epub" "$MOONBOOK_EPUB_EVIDENCE/book/after-edit.epub"
```

## Browser code

Edit [browser](../ui/rabbita-book/browser) for the reader, seed server,
browser adapters, fixtures and Node tests. MoonBit produces the standalone
scripts, embedded HTML scripts and the checked-in MoonTown example assets.
The native renderer uses those checked-in bundles directly. Regenerate
them after editing the source. The byte comparison uses the same compiler
as generation. The current snapshot uses `moon 0.1.20261126` and
`moonc v1.0.0-rc1+3c0520448`.

```sh
cd ui/rabbita-book
moon run build-browser.mbtx
moon run build-browser.mbtx -- --check
```

## Offline browser checks

Use Node.js 24 and the locked jsdom development dependency from
`ui/rabbita-book/package-lock.json`. Install it with `npm ci` in that
directory if needed. The main UI tests include a native collection
round trip. Set `MOONBOOK_ARCHIVE_EVIDENCE` and `MOONBOOK_COLLECTION_WIRE`
before running the native suite. To test the exact reader HTML, also set
the notebook and search directories. Run the following in the repository
root, using a fresh absolute `OUT` directory.

```sh
export MOONBOOK_ARCHIVE_EVIDENCE="$OUT/archive"
export MOONBOOK_COLLECTION_WIRE="$MOONBOOK_ARCHIVE_EVIDENCE/collection.json"
export MOONBOOK_NOTEBOOK_EVIDENCE="$OUT/notebook"
export MOONBOOK_STATIC_SEARCH_EVIDENCE="$OUT/search"
export MOONBOOK_WHOLE_BOOK_EVIDENCE="$OUT/whole"
export MOONBOOK_OUTLINE_EVIDENCE="$OUT/outline"
export MOONBOOK_CONNECTIONS_EVIDENCE="$OUT/connections"
export MOONBOOK_EPUB_EVIDENCE="$OUT/epub"
mkdir -p "$MOONBOOK_ARCHIVE_EVIDENCE"
moon test --target native --strip -j 2
(cd ui/rabbita-book && moon test --target js main)
node --test scripts/lesson-*.test.mjs scripts/practice-response-csv.test.mjs scripts/claw-book-correction-loop.test.mjs
BOOK_BUNDLE="$PWD/ui/rabbita-book/_build/js/debug/test/main/main.whitebox_test.js" node --test scripts/lesson-revision-rehearsal-callbacks.test.cjs
node scripts/browser-inline.test.mjs
node scripts/reader-notebook.test.mjs --source
node scripts/reader-notebook.test.mjs "$OUT/notebook/book/book/__moonbook/notebook.html"
node scripts/static-search.test.mjs "$OUT/search/book/book/__moonbook/search.html"
node scripts/whole-book.test.mjs "$OUT/whole/book/book/__moonbook/print.html"
(cd seed/wiki/skills/wiki-course/assets/coursebook-site && node --test server.test.mjs)
```

The reducer tests import production MoonBit packages. The callback tests
use the compiled UI test bundle. The inline tests run the generated scripts
in isolated browser fixtures, including a local skill service substitute.
The coursebook server tests use loopback HTTP.
