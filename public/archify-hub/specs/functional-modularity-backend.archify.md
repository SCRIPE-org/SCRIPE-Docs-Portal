# How do .NET 10, Core Ports, and Line Scope harden modular boundaries? {#functional-modularity-backend}

`SCRIPE-Backend` (`420db516f`) decouples `Venue`, `CatalogPricing`, `Finance`, `Academy`, `SportsCore`, and `OrganizationCore` through `Core` capability contracts, line-level scope PDPs, and `380` tenant RLS policies.[](source:mod_reg)

- `ICommercialCapabilityResolver` and `IPersonnelDirectoryReader` decouple domain hosts so split deployments register only present module adapters without falling back to cross-module DB joins.[](source:cap_res)
- `ConfirmReservationCommandHandler` commits CAS hold conversion, optional `PriceSnapshot` binding, `Outbox` commitment events (`CommercialCommitmentPayloadProjector`), and post-commit quota confirmation.[](source:venue_persist)
- `Finance` enforces branch/site/department authorization per `CustomerInvoiceLine`, `PaymentAllocationLine`, and `PaymentRefundLine` (`FinanceOperationalScopeGuard`) and redacts consolidated summaries safely.[](source:fin_lines)
- `OrganizationCore` (`6` controllers, `32` endpoints, `335/335` passing tests) hardens hierarchy temporal bounds and replaces wildcard branch resolution with fail-closed `branches.scope-override`.[](source:org_branch_ctrl)

@answer scope="SCRIPE-Backend 420db516f (ADR-047 + ADR-048)"
@meta locale=en style=editorial quality_profile=showcase
@source adr_047 title="ADR-047 Commercial Settlement Composability" path=docs/adr/ADR-047-functional-modularity-commercial-settlement-and-capability-composability.md
@source adr_048 title="ADR-048 Line Scope, OrgCore & RLS Placement" path=docs/adr/ADR-048-line-level-financial-scope-organization-core-enforcement-and-rls-placement.md
@source cap_res title="CommercialCapabilityResolver" path=SCRIPE-Backend/src/Core/Core.Application/Services/CommercialCapabilityResolver.cs
@source comp_pers title="CompositePersonnelDirectoryReader" path=SCRIPE-Backend/src/Core/Core.Application/Services/CompositePersonnelDirectoryReader.cs
@source payload_proj title="CommercialCommitmentPayloadProjector" path=SCRIPE-Backend/src/Core/Core.Application/Events/CommercialCommitmentPayloadProjector.cs
@source mod_reg title="Host ModuleRegistration Split-Host Guards" path=SCRIPE-Backend/src/Host/API/Extensions/ModuleRegistration.cs
@source venue_comm title="ConfirmReservation Commercial Plan" path=SCRIPE-Backend/src/Modules/Venue/Venue.Application/Commands/Booking/ConfirmReservationCommandHandler.Commercial.cs
@source venue_persist title="ConfirmReservation Hold & Snapshot TX" path=SCRIPE-Backend/src/Modules/Venue/Venue.Application/Commands/Booking/ConfirmReservationCommandHandler.Persistence.cs
@source snap_cap title="PriceSnapshotCaptureService" path=SCRIPE-Backend/src/Modules/CatalogPricing/CatalogPricing.Application/Services/PriceSnapshotCaptureService.cs
@source fin_lines title="IssueCustomerInvoiceCommandHandler Lines" path=SCRIPE-Backend/src/Modules/Finance/Finance.Application/Commands/IssueCustomerInvoiceCommandHandler.Lines.cs
@source fin_alloc title="AllocatePaymentCommandHandler Replay & Lines" path=SCRIPE-Backend/src/Modules/Finance/Finance.Application/Commands/AllocatePaymentCommandHandler.Replay.cs
@source fin_query title="GetCustomerInvoiceById & Redacted Totals" path=SCRIPE-Backend/src/Modules/Finance/Finance.Application/Queries/FinanceQueryHandlers.cs
@source fin_mapper title="FinanceQueryMapper Synthetic Redacted Line" path=SCRIPE-Backend/src/Modules/Finance/Finance.Application/Queries/FinanceQueryMapper.cs
@source fin_scope title="FinanceOperationalScopeGuard" path=SCRIPE-Backend/src/Modules/Finance/Finance.Application/Authorization/FinanceOperationalScopeGuard.cs
@source branch_res title="OperationalScopeAccessResolver Branch" path=SCRIPE-Backend/src/Modules/Identity/Identity.Infrastructure/Services/OperationalScopeAccessResolver.Branch.cs
@source org_branch_ctrl title="OrganizationCore BranchesController" path=SCRIPE-Backend/src/Host/API/Controllers/OrganizationCore/BranchesController.cs
@source rls_fin title="RlsPolicyRegistry Commercial & Finance" path=SCRIPE-Backend/src/Core/Core.Infrastructure/RowLevelSecurity/RlsPolicyRegistry.CommercialAndFinance.cs

## How do Core contracts orchestrate settlement without cross-module FKs? {#be-core-contracts}

@architecture id=be-mod-arch title="Core Commercial & Personnel Port Architecture"
| host_di | Host ModuleRegistration | security | source:mod_reg |
| core_cap | ICommercialCapabilityResolver | backend | source:cap_res |
| core_people | CompositePersonnelDirectoryReader | backend | source:comp_pers |
| core_outbox | CommercialCommitment Events | messagebus | source:payload_proj |
| mod_venue | Venue ConfirmReservation | backend | source:venue_comm |
| mod_pricing | CatalogPricing Snapshots | backend | source:snap_cap |
| mod_fin | Finance Line Ledger | database | source:fin_lines |
| host_di > core_cap | active flags | security |
| host_di > core_people | module readers | default |
| mod_venue > core_cap | T06 mode | emphasis |
| mod_venue > mod_pricing | capture quote | default |
| mod_venue > core_outbox | commit Outbox | emphasis |
| core_outbox > mod_fin | async invoice | dashed |

@steps id=be-mod-steps
| be_st_di | Host ModuleRegistration | Validates required module pairings (`CatalogPricing`, `Finance`, `Venue`, `SportsCore`) at startup so missing assemblies fail cleanly or remain disabled. | be-mod-arch | host_di |
| be_st_cap | ICommercialCapabilityResolver | Evaluates DI registrations alongside live Edition flags before allowing `PriceQuoteId` or `NativeFinance`. | be-mod-arch | core_cap |
| be_st_people | CompositePersonnelDirectoryReader | Aggregates Identity users, active staff records, and SportsCore coaches behind `IPersonnelDirectoryReader` (`Core`). | be-mod-arch | core_people |
| be_st_outbox | CommercialCommitment Events | `CommercialCommitmentPayloadProjector` projects reservation totals, currency, and settlement provenance without coupling Finance types into Venue. | be-mod-arch | core_outbox |
| be_st_venue | Venue ConfirmReservation | Linearizes hold conversion (`Active -> Converted`), reservation status (`Held -> Confirmed`), and commercial binding atomically. | be-mod-arch | mod_venue |
| be_st_price | CatalogPricing Snapshots | `PriceSnapshotCaptureService` enforces `CatalogPricing.Enabled`, verifies `IEntityTypeRegistry`, and replays `CaptureIdempotencyKey` safely. | be-mod-arch | mod_pricing |
| be_st_fin | Finance Line Ledger | Consumes snapshot provenance as immutable scalar UUIDs (`PriceSnapshotId`, `PriceSnapshotLineId`) inside `finance.*`. | be-mod-arch | mod_fin |

@facts id=be-mod-facts
| Linked Native Sequence | `commercial-settlement-redacted-sequence.html` (`ConfirmReservation` + Consolidated Invoice Redaction) |
| Linked Native Schema ERD | `finance-line-scope-rls-erd.html` (`CatalogPricing` & `Finance` line-level persistence) |
| OrganizationCore Surface | `6` controllers, `32` HTTP endpoints, `19` commands, `12` queries, `7` DB tables (`organizationcore` schema) |
| Verified Suite Counts | `OrganizationCore`: `335/335` · `AuthzGates`: `375/375` · `RlsPolicyRegistry`: `380` policies (`18` DbContexts) |

## How does Finance enforce line-level scope and redacted reconciliation? {#be-line-scope-redaction}

@sequence id=be-seq-redact title="Consolidated Multi-Branch Invoice Authorization & Redaction"
| actor ctrl | CustomerInvoicesController | security | source:fin_query |
| actor hdl | GetCustomerInvoiceById | backend | source:fin_query |
| actor pdp | FinanceOperationalScopeGuard | security | source:fin_scope |
| actor map | FinanceQueryMapper | backend | source:fin_mapper |
| ctrl | hdl | Dispatch GetCustomerInvoiceByIdQuery(id) | emphasis |
| hdl | pdp | Check header scope + HasTenantWideScopeAsync | security |
| pdp | hdl | Partition invoice lines into visible vs redacted | return |
| hdl | map | Map visible lines + build synthetic IsRedacted row | default |
| map | ctrl | 200 CustomerInvoiceResponse (exact TotalAmount) | return |

| Security Control | Mechanism in `420db516f` | Architectural Justification |
| --- | --- | --- |
| Line Attribution & Refunds | `CustomerInvoiceLine`, `PaymentAllocationLine`, `PaymentRefundLine` {good:Per-line scope} | Prevents cross-branch balance tampering via `ValidatePaymentMatchesLineScope` |
| Synthetic Consolidated Row | `FinanceQueryMapper.ToInvoice` emits `Id = "redacted"` {good:Zero math drift} | Keeps `VisibleSum + RedactedLinesAmount == TotalAmount` with null restricted coords |
| Fail-Closed Branch Scope | `OperationalScopeAccessResolver.Branch` drops wildcards {good:Zero-wildcard} | Requires explicit branch/site/department grants or `branches.scope-override` |
| Pure Tenant RLS | `RlsPolicyRegistry.CommercialAndFinance` checks `TenantId` {good:Multi-DB safe} | Lets consolidated rows evaluate in App PDP across PG, SQL Server, and Oracle |

@callout level=note title="Concurrency and Idempotency on Line Settlement"
`RecordedPayment` and `CustomerInvoice` increment `Version` concurrency tokens inside `AllocatePaymentCommandHandler.Replay`, catching `DbUpdateConcurrencyException` to deterministically replay matched `IdempotencyKey` requests or fail `409 Conflict`.[](source:fin_alloc)

## How are OrganizationCore topology and 3-DB RLS hardened? {#be-org-rls-workflow}

@workflow id=be-wf-org title="OrganizationCore & Security Hardening Pipeline (Slice O.1)"
| lane org_lane | OrganizationCore Topology |
| lane rls_lane | Identity & RLS Gate |
| wf_hier | LegalEntity to Team Tree | backend | org_lane |
| wf_backfill | Search Index Backfill | backend | org_lane |
| wf_ovr | branches.scope-override | security | rls_lane |
| wf_pdp | BranchResolver Fail-Closed | security | rls_lane |
| wf_rls3 | 380 Tenant RLS Policies | database | rls_lane |
| wf_hier > wf_backfill | index backfill | default |
| wf_backfill > wf_ovr | scope override | security |
| wf_ovr > wf_pdp | target scope | emphasis |
| wf_pdp > wf_rls3 | TenantId SQL | emphasis |

- [ ] Ensure `OrganizationCore` routes target `/api/v1/legal-entities`, `/api/v1/business-units`, `/api/v1/branches`, `/api/v1/sites`, `/api/v1/departments`, and `/api/v1/teams`.[](source:org_branch_ctrl)
- [ ] Run `scripe arch-check --target backend` and confirm `BE-021`, `BE-035`, `BE-036`, and `BE-043` report zero violations.
- [ ] Inspect `RlsPolicyRegistry.CommercialAndFinance.cs` whenever adding new line-level child tables in `CatalogPricing` or `Finance`.[](source:rls_fin)
