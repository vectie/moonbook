# Import a CSL-JSON reference library

Export selected references as CSL JSON from a reference manager, then import
the saved local JSON file directly. Each item becomes a searchable Book source
page; authors, abstracts, DOI/URL, structured dates and unfamiliar metadata stay
available for inspection alongside the exact original export.

A two-reference synthetic example is provided in
`examples/csl-json-library/library.json`.

```sh
moonbook wiki init /tmp/research-book
moonbook wiki import-csl-json /tmp/research-book /absolute/path/library.json
moonbook wiki query /tmp/research-book "guided setup"
moonbook build /tmp/research-book
moonbook serve /tmp/research-book -n 127.0.0.1 -p 3456
```

Inside the initialized Book, omit the root or use `.`. Relative input paths are
resolved inside that Book. The returned JSON lists each supplied reference ID,
title, ordinal, Book citation, page path and the retained export path. In the
existing Book Search app, search an author, title or abstract, choose **Inspect
maintained page**, then **Read retained source**. These ordinary source pages
also work in [research collections](RESEARCH_COLLECTION.md).

The format is a UTF-8 JSON array (optional BOM), containing 1–500 objects with
a nonblank string title (at most 400 code units), a string or numeric `id`, and
a nonblank string `type`. Other fields are retained intact as JSON data;
structured author names and date-parts are not flattened or discarded.
This import does not apply a CSL style, interpret embedded HTML, fetch URLs,
resolve DOIs or open attachments. JSON numeric spelling and whitespace in a
page's pretty-printed metadata may differ; the retained raw file is byte-exact.

Files up to 2 MiB are supported (read before the size check). Oversized input is
rejected before retention. The raw export is retained under a unique
`raw/imported/references.csl.json` name before decoding and parsing. Malformed
JSON or a malformed later reference leaves raw input available but creates no
reference pages. Reimport creates new pages and a new raw snapshot, without
merging, deduplicating or overwriting earlier entries. Duplicate IDs remain
distinct records identified by ordinal. Run imports one at a time; an I/O
failure after parsing can leave some pages and is not a multi-file transaction.

Every source page shows complete item JSON in inert fenced text, and links to
the full retained library, which may contain other references. Supplied
metadata and the legacy `accepted`/`verified` import labels do not constitute
factual verification, human review or an accepted reusable lesson. Authored
requirements and release gates are unchanged.

Focused coverage: `wiki/csl_json_import_test.mbt` exercises the public API,
two synthetic references, Unicode/nested metadata, search, exact retained
bytes, repeat import and malformed-later-item behavior;
`wiki/csl_json_parse_wbtest.mbt` covers the input shape. No external reference
provider is contacted by these tests.
