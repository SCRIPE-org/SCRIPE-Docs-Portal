# Are SCRIPE Tables AI-Slop or Broken UX, and How Should We Rebuild Them? {#table-ux-audit}

The Relay vNext palette (`#C6FF00`, `#0D0D0E`, `#F7F8F5`) passes brand anti-slop checks with `0` legacy purple/glow hits in `impeccable detect`, but SCRIPE-Frontend's table layer scores poorly across usability (`23/40` Nielsen) and craft (`5.4/10`) due to 4 fragmented table strata and heavy layout chrome.[](source:tanstack-wrapper)

- Desktop pages burn `493px`–`1410px` of vertical chrome above Row 1, while mobile (`390x844`) shows `0` full records above the `844px` fold.[](source:crud-orchestrator)
- Live `1440px` captures reveal clipped `Source` (`S...`) on `/crm/leads` and clipped leading Owner names (`...med El-Shenawy`) in Arabic RTL on `/crm/opportunities`.[](source:tanstack-wrapper)
- `globals.css` runs `tbody tr` fade-up staggers (`2160–2196`) and paints `box-shadow` glows on row hover (`3287–3301`), while `TanStackCrudTable` overrides user `"none"` hover settings.[](source:globals-stagger)
- Left-aligned currency figures (`EGP 450,000`, `$0`), detached pagination boxes, and `9px`–`10px` micro-badges (`78` on `/audit`, `40` on `/analytics`) degrade tabular scanning.[](source:core-table)

@answer scope="SCRIPE-Frontend · 4 Table Strata · 12 Live Captures · 5-Persona Audit"
@meta locale=en
@source design-contract title="Relay vNext Section 14 Tables Spec" path=SCRIPE-Frontend/DESIGN.md lines=1:80
@source core-table title="Core UI Table Primitive" path=SCRIPE-Frontend/src/core/ui/table.tsx lines=110:180
@source tanstack-wrapper title="TanStackCrudTable Engine Wrapper & Chrome" path=SCRIPE-Frontend/src/core/crud/table/TanStackCrudTable.tsx lines=935:972
@source crud-orchestrator title="GenericCrudView Page Stack" path=SCRIPE-Frontend/src/core/crud/components/generic-crud-view.tsx lines=1:90
@source globals-stagger title="Global Table Stagger Keyframes" path=SCRIPE-Frontend/src/app/globals.css lines=2160:2196
@source globals-hover title="Global Row Hover Glow Rules" path=SCRIPE-Frontend/src/app/globals.css lines=3287:3301

## How are SCRIPE-Frontend tables fragmented today? {#table-strata-architecture}

@architecture id=table-strata-flow title="Current 4-stratum table fragmentation vs unified Relay Precision Ledger"
| role frontend | Visual Consumers & Pages |
| role backend | Table Primitives & Engines |
| role security | Layout & Anti-Slop Defects |
| raw_html | 66 Raw HTML `<table>` Sites | frontend |
| bespoke_ui | 60 `@core/ui/table` Direct Views | frontend | source:core-table |
| crud_view | 89 `GenericCrudView` Pages | frontend | source:crud-orchestrator |
| tanstack | `TanStackCrudTable` (1,500L) | backend | source:tanstack-wrapper |
| css_global | `globals.css` Stagger & Glow | backend | source:globals-stagger |
| defects | Clipping / `493px` Pushdown / Align | security | source:globals-hover |
| target | Unified Relay Precision Ledger | backend |
| crud_view > tanstack | 7 stacked header bands |
| tanstack > defects | orphan Columns + gradient fades | emphasis |
| bespoke_ui > defects | static thead + 10px badges |
| raw_html > defects | no RTL / no sort / no mobile | security |
| css_global > defects | tr stagger + hover box-shadow | security |
| tanstack > target | Approach A consolidation | dashed |
| bespoke_ui > target | adopt DataLedger / sticky | dashed |
| raw_html > target | ban raw <table> bypasses | dashed |

@steps id=strata-flow-steps
| step-crud | `GenericCrudView` (89 pages) | Stacks header, tabs, quick-strip, tip banner, search, view switcher, and orphaned `Columns` button before `TanStackCrudTable`. | table-strata-flow | crud_view |
| step-tanstack | `TanStackCrudTable` (7 direct) | Wraps tables in bordered container + padding moat + gradient scroll masks + detached pagination card below. | table-strata-flow | tanstack |
| step-bespoke | `@core/ui/table` (60 direct) | Renders cleaner 1px frames (`Parties`, `AuditLog`, `MatrixTable`) but drops sticky headers and re-invents pagination/filters per module. | table-strata-flow | bespoke_ui |
| step-raw | Raw `<table>` (66 sites) | Bypasses `@core/ui/table` and `EmptyState` inside analytics/billing widgets (`TenantTableSection` buried at `y=1266px`). | table-strata-flow | raw_html |
| step-css | `globals.css` Leakage | Applies `nxFadeUp` row stagger and `tr:hover` glow shadows across all four strata simultaneously. | table-strata-flow | css_global |

## What do static linters and live 1440px/390px captures prove? {#measured-evidence}

Real browser geometry across 12 live routes (`1440x900` Light/Dark/RTL and `390x844` Mobile) shows where design tokens hold and where table UI fails operators.

```mermaid title="Non-test table pattern usage across SCRIPE-Frontend TSX files"
xychart-beta horizontal
  x-axis ["GenericCrudView", "Raw <table>", "@core/ui/table", "GenericTable aliases", "TanStackCrudTable direct"]
  y-axis "TSX occurrences" 0 --> 95
  bar "Non-test hits" [89, 66, 60, 8, 7]
```

| Lens / Metric | Score / Value | Verdict |
|---|---|---|
| `impeccable detect` (Palette Slop) | `0` hits (`[]`) | Relay colors clean {good:No Purple Slop} |
| `tasteskill lint --app` (6 Table Files) | `4 FAIL, 18 WARN` | Gradient fades & shadows {bad:Structural Slop} |
| `/senior-qa` QA Audit | `61 / 100` | LTR/RTL clip & mobile {bad:P1 Defects} |
| `/ux-audit` Nielsen Heuristics | `23 / 40 (57.5%)` | Low scan & efficiency {caution:Grade C-} |
| `/design-taste-frontend` + `/unslop` | `5.4 / 10` | Stagger, hover glow, left-align {caution:Needs Rework} |
| `/ui-ux-designer` Cognitive Load | `10 / 24 (42%)` | Too many header bands & pills {bad:Chrome Heavy} |

| Live Route Captured | `tableTopY` / Rows | Operator Impact |
|---|---|---|
| `/crm/leads` (Light `1440px`) | `497px` / `5` rows | `Source` clipped `S...`; `10px` SAR hints {bad:4.0 / 10} |
| `/crm/opportunities` (Mobile `390px`) | `~710px` / `6` cards | Zero full records above `844px` fold {bad:3.0 / 10} |
| `/analytics` (Raw `<table>`) | `1266px` / `7` rows | Buried under charts; `EG EG` dup; no sort {bad:4.5 / 10} |
| `/crm/opportunities` (Light/Dark `1440px`) | `493px` / `6` rows | Orphan `Columns` row; left-aligned `EGP` {caution:5.5 / 10} |
| `/crm/opportunities` (Arabic RTL `1440px`) | `493px` / `6` rows | Owner clipped `...med El-Shenawy` {caution:5.5 / 10} |
| `/party-kernel/parties` (`@core/ui/table`) | `415px` / `20` rows | Crisp 1px frame, but `36` `10px` pills & static thead {caution:6.5 / 10} |
| `/audit` (Dark `1440px`) | `578px` / `20` rows | Crisp timestamps, but `78` `<11px` nodes (`9px` badge) {caution:6.0 / 10} |

## Should we delete all tables and rebuild, or consolidate on Relay Precision Ledger? {#redesign-comparison}

Three candidate execution tracks balance UI transformation against regression risk across 220+ live table touchpoints.

| Dimension | Option A: Relay Precision Ledger | Option B: Ground-Up `<ScripeDataGrid>` |
|---|---|---|
| Chrome & Fold Target | Merge toolbar + footer (`<= 240px`) {good:HighROI} | Composable grid + `j/k` shortcuts + resizer {good:Max Craft} |
| Stratum Convergence | Refactors `@core/ui/table` + `TanStackCrudTable`, migrates 66 raw tables {good:Unified} | Deletes `TanStackCrudTable` & `table.tsx` completely {caution:Full Rewrite} |
| E2E, FLS & CustomFields Risk | Low risk; preserves 89 `GenericCrudView` contracts {good:Safe} | High risk across selectors & FLS redaction {bad:High Churn} |
| Estimated Effort | `~2–3` weeks phased | `~6–8` weeks rewrite |

| Dimension | Option C: Minimal Tactical Unslop | Status Quo (Do Nothing) |
|---|---|---|
| Fixes Stagger, Glow & `text-end` Currency | Yes (`globals.css` + column align) {good:Quick} | Retains shimmer/stagger & left-aligned `EGP` {bad:Fails §14} |
| Fixes `493px` Header Stack & Mobile Fold | No (`493px` & `0` mobile cards remain) {bad:Unresolved} | Permanent vertical chrome tax {bad:Fails UX} |
| Eliminates 66 Raw `<table>` Bypasses | No (4-stratum drift stays) {bad:Fragmented} | Continues module inconsistency {bad:Drift} |

## What decision gates implementation? {#decision-gate}

@callout id=table-redesign-gate level=open-question title="Select target redesign architecture before editing SCRIPE-Frontend"
No `SCRIPE-Frontend` source files were altered in this audit. Confirm the chosen redesign scope before generating component primitives and E2E visual regression checks.

- [ ] Choose Approach A (`Relay Precision Ledger` consolidation), Approach B (Ground-Up `<ScripeDataGrid>` replacement), or Approach C (Minimal CSS/alignment unslop).
- [ ] Confirm mobile `< 768px` format: compact 2-line ledger rows (title + right metric/badge) vs current multi-line key-value cards.
- [ ] Approve enforcing numeric/currency `text-end` + `tabular-nums` alignment on headers and cells together.
- [ ] Approve adding `arch-check` (`FE-035`) warning/block on raw HTML `<table>` tags in `SCRIPE-Frontend/src/`.
