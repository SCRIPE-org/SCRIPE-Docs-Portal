import { registerPage } from "../../../repositories/DocsRepository";
import type { DocSection } from "../../../../domain/entities/DocSection";

/**
 * SCRIPE Studio — Catalog Sync page (/catalog) and Engine API.
 * All prose lives in locales/pages/dev-tools/*.ts under devTools.studio.catalog.*
 */
const sections: DocSection[] = [
  {
    type: "paragraph",
    contentKey: "devTools.studio.catalog.intro",
  },
  {
    type: "flowchart",
    direction: "horizontal",
    nodes: [
      { id: "discover", labelKey: "devTools.studio.catalog.nDiscover", type: "primary" },
      { id: "diff", labelKey: "devTools.studio.catalog.nDiff", type: "info" },
      { id: "review", labelKey: "devTools.studio.catalog.nReview", type: "warning" },
      { id: "sync", labelKey: "devTools.studio.catalog.nSync", type: "success" },
    ],
    connections: [
      { from: "discover", to: "diff", labelKey: "devTools.studio.catalog.eCompare" },
      { from: "diff", to: "review", labelKey: "devTools.studio.catalog.eFilter" },
      { from: "review", to: "sync", labelKey: "devTools.studio.catalog.eApply" },
    ],
  },
  {
    type: "heading",
    level: 2,
    titleKey: "devTools.studio.catalog.hControls",
    id: "controls",
  },
  {
    type: "table",
    headers: ["devTools.studio.catalog.thControl", "devTools.studio.catalog.thBehavior"],
    rows: [
      ["devTools.studio.catalog.cEnv", "devTools.studio.catalog.cEnvD"],
      ["devTools.studio.catalog.cDomains", "devTools.studio.catalog.cDomainsD"],
      ["devTools.studio.catalog.cFilter", "devTools.studio.catalog.cFilterD"],
      ["devTools.studio.catalog.cPrune", "devTools.studio.catalog.cPruneD"],
      ["devTools.studio.catalog.cDryRun", "devTools.studio.catalog.cDryRunD"],
    ],
  },
  {
    type: "heading",
    level: 2,
    titleKey: "devTools.studio.catalog.hApi",
    id: "engine-api",
  },
  {
    type: "table",
    headers: [
      "devTools.studio.catalog.thMethod",
      "devTools.studio.catalog.thPath",
      "devTools.studio.catalog.thBehavior",
    ],
    rows: [
      ["GET", "/api/catalog/discover", "devTools.studio.catalog.aDiscover"],
      ["GET", "/api/catalog/diff?env=development", "devTools.studio.catalog.aDiff"],
      ["POST", "/api/catalog/sync", "devTools.studio.catalog.aSync"],
    ],
  },
  {
    type: "code",
    language: "bash",
    filename: "Equivalent CLI Commands",
    code: `$ scripe catalog discover\n$ scripe catalog diff -e development --fail-on-drift\n$ scripe catalog sync -e development --dry-run\n$ scripe catalog sync -e development --confirm`,
  },
  {
    type: "info",
    variant: "warning",
    titleKey: "devTools.studio.catalog.warnTitle",
    contentKey: "devTools.studio.catalog.warnBody",
  },
];

registerPage({
  slug: "dev-tools/studio/catalog",
  titleKey: "devTools.studio.catalog.title",
  descriptionKey: "devTools.studio.catalog.description",
  category: "dev-tools",
  order: 22,
  sections,
  relatedSlugs: [
    "dev-tools/studio/database",
    "dev-tools/studio/overview",
    "dev-tools/cli/scaffolding-blueprint",
  ],
  lastUpdated: "2026-12-16",
});
