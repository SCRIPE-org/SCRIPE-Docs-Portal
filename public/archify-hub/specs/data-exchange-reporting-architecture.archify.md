# How does SCRIPE unify Data Exchange, Branded Reporting, and Document Generation without circularity? {#data-exchange-reporting-architecture}

SCRIPE routes all spreadsheets, reports, and transactional PDFs through one 3-slice `DataTransfer` module and a stateless `Core.Infrastructure` engine, eliminating **third-party library sprawl across all 21 backend modules**.[](source:adr_049)

- Business modules expose `IEntityDataExchangeProvider` and `IReportDatasetProvider` in `Infrastructure` (`BE-049`) with zero `QuestPDF`, `ClosedXML`, `CsvHelper`, `OpenXml`, or `SkiaSharp` references (`BE-046`).[](source:arch_rules)
- Request-side `IDocumentGenerationService` stays strictly separate from provider-side `IReportDatasetProvider`, preventing DI cycles and executing report queries under normal tenant DB-RLS.[](source:dt_egm)
- `DocumentBrandContextResolver` enforces WCAG `>= 4.5:1` contrast, internal SSRF-safe logos, and leak-free `TenantWhiteLabel` suppression aligned with `NexusDocumentPalette` and `globals.css`.[](source:brand_ctx)
- `SpreadsheetStreamEngine` preserves clean international phone strings in `.xlsx` via `QuotePrefix`, while `ScripeCsvWriter` and `file-download.ts` neutralize formula triggers on `.csv` and `.tsv`.[](source:csv_guard)

@answer scope="ADR-049 · 3-Slice DataTransfer · Core Documents · FE-038"
@meta locale=en style=editorial quality_profile=showcase
@source adr_049 title="ADR-049: Unified Data Exchange, Reporting & Document Generation" url=https://docs.scripe.org/adr/ADR-049
@source dt_egm title="DataTransfer Module Blueprint (EGM.md)" url=https://docs.scripe.org/backend/datatransfer-egm
@source doc_contracts title="Core.Application.Documents & IDocumentGenerationService" url=https://docs.scripe.org/backend/core-documents
@source brand_ctx title="DocumentBrandContextResolver & NexusDocumentPalette" url=https://docs.scripe.org/backend/document-branding
@source csv_guard title="SpreadsheetStreamEngine.OpenXmlStyles & CsvFormulaGuard" url=https://docs.scripe.org/security/csv-phone-distinction
@source fe_dl title="SCRIPE-Frontend @core/ui/data-exchange & file-download.ts" url=https://docs.scripe.org/frontend/data-exchange-downloads
@source arch_rules title="scripe arch-check BE-046..BE-049 & FE-038 Catalog" url=https://docs.scripe.org/cli/arch-check-rules

## How do the three DataTransfer slices and Core render engine connect? {#three-slice-topology}

@architecture id=dx-reporting-arch title="Three-Slice DataTransfer Ownership, Stateless Core Engine & Frontend Convergence"
| fe_dialog | ReportExportDialog & Trigger | frontend | source:fe_dl |
| fe_dl_util | file-download.ts (BOM CSV) | frontend | source:fe_dl |
| api_ctrl | Reports & DataTransfer API | backend | source:adr_049 |
| dt_exchange | DataExchange Slice | backend | source:dt_egm |
| dt_report | Reporting Slice | backend | source:dt_egm |
| dt_docgen | TransactionalDoc Service | backend | source:doc_contracts |
| dt_gov | Governance & Job Workers | backend | source:dt_egm |
| mod_prov | Module Providers (Infra) | backend | source:arch_rules |
| core_eng | Core IDocumentRenderEngine | backend | source:doc_contracts |
| dt_db | datatransfer Schema (6 RLS) | database | source:dt_egm |
| fe_dialog > api_ctrl | POST /reports & /data-transfer | emphasis |
| fe_dialog > fe_dl_util | downloadBlobFile | |
| api_ctrl > dt_exchange | Exchange CQRS | |
| api_ctrl > dt_report | Report CQRS | |
| mod_prov > dt_docgen | IDocumentGenerationService | emphasis |
| dt_report > mod_prov | IReportDatasetProvider (RLS) | security |
| dt_exchange > mod_prov | IEntityDataExchangeProvider | |
| dt_report > dt_gov | Async Spillover & Guards | dashed |
| dt_exchange > dt_gov | 250-Row Chunks & Cleanup | dashed |
| dt_report > core_eng | RenderReportAsync | emphasis |
| dt_docgen > core_eng | RenderTransactionalAsync | emphasis |
| dt_exchange > core_eng | RenderStyledSpreadsheet | |
| dt_gov > dt_db | Elevation for Ledger Only | security |

@steps id=dx-topology-steps
| st_fe | ReportExportDialog & Trigger | Renders format, locale, and orientation controls using `@core/ui/*` and polls async `202` jobs via `useReportExport`. | dx-reporting-arch | fe_dialog |
| st_dl | file-download.ts (BOM CSV) | Centralizes `downloadBlobFile`, RFC 5987 `parseContentDispositionFilename`, and `buildCsvBlobWithBom` (`FE-038`). | dx-reporting-arch | fe_dl_util |
| st_rep | Reporting Slice | `ReportOrchestrator` resolves `IReportDatasetProvider` by key and never injects `IDocumentGenerationService`. | dx-reporting-arch | dt_report |
| st_doc | TransactionalDoc Service | `TransactionalDocumentOrchestrator` serves synchronous invoices and receipts with zero job or blob writes. | dx-reporting-arch | dt_docgen |
| st_prov | Module Providers (Infra) | Seven modules implement `IReportDatasetProvider` and five implement `IEntityDataExchangeProvider` inside `*.Infrastructure` (`BE-049`). | dx-reporting-arch | mod_prov |
| st_eng | Core IDocumentRenderEngine | `DocumentRenderEngine` encapsulates `QuestPDF`, `SkiaSharp`, `CsvHelper`, and `OpenXml` strictly inside `Core.Infrastructure` (`BE-046`). | dx-reporting-arch | core_eng |

Every `IIdempotentCommand` returning binary payloads sets `IsResponseCacheable => false` (`BE-047`), while controllers set `X-Content-Type-Options: nosniff` without inline `StringBuilder` CSV code (`BE-048`).[](source:arch_rules)

| Component | Owned Responsibility | Prohibited Coupling |
| --- | --- | --- |
| `Core.Application/Documents` {#comp-core-app} | `IDocumentGenerationService`, `IReportDatasetProvider`, `IDocumentRenderEngine` | No `{Name}.Contracts` assemblies (`BE-001`) |
| `Core.Infrastructure/Documents` {#comp-core-infra} | `QuestPdfDocumentRenderer`, `SkiaChartRenderer`, `ScripeCsvWriter`, `SpreadsheetStreamEngine` | Zero business module imports (`BE-046`) |
| `DataTransfer.Infrastructure` {#comp-dt-infra} | `DataExchangeOrchestrator`, `ReportOrchestrator`, `TransactionalDocumentOrchestrator`, `DocumentBrandContextResolver` | Zero peer `DbContext` references (`BE-008`) |
| `*.Infrastructure` Providers {#comp-mod-infra} | Module `IReportDatasetProvider` and `IEntityDataExchangeProvider` queries | Never placed in `*.Application` (`BE-049`) |

## How does a report request execute without DI cycles or RLS elevation leaks? {#report-execution-sequence}

@sequence id=report-gen-seq title="Synchronous vs. Queued Report Execution Under Normal Tenant DB-RLS"
| actor ui | ReportExportDialog | frontend |
| actor api | ReportsController | backend |
| actor orch | ReportOrchestrator | backend |
| actor prov | IReportDatasetProvider | backend |
| actor brand | BrandContextResolver | security |
| actor eng | IDocumentRenderEngine | backend |
| phase | 1. Authorized Request & Normal Tenant DB-RLS Dataset Query |
| ui | api | POST /api/v1/reports/generate | emphasis |
| api | orch | GenerateReportCommand (nosniff) | |
| orch | prov | BuildDatasetAsync (Normal Tenant RLS) | security |
| prov | orch | ReportDocumentModel (KPIs, Charts, Rows) | return |
| phase | 2. Tenant Branding Resolution & Stateless Rendering |
| orch | brand | ResolveAsync (Blob Logo + WCAG 4.5:1) | security |
| brand | orch | DocumentBrandContext | return |
| orch | eng | RenderReportAsync (PDF/XLSX/CSV/JSON) | emphasis |
| eng | api | GeneratedDocumentFile (or 202 Job) | return |
| api | ui | 200 File Stream -> downloadBlobFile | return |

@steps id=report-seq-steps
| rq_ui | ReportExportDialog | Dispatches `POST /api/v1/reports/generate` via `postBlobWithMeta` and displays active security scope badges. | report-gen-seq | ui |
| rq_api | ReportsController | Enforces `datatransfer.jobs.manage`, sets `FieldLevelSecurityKeys.SelfEnforced`, and returns `200` or `202`. | report-gen-seq | api |
| rq_prov | IReportDatasetProvider | Executes `AsNoTracking()` projections under the caller's normal DB-RLS session with zero elevation. | report-gen-seq | prov |
| rq_brand | BrandContextResolver | Resolves `ScripeDefault`, `CoBranded`, or `TenantWhiteLabel` from `Tenancy.Logo.Enabled` and `Tenancy.Branding.Enabled`. | report-gen-seq | brand |
| rq_eng | IDocumentRenderEngine | Renders QuestPDF + SkiaSharp charts, OpenXML multi-sheet workbooks, or UTF-8 BOM CSV/TSV streams. | report-gen-seq | eng |

`DataTransferExecutionGuard` uses `AsyncLocal` re-entrancy locks so recursive calls fail closed with `DataTransfer.ReentrancyBlocked`, and `ReportOrchestrator` elevates DB-RLS only when writing `"datatransfer"` job ledger rows.[](source:dt_egm)

## How are multi-tenant white-label branding and Nexus tokens reconciled? {#branding-and-tokens}

`DocumentBrandContextResolver` separates static deployment settings in `BrandingSettings` from runtime per-tenant document branding, while `SCRIPE-Frontend/DESIGN.md` and `.agents/rules/ui-components.md` now match `globals.css` and `NexusDocumentPalette`.[](source:brand_ctx)

| Branding Mode | Feature Flags | Visual & Footer Output |
| --- | --- | --- |
| `ScripeDefault` {#bm-default} | Both `Logo` and `Branding` off | `#0B0D10`, `#15181C`, `#1F242B`, `#C6FF00` fill with `#0B0D10` ink, `#4C6200` light accent, SCRIPE footer mark |
| `CoBranded` {#bm-cobrand} | `Tenancy.Logo.Enabled` only | Internal blob logo (`<= 2 MB`, magic-byte verified) + SCRIPE Nexus palette + `Powered by SCRIPE` footer |
| `TenantWhiteLabel` {#bm-whitelabel} | `Tenancy.Branding.Enabled` on | Tenant colors normalized to `>= 4.5:1` contrast, monogram fallback if no logo, zero SCRIPE marks or footers |

| Constitutional Item | Superseded Documentation | Canonical Live Truth |
| --- | --- | --- |
| Dark Surface Ladder {#cn-dark} | `#050506`, `#0D0D0E`, `#151719` | `#0B0D10`, `#15181C`, `#1F242B`, `#CFD4CD` light border, `#B4232A` destructive |
| Frontend Tailwind {#cn-tw} | Tailwind `3.4.17` | Tailwind `4.3.5` (`@theme inline` in `globals.css`, `FE-037` enforced) |
| Module & CLI Scale {#cn-scale} | `18` modules, `176`–`202` CLI commands | `21` backend modules, `204` registered `scripe-cli` commands |
| Cross-Module Contracts {#cn-contracts} | `{Name}.Contracts` projects, `.ToTable(..., "venue")` | `Core.Application/Abstractions/` & `Documents/` (`BE-001`), `HasDefaultSchema` (`BE-043`) |

## Why are phone numbers and CSV formulas handled differently across XLSX and CSV? {#phone-vs-csv}

@workflow id=formula-defense-flow title="Format-Aware CWE-1236 Formula Neutralization vs. Clean Phone Preservation"
| lane xlsx_lane | OpenXML XLSX Pipeline |
| lane csv_lane | Delimited CSV / TSV Pipeline |
| raw_val | Outbound Cell String | backend | xlsx_lane |
| phone_chk | Valid +Phone Pattern? | security | xlsx_lane |
| quote_pfx | Clean Text + QuotePrefix | backend | xlsx_lane |
| xlsx_neut | Neutralize + QuotePrefix | security | xlsx_lane |
| csv_val | Outbound CSV/TSV Cell | backend | csv_lane |
| csv_guard | Starts With Formula Char? | security | csv_lane |
| csv_apos | Prefix Leading Apostrophe | security | csv_lane |
| csv_plain | Emit UTF-8 BOM Quoted Cell | backend | csv_lane |
| raw_val > phone_chk | .xlsx | |
| phone_chk > quote_pfx | yes | emphasis |
| phone_chk > xlsx_neut | no | security |
| csv_val > csv_guard | .csv / .tsv | |
| csv_guard > csv_apos | yes | security |
| csv_guard > csv_plain | no | |

@steps id=formula-steps
| fm_phone | Valid +Phone Pattern? | `IsSafeInternationalPhone` matches `^\+[0-9][0-9 \-\.\(\)]{4,24}$` with zero embedded `=`, `@`, `\|`, `!`, `;`, `,`, or `+` after index `0`. | formula-defense-flow | phone_chk |
| fm_qp | Clean Text + QuotePrefix | `SpreadsheetStreamEngine.OpenXmlStyles` writes clean text with OpenXML `QuotePrefix = true` so Excel never mangles `+2010...` or shows `'`. | formula-defense-flow | quote_pfx |
| fm_csv | Starts With Formula Char? | `CsvFormulaGuard.Neutralize` and `neutralizeCsvFormulaValue` scan past whitespace and Unicode `Format` invisibles for `=`, `+`, `-`, `@`, `\t`, `\r`, `\n`. | formula-defense-flow | csv_guard |
| fm_apos | Prefix Leading Apostrophe | `ScripeCsvWriter` and `buildCsvBlobWithBom` prepend `'` on any formula trigger because plain RFC-4180 CSV has no `QuotePrefix` cell metadata. | formula-defense-flow | csv_apos |

## Which seven document classes and arch-check gates govern compliance? {#document-classes-and-gates}

All generated files map to one of seven `DocumentArtifactClass` values and five deterministic `scripe arch-check` rules (`BE-046`–`BE-049`, `FE-038`).[](source:arch_rules)

| `DocumentArtifactClass` | Primary Producer | Default Format & Policy |
| --- | --- | --- |
| `ExecutiveReport` & `OperationalReport` {#dc-reports} | `ReportOrchestrator` (`IReportDatasetProvider`) | Branded PDF (`QuestPDF` + `SkiaSharp` CVD chart) or multi-sheet XLSX |
| `TransactionalDocument` {#dc-tx} | `TransactionalDocumentOrchestrator` | Synchronous branded PDF invoice, receipt, payslip, statement, or certificate |
| `StructuredDataExport` / `ImportTemplate` / `RejectedWorkbook` {#dc-dx} | `DataExchangeOrchestrator` (`IEntityDataExchangeProvider`) | Streaming XLSX/CSV with `_scripe_meta`, bilingual guides, or `_ErrorCode` columns |
| `RawMachineData` {#dc-raw} | `ScripeCsvWriter` / `DocumentRenderEngine` | UTF-8 BOM CSV, TSV, or FLS-redacted JSON |

- [ ] Verify zero 3rd-party document libraries (`QuestPDF`, `ClosedXML`, `CsvHelper`, `DocumentFormat.OpenXml`, `SkiaSharp`) in `SCRIPE-Backend/src/Modules/*` (`BE-046`).
- [ ] Verify `IsResponseCacheable => false` on all binary/report `IIdempotentCommand` records (`BE-047`) and zero controller-inline CSV/PDF rendering (`BE-048`).
- [ ] Verify all `IEntityDataExchangeProvider` and `IReportDatasetProvider` implementations live in `*.Infrastructure` (`BE-049`).
- [ ] Verify zero `window.open` API downloads, module `fetch()`, duplicate `URL.createObjectURL`, or `.xls` SpreadsheetML builders in `SCRIPE-Frontend/src/` (`FE-038`).
- [ ] Verify `check-render-output.mjs` exits `0` and `scripe build docs` compiles `/archify` with zero errors.
