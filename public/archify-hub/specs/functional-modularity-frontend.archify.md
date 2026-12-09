# How do Next.js 16 MVVM, Capability Coercion, and Tenant Resets isolate SCRIPE-Frontend? {#functional-modularity-frontend}

`SCRIPE-Frontend` (`61dae8972`) separates sovereign `/catalog-pricing/*` and `/finance/*` workspaces, enforces capability-driven UI coercion, clears stale drill-down state on 403 tenant errors, and aligns with `FE-037` Tailwind CSS `4.3.5`.[](source:fe_route_guard)

- `RouteGuard` (`3.1`) and `resolveNavigationFeatureAvailability` fail closed whenever loaded navigation marks a module `feature_disabled` or `SubscriptionRequired`.[](source:fe_cap_util)
- Sovereign `catalog-pricing` and `finance` sub-modules isolate 5-layer MVVM (`View -> ViewModel -> Repository -> Service -> ApiService`) with tenant-prefixed `TanStack Query` keys (`OSEC-15`).[](source:fe_fin_keys)
- `BookingSettlementModePanel` blocks or coerces `NativeFinance` selections when `Finance.Enabled` is false, while `FinanceInvoiceLinesPanel` reconciles `IsRedacted` consolidated rows accurately.[](source:fe_booking_panel)
- `ApiService` emits `tenant-context-reset` notifications on `403 TENANT_CONTEXT_*` and `TENANT_ISOLATION_VIOLATION`, keeping `SignalRProvider` and active tenant hooks in lockstep.[](source:fe_api_403)

@answer scope="SCRIPE-Frontend 61dae8972 (Next.js 16.4.6 + React 19.3.1 + Tailwind 4.3.5)"
@meta locale=en style=editorial quality_profile=showcase
@source adr_047 title="ADR-047 Commercial Capability Composability" path=docs/adr/ADR-047-functional-modularity-commercial-settlement-and-capability-composability.md
@source adr_048 title="ADR-048 Line Scope & Redacted Consolidated UX" path=docs/adr/ADR-048-line-level-financial-scope-organization-core-enforcement-and-rls-placement.md
@source fe_route_guard title="RouteGuard Fail-Closed Access Gate" path=SCRIPE-Frontend/src/core/providers/route-guard.tsx
@source fe_cap_util title="resolveNavigationFeatureAvailability" path=SCRIPE-Frontend/src/core/navigation/domain/utils/module-capabilities.ts
@source fe_booking_panel title="BookingSettlementModePanel Coercion" path=SCRIPE-Frontend/src/modules/venue/booking/src/presentation/components/BookingSettlementModePanel.tsx
@source fe_cat_selectors title="CatalogScopeSelectors Authorized Pickers" path=SCRIPE-Frontend/src/modules/catalog-pricing/src/presentation/components/CatalogScopeSelectors.tsx
@source fe_cat_calc title="useCatalogQuoteCalculator" path=SCRIPE-Frontend/src/modules/catalog-pricing/src/presentation/hooks/useCatalogQuoteCalculator.ts
@source fe_cat_keys title="catalogPricingKeys OSEC-15 Scope" path=SCRIPE-Frontend/src/modules/catalog-pricing/src/presentation/utils/catalogPricingKeys.ts
@source fe_fin_lines title="FinanceInvoiceLinesPanel Restricted Row" path=SCRIPE-Frontend/src/modules/finance/src/presentation/components/FinanceInvoiceLinesPanel.tsx
@source fe_fin_issue title="useFinanceIssueInvoice Scoped Creation" path=SCRIPE-Frontend/src/modules/finance/src/presentation/hooks/useFinanceIssueInvoice.ts
@source fe_fin_keys title="financeKeys OSEC-15 Scope" path=SCRIPE-Frontend/src/modules/finance/src/presentation/utils/financeKeys.ts
@source fe_signalr title="SignalRProvider Active Tenant Sync" path=SCRIPE-Frontend/src/core/providers/signalr-provider.tsx
@source fe_api_403 title="ApiService 403 Tenant Rejection Interceptor" path=SCRIPE-Frontend/src/core/services/api.service.ts
@source fe_reset_bus title="tenant-context-reset Event Bus" path=SCRIPE-Frontend/src/core/services/tenant-context-reset.ts
@source cli_fe037 title="SCRIPE-Dev-Tools FE-037 Tailwind 4.3.5" path=SCRIPE-Dev-Tools/scripe-cli/src/commands/arch-check-scanner.ts

## How do sovereign CatalogPricing and Finance sub-modules preserve 5-layer MVVM? {#fe-sovereign-mvvm}

@architecture id=fe-sov-arch title="Sovereign CatalogPricing & Finance 5-Layer MVVM Isolation"
| ui_views | Sovereign UI Panels | frontend | source:fe_cat_selectors |
| ui_vms | ViewModels & Scoped Keys | frontend | source:fe_fin_keys |
| data_repos | Repository & DTO Mappers | frontend | source:fe_cat_calc |
| net_svc | Service & ApiService Auth | security | source:fe_api_403 |
| rt_bus | SignalR & 403 Reset Bus | security | source:fe_reset_bus |
| nav_cap | RouteGuard & Capability Probe | security | source:fe_cap_util |
| ui_views > ui_vms | typed hooks | default |
| ui_vms > data_repos | tenant scope | emphasis |
| data_repos > net_svc | wire & key | default |
| net_svc > rt_bus | 403 emit | security |
| nav_cap > ui_views | gate flags | security |

@steps id=fe-sov-steps
| fe_st_ui | Sovereign UI Panels | `CatalogScopeSelectors` renders only authorized Branch/Site/Department pickers while `FinanceInvoiceLinesPanel` formats restricted rows safely. | fe-sov-arch | ui_views |
| fe_st_vm | ViewModels & Scoped Keys | `catalogPricingKeys` and `financeKeys` prepend active `tenantScope` to every TanStack Query key (`OSEC-15`). | fe-sov-arch | ui_vms |
| fe_st_repo | Repository & DTO Mappers | `CatalogPricing` and `Finance` repositories keep encrypted wire IDs intact without slicing tokens or leaking View-to-DI imports. | fe-sov-arch | data_repos |
| fe_st_svc | Service & ApiService Auth | Single-flight 401 refresh and `403 TENANT_CONTEXT_*` / `TENANT_ISOLATION_VIOLATION` interceptors protect multi-tenant sessions. | fe-sov-arch | net_svc |
| fe_st_bus | SignalR & 403 Reset Bus | `SignalRProvider` tracks `useActiveTenantIdSafe()` and `tenant-context-reset` purges stale drill-down headers immediately. | fe-sov-arch | rt_bus |
| fe_st_nav | RouteGuard & Capability Probe | `resolveNavigationFeatureAvailability` checks route descriptors and workspace lock states before rendering feature controls. | fe-sov-arch | nav_cap |

@facts id=fe-sov-facts
| Linked Native Workflow | `frontend-capability-org-parity-workflow.html` (`RouteGuard` + Capability Routing + 403 Reset) |
| Framework & Tooling | Next.js `16.4.6` · React `19.3.1` · Tailwind CSS `4.3.5` · `@tanstack/react-query 5.108.4` · Vitest `4.1.2` |
| Static Gate Parity | `FE-037` score `100/100` (`0` contrast violations on Tailwind `4.3.5`, `701/701` CLI tests) |
| Verified Route Coverage | `247/247` Next.js LIVE routes (`61dae8972`) |

## How do settlement coercion and cross-branch invoice redaction work in UI? {#fe-ux-behavior}

| Surface Component | Runtime Guard & Behavior (`61dae8972`) | Fail-Closed Outcome |
| --- | --- | --- |
| `BookingSettlementModePanel` | Reads active `Finance.Enabled` & `CatalogPricing.Enabled` capabilities {good:Auto-coerced} | Disables `NativeFinance` radio option when `Finance` is inactive |
| `FinanceInvoiceLinesPanel` | Renders `line.isRedacted` row with `finance.otherBranchesRestricted` {good:Reconciled} | Displays `VisibleSum + Redacted == TotalAmount` footer (`dir="ltr"`) |
| `CatalogScopeSelectors` | Evaluates `showBranches`, `showSites`, `showDepartments` flags {good:Zero leaks} | Returns `null` when caller holds zero sub-scope permissions |
| `ApiService` + `SignalRProvider` | Clears `sessionStorage` `tenant_context` on `403` {good:Session isolated} | Emits `notifyTenantContextRejected()` and re-aligns SignalR hub |

@callout level=note title="Why FE-037 allows Tailwind CSS 4.3.5 arbitrary alpha and checks fractional steps"
`SCRIPE-Frontend` ships Tailwind CSS `4.3.5`, where `bg-nx-surface/80`, `h-8.5` (`.25` step), and `backdrop-blur-xs` are native v4 syntax. `SCRIPE-Dev-Tools` (`74e3623`) removed v3 false-positive bans while preserving the unbacked Light-mode `text-white` guard and flagging v3-removed `*-opacity-*` and non-quarter-step utilities (`04ec676`).[](source:cli_fe037)

## How are Tenant Context Resets and SignalR Hubs kept synchronized? {#fe-reset-sequence}

@sequence id=fe-seq-reset title="403 Tenant Rejection Reset & SignalR Resynchronization"
| actor api | ApiService Interceptor | security | source:fe_api_403 |
| actor bus | TenantContextReset Bus | frontend | source:fe_reset_bus |
| actor sig | SignalRProvider | messagebus | source:fe_signalr |
| actor vm | Finance & Pricing Caches | frontend | source:fe_fin_keys |
| api | bus | 403 TENANT_ISOLATION_VIOLATION -> clear context | security |
| bus | sig | notifyTenantContextRejected() | emphasis |
| sig | vm | Reconcile useActiveTenantIdSafe & keys | default |
| vm | api | Retry under valid tenantScope (OSEC-15) | return |

- [ ] Prefix every `CatalogPricing` and `Finance` query key with `tenantScope` (`useActiveTenantIdSafe`).[](source:fe_cat_keys)
- [ ] Gate optional `SportsCore` athlete controls in CRM behind `resolveNavigationFeatureAvailability`.[](source:fe_cap_util)
- [ ] Run `scripe arch-check --target frontend` before opening PRs touching Nexus tokens or MVVM boundaries.
