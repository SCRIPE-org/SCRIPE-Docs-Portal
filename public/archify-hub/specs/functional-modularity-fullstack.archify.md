# How do capability modularity and line-level scope unify SCRIPE? {#functional-modularity-fullstack}

`SCRIPE` reconciles sovereign module boundaries across `SCRIPE-Backend` (`420db516f`), `SCRIPE-Frontend` (`61dae8972`), and `SCRIPE-Dev-Tools` (`74e3623`), codified by `ADR-047` and `ADR-048`.[](source:adr_047)

- Modules share zero peer `<ProjectReference>` or schema joins; `Core` defines `ICommercialCapabilityResolver`, `IPersonnelDirectoryReader`, and transactional Outbox commercial commitment events.[](source:core_cap_abs)
- Venue reservations confirm across three explicit settlement paths (`NativeFinance`, `ExternalSettlement`, and `FreeNonCommercial`) negotiated at runtime from DI registrations and tenant Entitlements.[](source:venue_confirm)
- Finance persists line-level `BranchId`, `SiteId`, and `DepartmentId` ownership, redacting restricted consolidated lines into `Other branches (restricted)` while keeping database RLS scoped strictly by `TenantId`.[](source:adr_048)
- `SCRIPE-Frontend` isolates `/catalog-pricing/*` and `/finance/*` with `OSEC-15` tenant-scoped cache keys, 403 `X-Tenant-Context` resets, and `FE-037` Tailwind CSS `4.3.5` static parity.[](source:fe_reset_bus)

@answer scope="SCRIPE Full-Stack ADR-047 + ADR-048 (BE 420db516f · FE 61dae8972 · CLI 74e3623)"
@meta locale=en style=editorial quality_profile=showcase
@source adr_047 title="ADR-047 Functional Modularity & Commercial Composability" path=docs/adr/ADR-047-functional-modularity-commercial-settlement-and-capability-composability.md
@source adr_048 title="ADR-048 Line-Level Scope & Pure Tenant RLS Placement" path=docs/adr/ADR-048-line-level-financial-scope-organization-core-enforcement-and-rls-placement.md
@source core_cap_abs title="ICommercialCapabilityResolver Core Port" path=SCRIPE-Backend/src/Core/Core.Application/Abstractions/Commercial/ICommercialCapabilityResolver.cs
@source core_pers_abs title="IPersonnelDirectoryReader Core Port" path=SCRIPE-Backend/src/Core/Core.Application/Abstractions/Personnel/IPersonnelDirectoryReader.cs
@source venue_confirm title="ConfirmReservationCommandHandler Commercial Plan" path=SCRIPE-Backend/src/Modules/Venue/Venue.Application/Commands/Booking/ConfirmReservationCommandHandler.Commercial.cs
@source fin_query title="GetCustomerInvoiceByIdQueryHandler Redaction" path=SCRIPE-Backend/src/Modules/Finance/Finance.Application/Queries/FinanceQueryHandlers.cs
@source rls_reg title="Commercial & Finance Pure Tenant RLS" path=SCRIPE-Backend/src/Core/Core.Infrastructure/RowLevelSecurity/RlsPolicyRegistry.CommercialAndFinance.cs
@source fe_booking title="BookingSettlementModePanel Coercion" path=SCRIPE-Frontend/src/modules/venue/booking/src/presentation/components/BookingSettlementModePanel.tsx
@source fe_fin_lines title="FinanceInvoiceLinesPanel Restricted UX" path=SCRIPE-Frontend/src/modules/finance/src/presentation/components/FinanceInvoiceLinesPanel.tsx
@source fe_reset_bus title="Tenant Context Reset Event Bus" path=SCRIPE-Frontend/src/core/services/tenant-context-reset.ts
@source cli_fe037 title="SCRIPE-Dev-Tools FE-037 Tailwind 4.3.5 Gate" path=SCRIPE-Dev-Tools/scripe-cli/src/commands/arch-check-scanner.ts

## How do Core ports isolate commercial and people modules? {#fs-capability-arch}

@architecture id=fs-arch title="End-to-End Capability Modularity & Enforcement Topology"
| fe_guard | RouteGuard & Reset Bus | security | source:fe_reset_bus |
| fe_mvvm | Catalog & Finance MVVM | frontend | source:fe_fin_lines |
| api_host | Host DI & ModuleRegistrar | security | source:core_cap_abs |
| core_ports | Core Capability & People Ports | backend | source:core_pers_abs |
| domain_exec | Venue, Pricing & Finance | backend | source:venue_confirm |
| rls_db | Pure Tenant 3-DB RLS | database | source:rls_reg |
| cli_gate | scripe-cli FE-037 & BE-043 | external | source:cli_fe037 |
| fe_guard > fe_mvvm | tenant scope | security |
| fe_mvvm > api_host | wire & key | default |
| api_host > core_ports | DI probes | security |
| core_ports > domain_exec | settle mode | emphasis |
| domain_exec > rls_db | TenantId RLS | emphasis |
| cli_gate > fe_guard | FE-037 gate | dashed |
| cli_gate > rls_db | BE-043 gate | dashed |

@steps id=fs-arch-steps
| fs_step_guard | RouteGuard & Reset Bus | `resolveNavigationFeatureAvailability` gates workspaces fail-closed while `ApiService` fires `tenant-context-reset` on 403 tenant rejections. | fs-arch | fe_guard |
| fs_step_mvvm | Catalog & Finance MVVM | Sovereign `/catalog-pricing/*` and `/finance/*` views isolate `TanStack Query` caches by active tenant scope. | fs-arch | fe_mvvm |
| fs_step_host | Host DI & ModuleRegistrar | `ModuleRegistration` guards startup dependencies and skips unreferenced peer modules cleanly in split-host builds. | fs-arch | api_host |
| fs_step_core | Core Capability & People Ports | `ICommercialCapabilityResolver` and `CompositePersonnelDirectoryReader` aggregate active adapters without cross-module FKs. | fs-arch | core_ports |
| fs_step_dom | Venue, Pricing & Finance | `ConfirmReservationCommandHandler` negotiates commercial mode while `Finance` isolates line-level settlements. | fs-arch | domain_exec |
| fs_step_rls | Pure Tenant 3-DB RLS | PostgreSQL, SQL Server, and Oracle RLS predicates filter strictly on `TenantId`, keeping branch scope in Application PDPs. | fs-arch | rls_db |
| fs_step_cli | scripe-cli FE-037 & BE-043 | Reconciles Tailwind `4.3.5` lint checks alongside 3-provider EF Core parity and domain-first naming rules. | fs-arch | cli_gate |

@facts id=fs-ssot-facts
| Architecture Decisions | `ADR-047` (Commercial Settlement & Capability Composability) + `ADR-048` (Line Scope, OrgCore & RLS Placement) |
| Companion Native Views | `functional-modularity-capability-architecture.html`, `functional-modularity-backend.html`, `functional-modularity-frontend.html` |
| Verified Commits | `SCRIPE-Backend 420db516f` · `SCRIPE-Frontend 61dae8972` · `SCRIPE-Dev-Tools 74e3623` |
| Docs Portal Parity | `SCRIPE-Docs-Portal` audits `319` pages across `7` locales (`4/4` files, `14/14` Vitest checks passing) |

## Which settlement mode activates for each deployment topology? {#fs-settlement-matrix}

`ConfirmReservationCommandHandler` queries `ICommercialCapabilityResolver` so a tenant's edition entitlements and live DI container determine the active confirmation contract.[](source:adr_047)

| Deployment Topology | CatalogPricing & Finance State | Permitted `CommercialSettlementMode` | Persistence & Event Behavior |
| --- | --- | --- | --- |
| Full Commercial Suite | Both deployed and enabled {good:Native Active} | `NativeFinance`, `ExternalSettlement`, `FreeNonCommercial` | Captures `PriceSnapshot`, binds booking, emits Outbox event |
| Priced Without Ledger | `CatalogPricing` on, `Finance` off {warn:Coerced} | `ExternalSettlement`, `FreeNonCommercial` | Captures `PriceSnapshot`, blocks `NativeFinance` at API & UI |
| Core Venue Only | Pricing and Ledger off {good:Stand-alone} | `ExternalSettlement` (paid) or `FreeNonCommercial` (`0m`) | Confirms reservation & quota slot with zero pricing schema |

@callout level=note title="Why Frontend coerces unavailable NativeFinance modes"
When `Finance.Enabled` is false, `BookingSettlementModePanel` coerces draft forms away from `NativeFinance` so operators cannot submit doomed confirmation payloads and fail closed on the API.[](source:fe_booking)

## How are Database RLS and Application PDPs divided? {#fs-rls-vs-pdp}

`ADR-048` prevents multi-branch consolidated invoices and cross-branch accounting totals from splitting or silently undercounting at SQL row-filter time.[](source:adr_048)

@sequence id=fs-seq-redact title="Cross-Branch Consolidated Invoice Query & Redaction Flow"
| actor fe_ui | FinanceInvoiceLinesPanel | frontend | source:fe_fin_lines |
| actor be_ctrl | CustomerInvoicesController | security | source:fin_query |
| actor be_pdp | FinanceOperationalScopeGuard | security | source:fin_query |
| actor db_rls | Finance Multi-DB Store | database | source:rls_reg |
| fe_ui | be_ctrl | GET customer-invoices/{id} | emphasis |
| be_ctrl | db_rls | Query invoice + all lines under TenantId RLS | default |
| db_rls | be_pdp | Return full tenant invoice rows | return |
| be_pdp | be_ctrl | Partition visibleLines vs IsRedacted total | security |
| be_ctrl | fe_ui | 200 DTO with Other branches (restricted) | return |

@callout level=warning title="Zero silent truncation in consolidated financial summaries"
Returning `VisibleSum + RedactedLinesAmount == Invoice.TotalAmount` keeps financial ledgers algebraically exact while hiding unauthorized branch provenance (`BranchId`, `SiteId`, `DepartmentId`, `SourceEntityId` set to `null`).[](source:fin_query)

## Which toolchain gates protect cross-repo integrity? {#fs-toolchain-gates}

@workflow id=fs-wf-gates title="Monorepo Verification Pipeline Across CLI, Backend, Frontend & Docs"
| lane l_cli | CLI Static Rules |
| lane l_rt | Runtime & Build Suites |
| wf_f37 | FE-037 Tailwind 4.3.5 | external | l_cli |
| wf_be36 | BE-036 & BE-043 Check | external | l_cli |
| wf_be_ut | OrgCore 335 & Authz 375 | backend | l_rt |
| wf_fe_ut | 247 LIVE Next.js Routes | frontend | l_rt |
| wf_docs | 14 Docs & Archify Checks | security | l_rt |
| wf_f37 > wf_fe_ut | 0 violations | emphasis |
| wf_be36 > wf_be_ut | 97/100 score | security |
| wf_be_ut > wf_docs | ADR sync | default |
| wf_fe_ut > wf_docs | HTML verified | emphasis |

- [ ] Review sibling `functional-modularity-backend.html` and `functional-modularity-frontend.html` explainers inside `/archify`.
- [ ] Run `scripe arch-check --target frontend --rules FE-037` after editing shared `@core/ui/*` contrast or spacing tokens.
- [ ] Run `node .agents/skills/archify/scripts/check-render-output.mjs` on every modified file in `SCRIPE-Docs-Portal/public/archify-hub/`.
