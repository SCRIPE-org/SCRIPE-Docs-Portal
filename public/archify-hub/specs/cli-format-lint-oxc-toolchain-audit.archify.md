# Why did `scripe format`, `oxlint`, and `scripe db update` fail, and how does the quality toolchain work? {#cli-quality-audit}

`scripe format` appeared to skip formatting and hide crashes because root `pnpm-workspace.yaml` broke `oxlint` and `scripe-cli`, `formatCommand` ignored non-zero exits, and TypeScript projects run `oxlint` without `oxfmt`.

- Root `pnpm-workspace.yaml` omitted `msw` build approval and included `SCRIPE-Dev-Tools/scripe-cli`, corrupting both `oxlint` and `commander` links.
- `formatCommand` passed `failOnError` as `Boolean(opts?.check)`, returning exit code `0` even when a formatter crashed.
- TypeScript targets run `oxlint --fix` (a linter, not a whitespace formatter) because `oxfmt` (`0.81.0`) is not installed yet.
- `scripe-codegen` (`src/validate.ts`) failed to build after Dependabot bumped `zod` to `4.6.7`, blocking `setup.js` recovery.

@answer scope="SCRIPE monorepo · scripe-cli v5.1.1 · oxlint · CSharpier · Roslynator"
@meta locale=en

## How does the fixed CLI quality pipeline route each project? {#pipeline-flow}

@workflow id=quality-routing title="scripe format and scripe lint execution flow"
| role frontend | TypeScript apps |
| role backend | CLI & .NET tools |
| role security | Validation & failure gates |
| invoke | CLI invocation | frontend |
| validate | Validate target? | security |
| scope | Resolve git diff | backend |
| ts_fmt | Has oxfmt? | frontend |
| ts_lint | Run oxlint --fix | frontend |
| cs_tool | Run CSharpier / Roslynator | backend |
| fail_gate | Fail on error | security |
| invoke > validate | | |
| validate > scope | --changed | |
| validate > ts_fmt | frontend or docs | |
| scope > ts_fmt | | |
| ts_fmt > ts_lint | no | |
| ts_fmt > fail_gate | yes | emphasis |
| ts_lint > fail_gate | | |
| validate > cs_tool | backend | |
| scope > cs_tool | | |
| cs_tool > fail_gate | | emphasis |

@steps id=pipeline-steps
| step-validate | Validate target? | Accept `frontend`, `docs`, `backend`, or `all`, and reject unknown target names before running any tool. | quality-routing | validate |
| step-scope | Resolve git diff | Chunk changed paths within Windows command-line limits across `format`, `lint`, and `check`. | quality-routing | scope |
| step-ts | Has oxfmt? | Auto-detect `oxfmt` when installed; otherwise warn clearly and run `oxlint --fix`. | quality-routing | ts_fmt |
| step-fail | Fail on error | Propagate any formatter or linter crash (`failOnError=true`) so errors never masquerade as clean runs. | quality-routing | fail_gate |

## Which linter, formatter, and version does each project use? {#tool-matrix}

| Project | Formatter & Linter | Tool Status |
| --- | --- | --- |
| `SCRIPE-Frontend` | `oxlint` (`^1.95.0` → `1.96.0`), no `oxfmt` | `oxfmt` `0.81.0` available {caution:Not installed} |
| `SCRIPE-Docs-Portal` | `oxlint` (`^1.89.0` → `1.92.0`), no `oxfmt` | `public/**` now ignored {good:Clean} |
| `SCRIPE-Backend` | `csharpier` (`1.3.0`), `roslynator` (`1.0.1`) | `csharpier` `1.4.2` available {caution:Minor update} |
| `SCRIPE-Dev-Tools/scripe-cli` | `scripe-cli` `5.1.1`, `oxlint` (`^1.89.0`) | Isolated from `pnpm` workspace {good:Repaired} |
| `SCRIPE-Coach-App` | Flutter / Dart `3.13.0` (`dart format` / `analyze`) | Not wired into `scripe format` {caution:Manual} |
| `SCRIPE-Website` | `eslint` (`^9.39.5`) via `npm@11.13.0` | Standalone app, no Oxc {good:Independent} |

## What failed and what was fixed? {#root-causes}

| Issue | Root Cause | Fix Applied |
| --- | --- | --- |
| `commander` missing in `scripe` | Root `pnpm-workspace.yaml` included `scripe-cli` and overwrote `npm` links | Excluded `scripe-cli` and ran `setup.js` {good:Fixed} |
| `setup.js` `TS2554` in `validate.ts` | Zod `4.6.7` requires 2-arg `z.record(key, val)` | Updated 4 schemas + `property-parser.ts` {good:Fixed} |
| `pnpm exec oxlint` failed on `msw` | Root `pnpm-workspace.yaml` lacked `msw: true` in `allowBuilds` | Added `core-js`, `msw`, `sharp`, `unrs-resolver` {good:Fixed} |
| `scripe format` hid crashes | `code-quality.ts` passed `failOnError=Boolean(opts?.check)` | Always pass `failOnError=true` {good:Fixed} |
| `scripe format all` ran backend only | `targets()` fell into `else` for `"all"` and unknown args | Expanded `"all"` and rejected invalid targets {good:Fixed} |
| Docs Portal had 8,791 warnings | `.oxlintrc.json` scanned generated assets in `public/` | Added `public/**` to `ignorePatterns` {good:Fixed} |

## Recommended verification and optional upgrades {#next-checks}

- [x] Verify `@scripe/codegen` builds and passes all `49` Vitest tests under Zod `4.6.7`.
- [x] Verify `scripe format docs --check`, `scripe format frontend --check`, and `scripe format backend --check` pass cleanly.
- [x] Verify `scripe db update --all` synchronizes all `21` PostgreSQL domain schemas.
- [ ] Decide whether to install `oxfmt` (`0.81.0`) in `SCRIPE-Frontend` and `SCRIPE-Docs-Portal` for true whitespace formatting.
- [ ] Decide whether to update `csharpier` (`1.3.0` → `1.4.2`) in `dotnet-tools.json` and `oxlint` (`1.92.0` → `1.96.0`) in Docs and CLI.
