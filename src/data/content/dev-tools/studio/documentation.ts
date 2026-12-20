import { registerPage } from "../../../repositories/DocsRepository";
import type { DocSection } from "../../../../domain/entities/DocSection";

/**
 * SCRIPE Studio — Documentation Hub page (/documentation) and Engine API.
 * All prose lives in locales/pages/dev-tools/*.ts under devTools.studio.documentation.*
 */
const sections: DocSection[] = [
  {
    type: "paragraph",
    contentKey: "devTools.studio.documentation.intro",
  },
  {
    type: "flowchart",
    direction: "horizontal",
    nodes: [
      { id: "portal", labelKey: "devTools.studio.documentation.nPortal", type: "primary" },
      { id: "sync", labelKey: "devTools.studio.documentation.nSync", type: "info" },
      { id: "health", labelKey: "devTools.studio.documentation.nHealth", type: "warning" },
      { id: "export", labelKey: "devTools.studio.documentation.nExport", type: "success" },
    ],
    connections: [
      { from: "portal", to: "sync", labelKey: "devTools.studio.documentation.eCompile" },
      { from: "sync", to: "health", labelKey: "devTools.studio.documentation.eScore" },
      { from: "health", to: "export", labelKey: "devTools.studio.documentation.eBundle" },
    ],
  },
  {
    type: "heading",
    level: 2,
    titleKey: "devTools.studio.documentation.hTabs",
    id: "tabs-and-controls",
  },
  {
    type: "table",
    headers: [
      "devTools.studio.documentation.thControl",
      "devTools.studio.documentation.thBehavior",
    ],
    rows: [
      ["devTools.studio.documentation.tOverview", "devTools.studio.documentation.tOverviewD"],
      ["devTools.studio.documentation.tHealth", "devTools.studio.documentation.tHealthD"],
      ["devTools.studio.documentation.tBrowser", "devTools.studio.documentation.tBrowserD"],
      ["devTools.studio.documentation.tSearch", "devTools.studio.documentation.tSearchD"],
      ["devTools.studio.documentation.tActions", "devTools.studio.documentation.tActionsD"],
    ],
  },
  {
    type: "heading",
    level: 2,
    titleKey: "devTools.studio.documentation.hApi",
    id: "engine-api",
  },
  {
    type: "table",
    headers: [
      "devTools.studio.documentation.thMethod",
      "devTools.studio.documentation.thPath",
      "devTools.studio.documentation.thBehavior",
    ],
    rows: [
      ["GET", "/api/docs/tree, /file, /stats, /search", "devTools.studio.documentation.aRead"],
      [
        "GET",
        "/api/docs/coverage, /stale, /health, /health-detail, /languages",
        "devTools.studio.documentation.aAudit",
      ],
      ["POST", "/api/docs/reconcile, /ingest", "devTools.studio.documentation.aSync"],
      [
        "POST",
        "/api/actions/docs-* (sync, validate, export, new, clean, coverage, diff, list, ci)",
        "devTools.studio.documentation.aActions",
      ],
    ],
  },
  {
    type: "code",
    language: "bash",
    filename: "Equivalent CLI Commands",
    code: `scripe docs sync --category dev-tools --lang all\nscripe docs validate --strict\nscripe docs export --format pdf --book --toc --lang en\nscripe docs ci --fail-on-drift --fail-on-orphans`,
  },
  {
    type: "info",
    variant: "tip",
    titleKey: "devTools.studio.documentation.tipTitle",
    contentKey: "devTools.studio.documentation.tipBody",
  },
];

registerPage({
  slug: "dev-tools/studio/documentation",
  titleKey: "devTools.studio.documentation.title",
  descriptionKey: "devTools.studio.documentation.description",
  category: "dev-tools",
  order: 23,
  sections,
  relatedSlugs: [
    "dev-tools/studio/localization",
    "dev-tools/cli/arch-intelligence",
    "dev-tools/studio/overview",
  ],
  lastUpdated: "2026-12-16",
});
