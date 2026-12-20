# How do SCRIPE's merged modernization slices deliver a governed, adaptive platform? {#platform-modernization-ssot-root}

SCRIPE ships canonical skeletons, an isolated Adaptive Shell and Hub, the five-host S05 Record Experience, governed auth branding, and containment firewalls without altering protected Legacy Nexus. Every slice isolates shared contracts behind additive seams on React 19, Vite 8, and TanStack Router (`GH-75`).[](source:p07_shell)

- **P03 Skeletons (`SCRIPE-813`)**: `FE #220` (`747a97db0`) ships Candidate A (`@radix-ui/react-slot`, `LoadingRegion`, `QueryUiStateFrame`, 10 composites) with zero full-page spinners (`FE-045 = 0`).[](source:p03_skeletons)
- **P07 Shell & Hub (`SCRIPE-822..824`, `828`)**: `FE #217/#219/#221/#222` isolate Nexus behind `ShellSwitchHost` and ship standalone `/hub`, hardened by `FE #234` (`cdd1ae8ff`).[](source:p07_hub)
- **P06 Record Experience (`SCRIPE-820`, `1112`)**: `FE #223` (`80c4d2055`) ships five hosts under Amendment A; `FE #238` (`7ad5704a7`) and `FE #240` (`ab6c1effe`) wire three live registries.[](source:p06_record)
- **P08 Auth & Governance (`SCRIPE-825..827`, `832`, `1113`)**: `BE #239/#240/#241/#245/#247`, `FE #235`, `FE #239` (`372e6ac10`), and `DT #72` (`029120fd6`) lock branding, `410` APIs, and `102` CLI rules.[](source:p08_branding)

@answer scope="SCRIPE-786 · P03/P06/P07/P08 · GH-75"
@meta locale=en style=editorial quality_profile=showcase
@source p03_skeletons title="FE #220: Canonical Skeleton System & GenericCrudView (747a97db0)" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/747a97db0/src/core/crud/components/generic-crud-view.tsx
@source p07_shell title="FE #221: Adaptive Shell Layout & Hierarchy (6daa5219f)" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/tree/6daa5219f/src/core/ui/layout/adaptive
@source p07_hub title="FE #222: V05.1 S03 Adaptive Hub Components (915bd7b5f)" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/tree/915bd7b5f/src/modules/shared/home/presentation/components/hub
@source p06_record title="FE #223: V07.1 S05 Adaptive Record Experience (80c4d2055)" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/tree/80c4d2055/src/core/record-experience
@source p08_settings title="BE #240: Atomic Record-Display PATCH Handler (b98f20729)" url=https://github.com/SCRIPE-org/SCRIPE-Backend/blob/b98f20729/src/Modules/Identity/Identity.Application/Commands/Account/PatchAccountRecordDisplayPreferencesCommandHandler.cs
@source p08_branding title="BE #241: GovernedAuthBrandingProjector (02133a737, merged)" url=https://github.com/SCRIPE-org/SCRIPE-Backend/blob/02133a737/src/Modules/Identity/Identity.Application/Services/GovernedAuthBrandingProjector.cs
@source be_825_firewall title="BE #245: CustomizationController Branding Firewall (5d483a4fe)" url=https://github.com/SCRIPE-org/SCRIPE-Backend/blob/5d483a4fe/src/Host/API/Controllers/Customization/CustomizationController.cs
@source be_832_menus title="BE #247: MenuItemSeeder Legacy Retirements (fd872975e)" url=https://github.com/SCRIPE-org/SCRIPE-Backend/blob/fd872975e/src/Modules/Identity/Identity.Infrastructure/Persistence/Seeding/MenuItemSeeder.LegacyRetirements.cs
@source fe_828_resp title="FE #234: Responsive AdaptiveTopbar Touch Floors (cdd1ae8ff)" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/cdd1ae8ff/src/core/ui/layout/adaptive/AdaptiveTopbar.tsx
@source fe_1113_auth title="FE #235: Governed Auth Shell Verification (73f35ee27)" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/73f35ee27/src/modules/shared/auth/signin/src/presentation/__tests__/governed-auth-shell.test.tsx
@source fe_1112_sync title="FE #238: Record Display Preference Sync (7ad5704a7)" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/7ad5704a7/src/core/record-experience/useSyncedRecordDisplayPreferences.ts

## How do the merged pillars fit together without altering Legacy Nexus? {#shipped-architecture-overview}

Each modernization pillar lands behind an additive architectural seam rather than rewriting existing shells or domain tables. Protected `src/core/ui/layout/nexus/*` stays untouched inside `ShellSwitchHost`, guaranteeing instant rollback.[](source:p07_shell)

During the earlier Next.js phase, `FE #218` (`ac54785f2`) scoped Tailwind v4's `source("../")` scan to `src/`. Later, `GH-75` migrated the operations frontend to React `19.3.1`, Vite `8.4.4`, TanStack Router `1.171.0`, and Tailwind CSS `4.3.5`.[](source:fe_828_resp)

@architecture id=shipped-modernization-arch title="Merged Modernization Architecture: P03, P07, P06, P08, and Containment"
| arch_switch | Shell Switch Host | frontend | source:p07_shell |
| arch_nexus | Protected Legacy Nexus | frontend | source:p07_shell |
| arch_adaptive | Adaptive Shell V02-V04 | frontend | source:fe_828_resp |
| arch_hub | Standalone /hub Route | frontend | source:p07_hub |
| arch_skel | Candidate A Skeletons | frontend | source:p03_skeletons |
| arch_record | S05 Record Experience | frontend | source:fe_1112_sync |
| arch_settings | Five-Scope Settings API | backend | source:p08_settings |
| arch_brand | Governed Auth Shell & API | security | source:fe_1113_auth |
| arch_firewall | 403/410 Containment Gate | security | source:be_825_firewall |
| arch_switch > arch_nexus | Default rollback | dashed |
| arch_switch > arch_adaptive | Opt-in shell | emphasis |
| arch_adaptive > arch_hub | Nav link to /hub | dashed |
| arch_adaptive > arch_record | Hosts CRUD records | |
| arch_skel > arch_record | LoadingRegion slots | |
| arch_record > arch_settings | PATCH preferences | emphasis |
| arch_brand > arch_switch | Pre-auth & realm parity | security |
| arch_firewall > arch_settings | Blocks deferred writes | security |

@steps id=shipped-arch-steps
| st_arch_switch | Shell Switch Host | `FE #217` (`c649da7a4`) and `FE #219` (`1c5ae1171`) mount `<ShellSwitchHost>` with zero `@core/ui/layout/nexus/*` imports inside `src/modules/**`. | shipped-modernization-arch | arch_switch |
| st_arch_adaptive | Adaptive Shell V02-V04 | `FE #221` (`6daa5219f`) ships `AdaptiveShellLayout`, and `FE #234` (`cdd1ae8ff`) enforces `44x44px` touch floors and banner-aware tablet drawers. | shipped-modernization-arch | arch_adaptive |
| st_arch_hub | Standalone /hub Route | `FE #222` (`915bd7b5f`) renders `/hub` as a standalone workspace stage with `HubTopbar`, linked from `AdaptiveSidebar` rather than mounted inside it. | shipped-modernization-arch | arch_hub |
| st_arch_skel | Candidate A Skeletons | `FE #220` (`747a97db0`) promotes `<Skeleton>`, `<LoadingRegion>`, and `<QueryUiStateFrame>` across 132 files, keeping `FE-045 = 0`. | shipped-modernization-arch | arch_skel |
| st_arch_record | S05 Record Experience | `FE #223` (`80c4d2055`) adds five record hosts; `FE #238` (`7ad5704a7`) opts in `identity.users`, `crm.leads`, and `venue.receivables`. | shipped-modernization-arch | arch_record |
| st_arch_settings | Five-Scope Settings API | `BE #239` (`da4127251`) and `BE #240` (`b98f20729`) separate five scopes with `403` impersonation guards and atomic `RowVersion` patches. | shipped-modernization-arch | arch_settings |
| st_arch_brand | Governed Auth Shell & API | `BE #241` (`02133a737`) unifies `/resolve` and `/branding`; `FE #235` (`73f35ee27`) converges `LoginView` onto one neutral Auth Shell. | shipped-modernization-arch | arch_brand |
| st_arch_firewall | 403/410 Containment Gate | `BE #245` (`5d483a4fe`) rejects non-branding writes (`403`) and deferred menu mutations (`410`); `BE #247` (`fd872975e`) retires theme and preset endpoints (`410`). | shipped-modernization-arch | arch_firewall |

| Pillar & Ticket | Merged / Open PR(s) | Scope & Status |
| --- | --- | --- |
| `P03` (`SCRIPE-813`) | `FE #220` (`747a97db0`) | `132` files (`FE-045 = 0`) {good:Merged} |
| `P07` (`SCRIPE-822..824`) | `FE #217/#219/#221/#222` | `ShellSwitchHost`, `Adaptive`, `/hub` {good:Merged} |
| `P07` (`SCRIPE-828`) | `FE #234` (`cdd1ae8ff`) | `14` files (touch floors & focus) {good:Merged} |
| `P06` (`SCRIPE-820`) | `FE #223` (`80c4d2055`) | `15` files (`5` hosts, Amendment A) {good:Merged} |
| `P06` (`SCRIPE-1112`) | `FE #238` (`7ad5704a7`), `FE #240` (`ab6c1effe`) | `3` live registries + footer/routing {good:Merged} |
| `P08` (`SCRIPE-826/827`) | `BE #239/#240/#241` (`02133a737`) | `5` scopes + branding parity {good:Merged} |
| `P08` (`SCRIPE-1113`) | `FE #235` (`73f35ee27`) | `29` files (neutral Auth Shell) {good:Merged} |
| `P08` (`SCRIPE-825`) | `BE #245` (`5d483a4fe`) | `11` files (`403` firewall, `410` menus) {good:Merged} |
| `P10` (`SCRIPE-832`) | `BE #247` (`fd872975e`), `FE #239` (`372e6ac10`) | `410` APIs + route gates; follow-ups open {caution:Merged + Follow-up} |
| `DT` (`SCRIPE-786`) | `DT #72` (`029120fd6`) | `102` `arch-check` rules + Vite 8 parity {good:Merged} |

## How do P03 skeletons and FE #234 responsive fixes harden usability? {#p03-and-p07-hardening}

Candidate A builds directly on `@radix-ui/react-slot`, semantic CSS shimmer tokens, and `html[data-reduced-motion='true']`, avoiding heavy third-party bundles or duplicate `aria-live` chatter. `FE #220` wires those primitives across `GenericCrudView`, Kanban, Calendar, CardGrid, SplitPane, SSO callbacks, and Suspense fallbacks while suppressing fabricated `"0"` counters.[](source:p03_skeletons)

On top of `SCRIPE-822..824`, `FE #234` (`cdd1ae8ff`) switches `WorkspaceHubView` DOM order on `<=1180px` (`isNarrowHub`: `filters -> favorites -> title -> grid`) while keeping desktop order (`favorites -> title + filters -> grid`) above `1180px`. It also enforces `44x44px` touch floors up to `1180px` and coarse pointers across Hub, `AdaptiveTopbar`, portalled `RecordActionMenu` items, and recovery buttons.[](source:fe_828_resp)

| Layer / Finding | Key Files Shipped | Contract Enforced |
| --- | --- | --- |
| `<Skeleton>` + `<LoadingRegion>` | `generic-crud-view.tsx`, `10` composites | Zero fake `"0"` counters {good:FE-045 = 0} |
| `HB-01..04, 06` (`SCRIPE-828`) | `WorkspaceHubView.tsx`, `HubTopbar.tsx` | `<=1180px` focus order + `320px` fit {good:Merged} |
| `SH-01..03` (`SCRIPE-828`) | `AdaptiveTopbar.tsx`, `adaptive-shell.module.css` | Banner-offset drawer + `44px` floor {good:Merged} |
| `RE-01..02` (`SCRIPE-828`) | `RecordActionMenu.tsx`, `record-experience.module.css` | Portalled menu + recovery CTAs `44px` {good:Merged} |

## How does P06's five-host S05 Record Experience enforce Amendment A? {#p06-record-experience}

`FE #223` (`80c4d2055`) introduces `src/core/record-experience/*` as a table-independent host reusable across DataGrid, Kanban, Calendar, CardGrid, Search, and embedded CRUD views. It supports all five hosts: `side_sheet`, `split_view`, `dialog`, `expanded_row`, and `full_page`.[](source:p06_record)

Under Binding Amendment A (`S05-DEC-01..06`), `RecordActionMenu` allows **one** semantic `View details` action (`Eye`) and **one** `Edit` action (`Pencil`). Presentation-mode switchers stay banned from row and record menus and live strictly inside display preferences.[](source:p06_record)

`FE #238` (`7ad5704a7`) opts in `identity.users`, `crm.leads`, and `venue.receivables`, adds `activeScopeKeyRef` stale-response fencing, surfaces `409` save errors, and wires `Reset to adaptive` plus dirty-form dialogs. Merged follow-up `FE #240` (`ab6c1effe`) restores the `View` inspector `More`/`Edit` footer (`GqXug`) and default `full_page` router handoff (`GqXui`).[](source:fe_1112_sync)

@workflow id=s05-resolver-flow title="V07.1 S05 Four-Tier Presentation Resolver and Amendment A Gate"
| lane lane_resolve | 1. 4-Tier Preference Resolver |
| lane lane_action | 2. Amendment A Action Gate |
| wf_reg | Registry Override | backend | lane_resolve | source:p06_record |
| wf_global | Global Personal Pref | frontend | lane_resolve | source:p06_record |
| wf_domain | Domain or Workflow Default | backend | lane_resolve | source:p06_record |
| wf_sys | Adaptive System Default | frontend | lane_resolve | source:p06_record |
| wf_menu | Record Action Menu | security | lane_action | source:p06_record |
| wf_host | Five-Host Record Host | frontend | lane_action | source:fe_1112_sync |
| wf_reg > wf_global | Unset? Next tier | |
| wf_global > wf_domain | Unset? Next tier | |
| wf_domain > wf_sys | Unset? Fallback | |
| wf_sys > wf_host | Resolved host | emphasis |
| wf_menu > wf_host | View details or Edit | security |

@steps id=s05-resolver-steps
| st_wf_reg | Registry Override | Per-registry display override wins first via `RecordDisplayPreferencesPanel` and `PATCH /api/v1/account/preferences/record-display` with `activeScopeKeyRef` fencing. | s05-resolver-flow | wf_reg |
| st_wf_global | Global Personal Pref | Falls back to global personal view/edit preference (`My Account`, including `Reset to adaptive`) when no registry override exists. | s05-resolver-flow | wf_global |
| st_wf_domain | Domain or Workflow Default | Applies domain or workflow defaults next before dropping to the platform's adaptive system default mode. | s05-resolver-flow | wf_domain |
| st_wf_menu | Record Action Menu | `RecordActionMenu` keeps one `View details` and one `Edit` action, barring presentation-mode switcher items from record menus. | s05-resolver-flow | wf_menu |
| st_wf_host | Five-Host Record Host | `RecordExperienceHost` renders `side_sheet`, `split_view`, `dialog`, `expanded_row`, or `full_page` over `ComposableRecordDetail` with dirty-edit guards. | s05-resolver-flow | wf_host |

## How do P08, BE #245, BE #247, and FE #235 enforce auth and containment? {#p08-settings-auth-containment}

`BE #239` (`da4127251`) and `BE #240` (`b98f20729`) separate five settings scopes with `_currentUser.IsImpersonating` `403` guards and atomic `RowVersion` insert-race protection (`409`). Merged `BE #241` (`02133a737`) unifies `/resolve` and `/branding` through `GovernedAuthBrandingProjector`, keeping `DraftBrandingJson = null`.[](source:p08_branding)

`FE #235` (`73f35ee27`) maps `BE #241` branding fields into `TenantBrandingProvider`, converges `LoginView` onto one neutral `SplitRightLayout` (`data-auth-shell="neutral"`), separates transient tenant errors from `TenantNotFoundView`, and enforces `https:`-only external or app-rooted `/path` legal URLs. Meanwhile, `BE #245` (`5d483a4fe`) rejects non-branding fields on `PUT /api/v1/customization/settings` (`403`) and turns deferred menu mutation endpoints into `410 Gone`.[](source:be_825_firewall)

`BE #247` (`fd872975e`, merged) aligns `WorkManagement.Enabled` and `Hrms.Enabled` menu gates, soft-retires the legacy `/media` placeholder without touching `MediasController`, and returns `410 Gone` on retired theme and dashboard-preset APIs. `FE #239` (`372e6ac10`, merged) ships route-lifecycle gates; follow-ups handle retired-route SPA recovery (`PRRT_kwDOREZNvM7GrF0v`) and three `BE #247` defects.[](source:be_832_menus)

@sequence id=p08-settings-branding-seq title="Governed Branding, Atomic Settings PATCH, and 403/410 Containment"
| actor seq_ui | Vite 8 Web Client | frontend |
| actor seq_acct | Account Prefs API | backend |
| actor seq_db | Sovereign Account Repo | database |
| actor seq_pub | Auth & Branding API | security |
| actor seq_cust | Customization & Menus | security |
| phase | SCRIPE-826 Atomic Settings PATCH (BE #239 / #240) |
| seq_ui | seq_acct | PATCH record-display + RowVersion | |
| seq_acct | seq_ui | 403 ImpersonationWriteForbidden | security |
| seq_acct | seq_db | GetOrCreatePreferenceTrackedAsync | |
| seq_db | seq_acct | 409 on stale RowVersion or race | security |
| seq_acct | seq_ui | 200 OK AccountPreferencesDto | return |
| phase | SCRIPE-827 / 1113 Governed Branding (BE #241 + FE #235) |
| seq_ui | seq_pub | GET /resolve or /branding | |
| seq_pub | seq_ui | Sanitized DTO, Draft=null | return |
| phase | SCRIPE-825 / 832 Containment (BE #245 + BE #247) |
| seq_ui | seq_cust | Non-branding PUT settings | |
| seq_cust | seq_ui | 403 SecurityPolicyMutationForbidden | security |
| seq_ui | seq_cust | Deferred menu or retired theme call | |
| seq_cust | seq_ui | 410 Gone (0 mediator dispatch) | security |

@steps id=p08-seq-steps
| st_p08_acct | Account Prefs API | `PatchAccountRecordDisplayPreferencesCommandHandler` rejects impersonated writes (`403`) and blank enum strings before mutating persistence. | p08-settings-branding-seq | seq_acct |
| st_p08_db | Sovereign Account Repo | Uses `GetOrCreatePreferenceTrackedAsync` and `SaveChangesOrConflictOnInsertRaceAsync` in `AccountConcurrencyHelper` to stop TOCTOU races (`409`). | p08-settings-branding-seq | seq_db |
| st_p08_pub | Auth & Branding API | `GovernedAuthBrandingProjector` sanitizes text, hex, and URLs with `DraftBrandingJson = null`; `FE #235` renders one neutral Auth Shell. | p08-settings-branding-seq | seq_pub |
| st_p08_cust | Customization & Menus | `BE #245` blocks non-branding writes (`403`) and deferred menu mutations (`410`); `BE #247` returns `410` on retired themes and presets. | p08-settings-branding-seq | seq_cust |

## Which modernization slices are merged versus still open or queued? {#shipped-vs-active-scope}

Separating merged baselines from active follow-up PRs keeps `SCRIPE-Docs-Portal`, live Playwright QA, and token modernization grounded in real repository state.

@tree id=shipped-vs-next-tree title="Merged Modernization Baselines vs Active Follow-Ups and Queued Waves"
| tree_root | SCRIPE-786 Platform Modernization SSOT | - |
| tree_shipped | Merged on development | tree_root |
| tree_p03 | P03: FE #220 Candidate A Skeletons (SCRIPE-813) | tree_shipped |
| tree_p07 | P07: FE #217/#219/#221/#222/#234 Shell, /hub & Responsive | tree_shipped |
| tree_p06 | P06: FE #223, FE #238 & FE #240 S05 Record Experience | tree_shipped |
| tree_p08_done | P08: BE #239/#240/#241 & FE #235 Settings + Auth Shell | tree_shipped |
| tree_contain | Containment: BE #245/#247, FE #239 & DT #72 (GH-75) | tree_shipped |
| tree_active | Open Follow-Ups or Next Implementation Slices | tree_root |
| tree_832_open | SCRIPE-832 Follow-Ups (Retired SPA + 3 BE-247 Defects) | tree_active |
| tree_qa_gate | Live Unmocked Playwright QA (828, 1112, 1113, 829, 830) | tree_active |
| tree_next_wave | SCRIPE-816..818 Tokens, 821 S06 Modes & BE-825-S1 | tree_active |

@facts id=ssot-invariants
| Runtime Baseline | `SCRIPE-Frontend` runs React `19.3.1`, Vite `8.4.4`, TanStack Router `1.171.0`, and Tailwind CSS `4.3.5` (`GH-75`). |
| Rollback Contract | `src/core/ui/layout/nexus/*` remains untouched as the default `ShellSwitchHost` shell, with `0` module imports into Nexus. |
| Action Discipline | `RecordActionMenu` keeps one `View details` and one `Edit` action; five hosts resolve via four-tier preferences. |
| Containment Floor | Non-branding settings writes fail closed (`403`); deferred menus, retired themes, and presets return `410 Gone`. |

## What checks finalize this SSOT update and follow-up sync? {#ssot-checklist}

- [ ] Verify `public/archify-hub/platform-modernization-ssot.html` passes `check-render-output.mjs` with `0` errors and `0` warnings.
- [ ] Verify `.delivery.json` byte length and SHA-256 match committed LF Git blobs for both `.html` and `.archify.md`.
- [ ] Register `platform-modernization-ssot` in `src/data/archify-catalog.ts` (`fullstack: 42`, `total: 96`) with repo-prefixed `keySources` and integrity tests.
- [ ] Refresh `SCRIPE-832` follow-ups once `fix/SCRIPE-832-retired-route-spa-recovery`, `BE-832` follow-up PR, and live Playwright QA complete.
