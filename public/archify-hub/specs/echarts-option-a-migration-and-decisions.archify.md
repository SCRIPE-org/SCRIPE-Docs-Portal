# Why did SCRIPE adopt Apache ECharts 6.1.0 (Canvas) as its primary 2D chart engine? {#echarts-option-a-migration-and-decisions}

SCRIPE selected **Option A: `echarts@6.1.0` (`echarts/core` tree-shaken, Canvas default)** as its single primary 2D visualization engine across `SCRIPE-1109 -> 1110 -> 1111`, while holding `echarts-gl@2.1.0`, `claygl`, and `plotly.js@4.3.1` out of production.[](source:fe_chart_wrapper)

- **Faster measured runtime**: `echarts@6.1.0` Canvas hit `165.8 ms` cold `W01` paint (`-22.5%` vs Recharts `214.0 ms`), `1.90 ms` linked selection DOM (`5.6x` faster than `10.65 ms`), and `47.8 ms` cold `8x1,000` points (`41%` faster than `80.7 ms`).
- **Smaller supply chain**: `3` transitive nodes, `0` install scripts, `0` copyleft licenses, and `4` bundled notices (`echarts/LICENSE`, `echarts/NOTICE`, `echarts/licenses/LICENSE-d3`, `zrender/LICENSE`), versus `40` nodes for Recharts and `222`–`224` for Plotly.
- **Safer RTL rendering**: Canvas avoids the ECharts SVG Arabic legend overlap found in `SCRIPE-1105` (`E06`) and carries `0` serious `axe-core@4.14.0` violations (versus Chart.js `role-img-alt` across all `4` modes).
- **Hard security holds**: `echarts-gl@2.1.0` (`3`-way license mismatch, `claygl` `license=null`, Node `v26` strict-ESM `8/10` fail) and `plotly.js@4.3.1` (`es5-ext` `postinstall`, `globalThis` crash) stay out of production.

@answer scope="SCRIPE-1107..1111 · Option A · Board 100"
@meta locale=en style=editorial quality_profile=showcase
@source fe_chart_wrapper title="SCRIPE-Frontend chart wrapper (f9ba17ace)" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/f9ba17ace/src/core/ui/chart.tsx
@source fe_widget_registry title="Tenant command-center widget registry (f9ba17ace)" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/f9ba17ace/src/modules/shared/home/presentation/components/tenant-command-center/tenantWidgetRegistry.ts
@source fe_activity_charts title="TenantActivityCharts live migration target (f9ba17ace)" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/f9ba17ace/src/modules/shared/home/presentation/components/tenant-command-center/TenantActivityCharts.tsx
@source fe_venue_demand title="VenueOverviewDemandChart migration target (f9ba17ace)" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/f9ba17ace/src/modules/venue/venue-overview/src/presentation/components/VenueOverviewDemandChart.tsx
@source fe_venue_donut title="VenueOverviewStatusDonut migration target (f9ba17ace)" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/f9ba17ace/src/modules/venue/venue-overview/src/presentation/components/VenueOverviewStatusDonut.tsx
@source fe_skeleton_poc title="Dev-only skeleton-poc route target (f9ba17ace)" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/f9ba17ace/src/routes/skeleton-poc/index.tsx
@source fe_vite_config title="Frontend Vite 8 chunk config (f9ba17ace)" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/f9ba17ace/vite.config.ts
@source be_overview_policy title="OverviewLayoutPolicyHelper allowlist (3542e537f)" url=https://github.com/SCRIPE-org/SCRIPE-Backend/blob/3542e537f/src/Modules/Identity/Identity.Application/Services/OverviewLayoutPolicyHelper.cs
@source be_csv_guard title="CsvFormulaGuard.Neutralize contract (3542e537f)" url=https://github.com/SCRIPE-org/SCRIPE-Backend/blob/3542e537f/src/Core/Core.Application/DataExchange/CsvFormulaGuard.cs

## How do pinned chart candidates compare on measured evidence? {#candidate-comparison}

Figures come from `SCRIPE-1104` (`E05-B`, Node `v26.12.1`, Vite `8.4.4`, `N=5` cold paint, `react` baseline `97.3 ms`), `SCRIPE-1105` (`E06` headless Chromium `axe-core@4.14.0`), and `SCRIPE-1106` (`E07` consumer audit). Physical screen readers (`NVDA`, `VoiceOver`, `TalkBack`), physical mobile GPUs, and self-hosted `Cairo Variable` WOFF2 widths remain unexecuted.

```mermaid title="Measured latency comparison in milliseconds (lower is better, SCRIPE-1104 E05-B)"
xychart-beta
  x-axis ["Cold W01 paint", "8x1k pts cold", "8x1k pts warm"]
  y-axis "ms" 0 --> 240
  bar "ECharts 6.1 Canvas" [165.8, 47.8, 32.7]
  bar "Recharts 3.11" [214.0, 80.7, 47.9]
  bar "Chart.js 4.6" [119.9, 41.3, 29.4]
```

| Candidate | Selective `W01–W07` bundle (raw / gz) | Transitive nodes & verdict |
| --- | --- | --- |
| `echarts@6.1.0` (Canvas) | `598.3 / 199.9 KiB` (`+66.4 KiB` gz vs Recharts lib-only) | `3` nodes, `4` notices {good:Selected} |
| `echarts@6.1.0` (SVG) | `606.0 / 203.6 KiB` | `3` nodes; P1 RTL legend overlap {bad:Do not default} |
| `recharts@3.11.3` (Incumbent) | `486.8 / 133.5 KiB` (w/ React `705.7 / 201.0 KiB`) | `40` nodes, `react-is` mismatch {caution:Retire after 1110} |
| `chart.js@4.6.1` + `react-chartjs-2@6.0.1` | `180.7 / 61.7 KiB` | `3` nodes; `0` consumers, `role-img-alt` {bad:Retire} |
| `plotly.js@4.3.1` (`core` / `dist-min`) | `1.26 MiB` 2D / `4.64 MiB` dist | `222`–`224` nodes, `es5-ext` script {bad:Disfavored hold} |
| `echarts-gl@2.1.0` + `claygl` | `907.4 / 275.9 KiB` (W08 SW WebGL) | 3-way license conflict, `claygl` `null` {bad:Security hold} |

| Security or runtime check | `echarts@6.1.0` (Canvas) | Status |
| --- | --- | --- |
| `W04`/`W06` 1:1 geometry error | `0.00000 px` | {good:Exact} |
| `W07` linked selection (10 clicks) | `1.90 ms` DOM, `disp=0` | {good:5.6x faster} |
| `axe-core@4.14.0` (4 modes) | `0` serious violations | {good:Pass} |
| Manual-maintainer provenance | `100pah`, `sigs=1`, `attest=false` | {caution:Owner accepts + 4 notices} |
| Arabic RTL negative ticks & DST | `-30 -> 30-`, `01:00+01 -> 01+01:00` | {caution:Requires `\u200E` + `<bdi>`} |

@callout id=bundle-math level=note title="Exact incremental bundle arithmetic"
Apples-to-apples lib-only comparison inside the existing React `19.3.1` app: `598.3 - 486.8 = +111.5 KiB` raw, `199.9 - 133.5 = +66.4 KiB` gz, `168.5 - 110.2 = +58.3 KiB` br. Separate Vite `8.4.4` chunking keeps this cost off initial load.[](source:fe_vite_config)

## How does the SCRIPE-1109 to 1111 migration execute cleanly? {#migration-sequence}

Delivery runs in three sequential frontend pull requests while preserving zero diffs on protected `layout/nexus/**` (`24` files) and `legacy-hub/**` (`6` files). `recharts`, `chart.js`, and `react-chartjs-2` stay installed until every active consumer finishes migrating.

@workflow id=echarts-delivery-flow title="Option A Migration Sequence: SCRIPE-1109 -> 1110 -> 1111"
| lane lane_prep | 1. Host & Guards |
| lane lane_swap | 2. Engine Migration |
| lane lane_polish | 3. Governed UX |
| step_1109 | SCRIPE-1109 Host & Guards | frontend | lane_prep | source:fe_widget_registry |
| step_sec | ChartStyle & CSV Guards | security | lane_prep | source:be_csv_guard |
| step_1110 | SCRIPE-1110 ECharts Swap | frontend | lane_swap | source:fe_chart_wrapper |
| step_retire | Retire Recharts & Chart.js | backend | lane_swap | source:fe_vite_config |
| step_1111 | SCRIPE-1111 BiDi & Semantics | frontend | lane_polish | source:fe_activity_charts |
| step_1109 > step_sec | Enforce allowlists | security |
| step_sec > step_1110 | Gate passed | emphasis |
| step_1110 > step_retire | 0 consumers left | |
| step_retire > step_1111 | Single 2D engine | emphasis |

@steps id=echarts-delivery-steps
| st_1109 | SCRIPE-1109 Host & Guards | Enforce `requiredPermission` and `requiredModule` on the `11` allowlisted backend widget IDs, wrap dashboard queries in `QueryUiStateFrame`, extract zero-dep `chart-palette.ts`, and gate `/skeleton-poc`. | echarts-delivery-flow | step_1109 |
| st_sec | ChartStyle & CSV Guards | Restrict `ChartStyle` `id`/`key` to `^[A-Za-z0-9_-]+$` and safe color allowlists, and add `csv-formula-guard.ts` matching `CsvFormulaGuard.Neutralize` while keeping finite negative numbers intact. | echarts-delivery-flow | step_sec |
| st_1110 | SCRIPE-1110 ECharts Swap | Add `echarts@6.1.0` (`echarts/core`, Canvas default, `4` notices in `THIRD_PARTY_NOTICES.md`) in its own Vite chunk and migrate all `15` live Recharts components plus `TenantActivityCharts` and `VenueOverview*` charts. | echarts-delivery-flow | step_1110 |
| st_retire | Retire Recharts & Chart.js | Remove `recharts`, `chart.js`, and `react-chartjs-2` (`0` remaining consumers) only after all `1110` tests pass; note Dependabot PR `#273` already merged `react-chartjs-2@^6.0.1` upstream. | echarts-delivery-flow | step_retire |
| st_1111 | SCRIPE-1111 BiDi & Semantics | Ship typed semantic builders (zero raw option blobs), Unicode `\u200E` and `<bdi dir="ltr">` BiDi isolation, Precision Neutral `--chart-4` Cyan/Teal calibration, and accessible HTML table fallbacks. | echarts-delivery-flow | step_1111 |

@facts id=scope-facts
| Live backend widget allowlist | `11` singleton IDs (`OverviewLayoutPolicyHelper.cs`)[](source:be_overview_policy) |
| Live Recharts targets | `15` active components (`18` importers minus `3` orphans) |
| Additional chart targets | `TenantActivityCharts`, `VenueOverviewDemandChart`, `VenueOverviewStatusDonut` |
| Bundled notices required | `4` (`echarts/LICENSE`, `NOTICE`, `LICENSE-d3`, `zrender/LICENSE`) |

## What are the 7 Founder decisions on Board 100? {#founder-decision-ledger}

All seven decisions govern Board `100` (`SCRIPE Dev`) only, excluding ICT (`Board 135`) and SCRIPE CONNECT (`Board 134`). Safe default postures stay active until the Founder overrides them.

| # | Decision area | Current status & safe default |
| --- | --- | --- |
| `1` | `SCRIPE-1109..1111` scope (`1A–1F`) | Option A approved; GL hold, `13` CAT IDs out, `11` singleton widgets, `Session 08` deferred {good:Active} |
| `2` | `SCRIPE-834` PR-2 (`15` deferred columns) | PR-1 merged (`Docs #34`, `FE #283`, `BE #262`); PR-2 held {caution:Decision pending} |
| `3` | `SCRIPE-835` residuals (`QA-835-01`, `07`, `05`) | `FE #284` merged; MFA wall stays fail-closed {caution:Pick 3A–3C} |
| `4` | `SCRIPE-837` / `838` disclosures (`RES-01`, `06`, `07`) | Release-pointer Shell rollback, PG-only restore, AT unexecuted {caution:Accept 4A–4C} |
| `5` | Jira `Done` closures (`14` ready tickets) | Hard stop at `Code Review` / `Design Review` {caution:0 auto-Done} |
| `6` | New Board `100` gap tickets (`M-1..M-11`) | `M-12` closed, `M-3` fixing now; others proposed {caution:Confirm list} |
| `7` | Root `SCRIPE` submodule bump & `.gitmodules` | Wait for active batch before pointer bump {caution:Confirm timing} |

## Which binding safeguards stay enforced during delivery? {#binding-safeguards}

- [ ] Keep `echarts-gl@2.1.0`, `claygl`, and `plotly.js@4.3.1` excluded until legal, license, and strict-ESM gaps close.
- [ ] Default ECharts to **Canvas**; never ship SVG mode with overlapping Arabic legends.
- [ ] Isolate negative ticks, hex colors, and DST timestamps (`01:00+01`) with Unicode `\u200E` in Canvas and `<bdi dir="ltr">` in HTML tables and tooltips.
- [ ] Enforce `ChartStyle` regex allowlists and `csv-formula-guard.ts` before accepting dynamic tenant series or exports.
- [ ] Keep `layout/nexus/**` (`24` files) and `legacy-hub/**` (`6` files) untouched across every pull request.
- [ ] Re-verify Arabic legend and tick widths under self-hosted `Cairo Variable` WOFF2 before claiming WCAG 2.2 AA readiness.
