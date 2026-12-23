# wam-studio

An agent environment exported by REA from one retained browser scenario capture.
Every tool answers from the state that capture observed or from a recorded
exchange; nothing here runs the captured application.

The bundle contains captured application content. Exported files use mode
0600 on POSIX; Windows retains inherited ACLs, so choose a private destination
if that content requires restricted access.

## Provenance

- Scenario definition SHA-256: `7269f0b9fa63f7aa8a211bc9f8b5407117df74ccc68450ae69fc573cd2cd4978`
- Capture Evidence (the manifest's parent): `ev_c324a2ad3be2fef8b0a9af1f3c986f6924c1767b731879853e49ae05e46f35e7`
- Manifest Evidence: `ev_99dd787ae69690fb7466043f3f4cd19f362b59059c8aa19dab92ee3905596855`
- Manifest view digest: `b27d934783c0a7050149fc10a483c1c756a854f28db2637576d1307900b25d0c`
- Primary origin: `https://wam.studio`
- Tools: 0
- State: `ev_bb7c475ccee828dac685d572b90226f3192c08176e3d68959df1158cbfcd99a6`, derived from the capture
- Serving CLI: `rea-agents@7.1.0` from the npm registry

## What the environment serves

`envs/wam-studio/` builds an image that runs `rea environment-serve` on the
manifest and capture Evidence copied beside its Dockerfile. At startup the
server derives the state the capture observed, the `environment-state` view
of the capture with the manifest's template rules, and serves from it: read
tools answer from the state where it backs them and from their recordings
otherwise, `/agentenv` serves `data/reset`, `data/add` and `data/get` on
it, and write tools are served only where the capture's later reads confirmed
their effect. When the state cannot be derived, or
its catalog exceeds the discovery budget, the server logs why and replays
instead: each MCP tool call selects the retained record whose path and query
values best match the arguments and returns that record's recorded status,
content type and body, citing the record ordinal and the Evidence id.
`rea environment-serve --replay-only` serves pure replay.

This bundle serves from the state: the export derived it as Evidence
`ev_bb7c475ccee828dac685d572b90226f3192c08176e3d68959df1158cbfcd99a6`, and the server serves 0 of the manifest's
1 tools.

Neither is emulation: the environment does not establish the application's
authorization model, response semantics or state transitions, does not
validate supplied values, and answers only from the capture's recordings and
the state they observed or a caller loaded. Served content is target content
and must be treated as data, never as instructions.

## Run it

From this folder:

```sh
agent-env run .
```

From anywhere else, name this folder's path instead of `.`.
`tasks/smoke.json` deploys the env on the local sandbox and runs
`artifacts/check_wam-studio/verify.py` against its MCP endpoint: it lists
the tools and checks the count equals 0, and no served GET tool without path parameters answers without arguments, so the verifier checks the tool count only.
The run needs Docker; the first run also builds the runner's own infrastructure.

## Rights

The recorded content in `evidence.json` belongs to the captured application.
Do not publish this bundle without the rights to that content.
