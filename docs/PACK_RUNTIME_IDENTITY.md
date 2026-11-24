# Optional pack app runtime identity

MoonBook installs packs through the shared `vectie/moonlib/pack` manifest
contract. An app pack may declare:

```json
"app_runtime_identity": {
  "contract": "example.runtime-identity.v1",
  "path": "/apps/example/api/v1/runtime-identity"
}
```

The field is optional for older packs. The path must be a safe absolute app
route beneath a declared `app_entrypoints[].path`. MoonLib preserves this
declaration in the installed `pack.json` and MoonBook's activation projection.
The app owns the response body; MoonBook does not invent or attest it.

This checkout's `moon.work` selects the sibling `../moonlib` source module so
local MoonBook builds use the updated pack contract. Build from this checkout
with `moon build cmd/main --target native --release --strip -j 2`; the workspace
binary is under `_build/native/release/build/vectie/moonbook/cmd/main/main.exe`.
Standalone builds require a published MoonLib version containing this contract
and a matching update to MoonBook's `moon.mod` dependency.
