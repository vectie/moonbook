# R794 MoonBook CSL-JSON reference import

Implemented in the separate `moonbook` work copy. Baseline sources are unchanged.

## Functional evidence

- Native check: 0 errors; existing workspace warnings remain (`check-initial.log`).
- Focused command: `moon test --target native --strip -j 2 --diagnostic-limit 4 wiki/csl_json_import_test.mbt wiki/csl_json_parse_wbtest.mbt`. Result: 3 tests passed, 0 failed (`focused-tests.log`). Coverage includes two synthetic records, string/numeric IDs, Unicode, nested author/date/custom metadata, exact BOM+CRLF raw retention, search hits, append-only reimport, and malformed later records without partial pages.
- `moon info --target native wiki` succeeded (`info.log`). `moon fmt` succeeded (`fmt.log`). The generated wiki interface is retained exactly, including current-toolchain Int-to-Int32 alias spelling. Unchanged-API package interfaces were restored from baseline to avoid unrelated generated changes.
- Actual CLI initialization, `wiki import-csl-json`, and `wiki query ... 'guided setup'` succeeded (`cli-init.log`, `cli-import.json`, `cli-query.json`). Query returns the imported Aurora citation. `cmp` confirms the imported fixture bytes match the retained export.
- Actual CLI `build` succeeded and generated both imported source HTML pages, Book search assets and the Rabbita app (`cli-build-recovered.log`). Browser interaction was not run.

## Supported dependency recovery

The initial direct CLI build lacked the Moon executable on PATH (`cli-build.log`). With the toolchain PATH it then correctly reported an absent preexisting UI dependency cache under frozen mode (`cli-build-with-toolchain.log`). Normal `moon -C ui/rabbita-book check --target js` resolved the declared official-registry `moonbit-community/rabbita@0.13.3`; it passed with 0 errors (`ui-dependencies-check.log`). The unchanged build command then passed. No dependency manifests or release gates were changed.

Testing used Moon 0.1.20261016 and moonc 0.10.16+b1a0e846e, rather than the historical toolchain pin. Native compile/test commands used the shared native-build lock and stripped bounded jobs. Sibling MoonLib and MoonLeaf sources were copied for the existing workspace configuration, without source edits. No new feature dependencies were added.

## Delivery scope

- `wiki/csl_json_import.mbt`
- `wiki/csl_json_parse.mbt`
- `wiki/csl_json_import_test.mbt`
- `wiki/csl_json_parse_wbtest.mbt`
- `wiki/pkg.generated.mbti`
- `cmd/main/cmd_wiki.mbt`
- `cmd/main/cmd_book.mbt`
- `docs/CSL_JSON_LIBRARY.md`
- `examples/csl-json-library/library.json`

Usage: initialize a Book, run `moonbook wiki import-csl-json <root> /absolute/path/library.json`, then query author/title/abstract text or open the generated Book. Root may be omitted from inside the Book. Full item JSON remains searchable inert metadata and the exact export is linked from each source page.

Limits: up to 500 references and 2 MiB; title, ID and type required. No URL/DOI fetch, CSL style execution, attachment import, deduplication or multi-file I/O transaction. Input parsing completes before pages are written. Existing import status labels do not establish factual verification or human review. Full-suite regression testing, browser interaction, independent review, MoonProj release gating, delivery and lifecycle cleanup remain parent-owned and are not claimed by this implementation evidence.
