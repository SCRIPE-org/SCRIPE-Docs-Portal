# How do SCRIPE-842 and SCRIPE-786 modernize CLI governance, .NET 10 security, and Next.js 16 resilience? {#platform-modernization-root}

SCRIPE modernizes cross-repo static governance, `.NET 10` auth caching, and `Next.js 16` cache isolation across four repositories without breaking Legacy Nexus. Existing `SCRIPE-Coach-App` mobile refresh flows and the opt-in `V04 S02` shell boundary remain protected by default rollback switches.[](source:scr_root)

- **Super Full-Stack (`fullstack`)**: Hardens `93+` static architecture rules and `108` CLI namespaces, while wiring `meta-ci` doc-parity checks across `58` Sprint 187 issues.[](source:scr_cli)
- **Backend (`backend`)**: Enforces `0/21` `Application` infra leaks, `REC-011` `0ms` zero-grace rotation, NAT-safe rate limits, and per-node security policy caching.[](source:scr_be)
- **Frontend (`frontend`)**: Delivers `UX-DEC-02` 10-state queries and 5-plane epoch-fenced cache keys, evaluates `SCR-2` Candidate A skeletons (pending approval), and specifies `SCRIPE-822`.[](source:scr_fe)

@answer scope="SCRIPE-842/786 · .NET 10 · Next.js 16 · CLI"
@meta locale=en style=editorial quality_profile=showcase
@source scr_root title="SCRIPE Root Rule & Meta-CI Governance (PR #72 @ 7d8a89f)" url=https://github.com/SCRIPE-org/SCRIPE/tree/7d8a89fa2/.agents/rules
@source scr_cli title="SCRIPE CLI Arch-Check & Manifest (Dev-Tools PR #59 @ f49464c)" url=https://github.com/SCRIPE-org/SCRIPE-Dev-Tools/tree/f49464c42/scripe-cli/src
@source scr_be title="SCRIPE-Backend .NET 10 AstraFlow 2.4.7 (PR #221 @ d61670e)" url=https://github.com/SCRIPE-org/SCRIPE-Backend/tree/d61670ea9/src
@source scr_fe title="SCRIPE-Frontend Next.js 16 React 19 (PR #212 @ 2d767dc)" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/tree/2d767dc28/src
@source scr_docs title="SCRIPE-Docs-Portal Archify SSOT Catalog (Docs #24 @ 584aa9f)" url=https://github.com/SCRIPE-org/SCRIPE-Docs-Portal/blob/584aa9f0d/src/data/archify-catalog.ts

## How do cross-repo PR waves align governance, backend, and frontend? {#fullstack-governance-wave}

SCRIPE ships five isolated PR tracks targeting `development` across `SCRIPE`, `SCRIPE-Dev-Tools`, `SCRIPE-Backend`, `SCRIPE-Frontend`, and `SCRIPE-Docs-Portal`. Each track isolates rules, migrations, or UI contracts to avoid merge overlap.[](source:scr_cli)

Because GitHub Actions hits an organization billing cap and Vercel blocks Hobby builds, engineers run full CI-equivalent gates locally before opening review.[](source:scr_root)

@architecture id=mod-wave-topology title="Super Full-Stack Modernization PR Wave Topology"
| arch_cli | SCRIPE CLI Gates | security | source:scr_cli |
| arch_root | Root Meta-CI Rules | cloud | source:scr_root |
| arch_docs | Docs Portal SSOT | frontend | source:scr_docs |
| arch_be_core | BE Purity and Nav | backend | source:scr_be |
| arch_be_auth | BE Auth and Node Cache | security | source:scr_be |
| arch_be_perf | BE Batching Lane | backend | source:scr_be |
| arch_fe_base | FE Motion and Locks | frontend | source:scr_fe |
| arch_fe_cache | FE Five-Plane Cache | messagebus | source:scr_fe |
| arch_fe_shell | FE Shell Switch Host | frontend | source:scr_fe |
| arch_cli > arch_root | Checks always_on size | dashed |
| arch_cli > arch_be_core | Enforces BE-051 purity | security |
| arch_cli > arch_fe_base | Enforces FE-035..047 | security |
| arch_be_auth > arch_fe_base | 0ms REC-011 and 409 | emphasis |
| arch_be_auth > arch_fe_cache | Node scope and RoleGraph | |
| arch_fe_shell > arch_docs | Registers V04 S02 SSOT | dashed |
| arch_be_perf > arch_be_core | Zero-overlap read path | |

@steps id=mod-wave-steps
| fs_st_cli | SCRIPE CLI Gates | `SCRIPE-Dev-Tools #59` hardens `FE-035`, `FE-040`, `FE-041`, and `BE-051`, adds `FE-042..047` plus `--changed --base`, and hits `overallScore: 86` (`67/67` Vitest). | mod-wave-topology | arch_cli |
| fs_st_root | Root Meta-CI Rules | `SCRIPE #72` runs `meta-ci-governance.test.mjs` (`8/8` passing) and fixes `D-1..D-5` doc drifts within a `45,581 B` `always_on` budget under `48 KB`. | mod-wave-topology | arch_root |
| fs_st_be_auth | BE Auth and Node Cache | `BE #219..#221` isolate branding preview, tenant hierarchy cache, `REC-011` zero-grace rotation, NAT rate limits, and node security caching. | mod-wave-topology | arch_be_auth |
| fs_st_fe_cache | FE Five-Plane Cache | `FE #212` builds 5-plane scope keys, `"__unresolved__"` gates, and monotonic epoch fences, while closing findings `#270`, `#272`, and `#278`. | mod-wave-topology | arch_fe_cache |
| fs_st_fe_shell | FE Shell Switch Host | `FE #197` evaluates `SCR-2` skeletons (pending signoff), while `SCRIPE-822` specifies the `18`-file `<ShellSwitchHost>` seam defaulting to `html[data-shell="legacy-nexus"]`. | mod-wave-topology | arch_fe_shell |

| Repository & PR | Head / Files | Key Verification Result |
| --- | --- | --- |
| `SCRIPE-Dev-Tools #59` (`feat/SCRIPE-842-*`) | `f49464c42`, `7` files (`+2,173/-170`) | `108` namespaces, `202` commands, `67/67` Vitest {good:Passing} |
| `SCRIPE #72` (`feat/SCRIPE-842-*`) | `7d8a89fa2`, `9` files (`+53/-18`) | `meta-ci-governance` `8/8` passing {good:Passing} |
| `SCRIPE-Backend #216..#221` | `6` PRs + `SCRIPE-811` lane | `#216` merged; `#217..#221` open {good:Quad-verified #221} |
| `SCRIPE-Frontend #195..#212` | `#195..#201` + `#212` + `SCRIPE-822` | `#212` remediation active {caution:In Remediation} |

## How do REC-011 zero-grace rotation and node security caching protect .NET 10 auth? {#backend-auth-caching}

`BE #221` pairs strict `0ms` zero-grace refresh token rotation in `RefreshTokenCommandHandler` with dual-mode throttling and parent-child policy caching. Dual cookie-plus-body token smuggling returns `400 VALIDATION_FAILED`, while `RefreshTokenRateLimitHelper.cs` protects mobile clients behind shared NATs without weakening token limits.[](source:scr_be)

@sequence id=be-rec011-seq title="REC-011 Zero-Grace Auth Rotation and Node-Level Security Cache (BE #221)"
| actor seq_client | Web or Coach App | frontend |
| actor seq_mw | CookieAuthMiddleware | security |
| actor seq_rate | RefreshRateLimitHelper | security |
| actor seq_cmd | RefreshTokenHandler | backend |
| actor seq_cache | SecurityPolicyCache | database |
| phase | Transport & Anti-Smuggling Check |
| seq_client | seq_mw | POST /api/auth/refresh | |
| seq_mw | seq_client | 400 VALIDATION_FAILED on dual tokens | security |
| seq_mw | seq_rate | Single transport (cookie or Origin == null body) | |
| phase | NAT-Safe Rate Limit & 0ms Rotation |
| seq_rate | seq_cmd | Pass 120/min NAT and 10/min token limit | |
| seq_cmd | seq_client | 401 SESSION_REVOKED on token reuse | security |
| phase | Node Policy Ancestry & RoleGraph |
| seq_cmd | seq_cache | Lookup CachedTenantSettingsNode chain | |
| seq_cache | seq_cmd | Return merged node policy | return |
| seq_cmd | seq_client | 200 OK rotated session and RoleGraph | emphasis |

@steps id=be-rec011-steps
| be_st_mw | CookieAuthMiddleware | `CookieAuthMiddleware.Injection.cs` and `RefreshTokenRateLimitHelper.cs` reject mixed cookie and body tokens with `400 VALIDATION_FAILED`, preserving `Origin == null` Coach App refresh calls. | be-rec011-seq | seq_mw |
| be_st_rate | RefreshRateLimitHelper | Enforces a `120/min` shared-NAT bucket alongside a `10/min` per-token bucket so concurrent office or mobile clients avoid false lockouts. | be-rec011-seq | seq_rate |
| be_st_cmd | RefreshTokenHandler | Executes `0ms` `REC-011` rotation and returns distinct `401 SESSION_REVOKED` vs `SESSION_EXPIRED` errors backed by `MemoryCacheService` `_entryVersionSequence`. | be-rec011-seq | seq_cmd |
| be_st_cache | SecurityPolicyCache | `SecurityPolicyService.Cache.cs` indexes `CachedTenantSettingsNode` keys as `t={nodeId:N}:TenantSettings:Node:{nodeId:N}`, and `UpdateTenantCommandHandler` evicts descendants. | be-rec011-seq | seq_cache |

| Backend PR | Scope & Churn | Verification Outcome |
| --- | --- | --- |
| `BE #216` (`3968d2a5d`) | `1` file: `docker-build-check` `development` ref | Merged (`2026-12-14`) {good:Merged} |
| `BE #217` (`819a67045`) | `22` files (`+2,387/-37`): `CrmLead` `StageKey`, `RecycleBin`, `HrmsMenuProvider` | Local checks clean |
| `BE #218` (`61753a4c5`) | `72` files (`+1,875/-991`): `0/21` Application leaks, `18/18` EF diff clean | `4,683` passed (`7/7` assemblies) {good:Clean} |
| `BE #219` (`7719a85d0`) | `63` files (`+5,145/-609`): security vs branding split, `409` `RowVersion`, `SafeMode` | `4,294` passed |
| `BE #220` (`2d1d81123`) | `25` files (`+1,468/-105`): `TenantHierarchyService` + `CachingBehavior` scope | `5,171` passed |
| `BE #221` (`d61670ea9`) | `32` files (`+3,342/-309`): `REC-011` `0ms`, `RoleGraph`, node policy cache | `4,242` passed (`4` signoffs) {good:Quad-verified} |

@callout level=note title="Zero-Overlap SCRIPE-811 BE Performance Lane"
The parallel `SCRIPE-811` BE branch (`perf/SCRIPE-811-api-orchestration-and-batching`) optimizes read-only DataExchange catalogs, batched quotas, Navigation `/workspaces` plus `/routes` caching, and `500–900` chunking for Oracle `ORA-01795` without touching `BE #216..#221`.

## How do 5-plane cache isolation, UX-DEC-02, and SCRIPE-822 protect Next.js 16 state and shells? {#frontend-isolation-shell}

Frontend PRs `#195..#201` delete the 1,925-line `TRAP-01` stagger animation, sandbox preview iframes to `allow-scripts`, standardize `e.code === "KeyK"` shortcuts across Arabic and English, and coordinate `navigator.locks` token rotation. `FE #200` unifies ten query states via `resolveQueryUiState` and `useQueryUiState`.[](source:scr_fe)

`FE #212` then locks every query cache behind a 5-plane scope tuple (`tenantScope`, `actorId`, `orgScope`, `permissionFingerprint`, `isImpersonating`). An unresolved session injects `"__unresolved__"`, while a monotonic `contextCacheEpoch` drops stale writes during switchover.[](source:scr_fe)

@workflow id=fe-state-shell-flow title="Frontend Auth Locks, 5-Plane Isolation, UX-DEC-02 and Shell Host"
| lane lane_boot | 1. Bootstrap (FE #201) |
| lane lane_scope | 2. 5-Plane Gate (FE #212) |
| lane lane_ui | 3. UI & Shell (#200 + S822) |
| wf_locks | Single-Flight Auth Locks | frontend | lane_boot | source:scr_fe |
| wf_tuple | Five-Plane Scope Key | security | lane_scope | source:scr_fe |
| wf_epoch | Monotonic Epoch Fence | messagebus | lane_scope | source:scr_fe |
| wf_uxdec | Ten-State UX-DEC-02 | frontend | lane_ui | source:scr_fe |
| wf_shell | Legacy or V04 S02 Shell | frontend | lane_ui | source:scr_fe |
| wf_locks > wf_tuple | Context resolved | |
| wf_tuple > wf_epoch | Context switched | security |
| wf_epoch > wf_uxdec | Fresh data committed | emphasis |
| wf_uxdec > wf_shell | Renders active shell | |

@steps id=fe-state-shell-steps
| fe_st_locks | Single-Flight Auth Locks | `FE #201` pairs `navigator.locks` and `BroadcastChannel` for coordinated `REC-011` refresh, splashless startup, and transient `429`/`5xx` resilience (`151` Vitest). | fe-state-shell-flow | wf_locks |
| fe_st_tuple | Five-Plane Scope Key | `effective-scope-math.ts` computes 5-plane keys, enforces `"__unresolved__"` fail-closed gates, and splits `qk.crm.pipelines` (5-way) plus `qk.crm.accountLookup` (4-way). | fe-state-shell-flow | wf_tuple |
| fe_st_epoch | Monotonic Epoch Fence | `context-cache-orchestrator.ts` runs `F-SEC-006` cache cleanup while remediation closes `#270`, `#272`, and `#278` (stale-epoch guards plus Platform-Admin derivation). | fe-state-shell-flow | wf_epoch |
| fe_st_uxdec | Ten-State UX-DEC-02 | `FE #200` maps active, idle, revalidating, and error views through `resolveQueryUiState` (`37/37` Vitest), ready for `SCR-2` `<LoadingRegion>` slots. | fe-state-shell-flow | wf_uxdec |
| fe_st_shell | Legacy or V04 S02 Shell | `SCRIPE-822` specifies an `18`-file `<ShellSwitchHost>` seam in `DashboardLayout` defaulting to `html[data-shell="legacy-nexus"]` while allowing opt-in `V04 S02`. | fe-state-shell-flow | wf_shell |

## Why does SCR-2 recommend Candidate A skeletons over Radix Themes and react-loading-skeleton? {#scr2-skeleton-bakeoff}

Tested on `Next.js 16.4.6` across 7 `/skeleton-poc` surfaces, Candidate A adds zero packages, zero CSS bytes, and `0.000` cumulative layout shift (`6/6` Vitest `23/23` plus Playwright `task-612`). The uninstrumented baseline measures `2,819 B` gzipped CSS and `174,254 B` gzipped JS.[](source:scr_fe)

```mermaid title="SCR-2 Contender Overhead Measured on /skeleton-poc (Bytes Gzipped Added vs Baseline)"
xychart-beta
  x-axis ["Cand A CSS", "Cand A JS", "Cand C CSS", "Cand C JS", "Cand B CSS", "Cand B JS"]
  y-axis "Added Bytes Gzipped" 0 --> 85000
  bar "Added Bytes (gz)" [0, 2335, 452, 1643, 80511, 21410]
```

| Metric Across 7 Surfaces | Candidate A (`Shadcn + Slot`) | Candidate B (`@radix-ui/themes@3.3.0`) |
| --- | --- | --- |
| Dependencies & Bundle Delta | `0` new deps, `+0 B` CSS, `+2,335 B` JS {good:Recommended} | `+80,511 B` gz CSS, `+21,410 B` gz JS {bad:Bloat} |
| Layout & Mobile Overflow | `0.000` CLS across 7 surfaces, `0px` overflow {good:Zero shift} | Font hijack plus broken scoped `.radix-themes` |
| Accessibility & Motion | `143` slots, `7` `aria-busy`, `0` `aria-live`, OS honored | Ignores OS `reducedMotion` |

Candidate C (`react-loading-skeleton@3.5.0`) adds `+452 B` gz CSS and `+1,643 B` gz JS, but creates `222` DOM nodes, `143` duplicate `aria-live="polite"` announcements, and `aria-busy="false"` when motion stops.[](source:scr_fe)

## How does V04 S02 evolve the Adaptive Shell while preserving Legacy Nexus rollback? {#shell-v04-vs-nexus}

`V02 S00` (`bca0f70c...21b`) and `V03 S01` (`c77a313c...6bb5`, fixing drawer opacity, tablet layout, `Alt+B`, z-ladder, and `inert` traps) evolve into `V04 S02` (`82374ca8...1ad7`), defining single-sidebar `< Back to workspace` drill-down and overlay flyouts. Static `V02`–`V04` prototype HTML still carries Light contrast defects (`#7E8794`, `#dce0e5`, borderless `#C6FF00`). Production implementation blueprints (`SCRIPE-816`/`818`) enforce WCAG 2.2 AA Light contrast (`--nx-ink-3` `6.14:1`, `--nx-line-hi` `>=3.88:1`, `#c6ff00` focus ring inside `[data-nav-chrome="dark"]`).[](source:scr_docs)

| Shell State / Boundary | Contract Anchor | Governance Status |
| --- | --- | --- |
| `V04 S02` Blueprint | `2026-12-14T01:58+0200` (`82374ca8...1ad7`) | Single-sidebar `< Back to workspace` + flyouts (`SCRIPE-816`/`818` AA contrast) {good:Approved Spec} |
| Legacy Nexus Rollback | `html[data-shell="legacy-nexus"]` | Default shell specified by `SCRIPE-822` `<ShellSwitchHost>` {good:Default Safe} |
| `S03 Hub`, `819..821`, `825..827`, `SCR-2` | Founder-gated roadmap items | Excluded from active merge until explicit Founder approval {caution:Founder Gated} |
| `EX-01..09` Prototypes | Obsolete demo & Rule 11 exclusions | Permanently prohibited prototype artifacts; never port to code {bad:Prohibited} |

@tree id=scope-boundary-tree title="Modernization Scope: Active Deliverables, Gated Roadmap & Prohibited Prototypes"
| tree_root | SCRIPE-842 & SCRIPE-786 Program | - |
| tree_gov | CLI & Docs Governance (Dev-Tools #59, SCRIPE #72, Docs Portal) | tree_root |
| tree_be | Backend (.NET 10 / AstraFlow 2.4.7: #216..#221 + SCRIPE-811) | tree_root |
| tree_fe | Frontend (Next.js 16 / React 19: #195..#212 + SCRIPE-822 Seam) | tree_root |
| tree_gate | Founder-Gated Scope (Hold Until Approved) | tree_root |
| tree_scr2 | FE #197 (SCR-2): Candidate A Shadcn + Slot vs B/C | tree_gate |
| tree_s03 | S03 Hub, SCRIPE-819..821 & SCRIPE-825..827 Roadmap | tree_gate |
| tree_prohibit | Permanently Prohibited Prototype Artifacts (Never Port) | tree_root |
| tree_ex | EX-01..09 Obsolete Mock KPIs, Demo JS & Rule 11 Exclusions | tree_prohibit |

@facts id=program-invariants
| Rule Coverage | `BE-051` plus `FE-035..047` enforce Application purity, sandboxed iframes, and `UX-DEC-04` scope keys (`overallScore: 86`). |
| Zero-Grace Security | `BE #221` plus `FE #201` pair `0ms` `REC-011` rotation with `navigator.locks`, `120/min` NAT throttling, and `Origin == null` mobile refresh. |
| Fail-Closed Cache | `FE #212` gates unresolved queries via `"__unresolved__"` and rejects stale writes using monotonic `contextCacheEpoch`. |
| Rollback & Scope | `SCRIPE-822` specifies `html[data-shell="legacy-nexus"]` default; `S03 Hub` is Founder-gated and `EX-01..09` are prohibited. |

## What checks remain before merging the modernization wave? {#verification-checklist}

- [ ] Run `check-render-output.mjs`, `scripe docs validate`, `scripe validate-locales --docs`, and `scripe build docs` in `SCRIPE-Docs-Portal` with zero errors.
- [ ] Finish `FE #212` fixes (`#270`, `#272`, `#278`) and re-run local `FE` lint, Vitest, `arch-check --changed`, and production build.
- [ ] Capture explicit Founder `SCR-2` signoff on `FE #197` before promoting Candidate A skeleton primitives into `@core/ui`.
- [ ] Complete independent peer reviews across `SCRIPE-Dev-Tools #59`, `SCRIPE #72`, `SCRIPE-Backend #217..#221`, `SCRIPE-Frontend #195..#212`, and `SCRIPE-Docs-Portal`.
