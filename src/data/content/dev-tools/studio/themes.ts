import { registerPage } from "../../../repositories/DocsRepository";
import type { DocSection } from "../../../../domain/entities/DocSection";

/**
 * SCRIPE Studio — Theme Lab (20 Directions) page (/themes).
 * All prose lives in locales/pages/dev-tools/*.ts under devTools.studio.themes.*
 */
const sections: DocSection[] = [
  {
    type: "paragraph",
    contentKey: "devTools.studio.themes.intro",
  },
  {
    type: "flowchart",
    direction: "horizontal",
    nodes: [
      { id: "catalog", labelKey: "devTools.studio.themes.nCatalog", type: "primary" },
      { id: "preview", labelKey: "devTools.studio.themes.nPreview", type: "info" },
      { id: "persist", labelKey: "devTools.studio.themes.nPersist", type: "success" },
    ],
    connections: [
      { from: "catalog", to: "preview", labelKey: "devTools.studio.themes.eSelect" },
      { from: "preview", to: "persist", labelKey: "devTools.studio.themes.eApply" },
    ],
  },
  {
    type: "heading",
    level: 2,
    titleKey: "devTools.studio.themes.hCategories",
    id: "theme-categories",
  },
  {
    type: "table",
    headers: ["devTools.studio.themes.thCategory", "devTools.studio.themes.thDetails"],
    rows: [
      ["devTools.studio.themes.cFlagship", "devTools.studio.themes.cFlagshipD"],
      ["devTools.studio.themes.cEnterprise", "devTools.studio.themes.cEnterpriseD"],
      ["devTools.studio.themes.cCyber", "devTools.studio.themes.cCyberD"],
      ["devTools.studio.themes.cSports", "devTools.studio.themes.cSportsD"],
      ["devTools.studio.themes.cMinimal", "devTools.studio.themes.cMinimalD"],
    ],
  },
  {
    type: "code",
    language: "bash",
    filename: "Equivalent CLI Commands",
    code: `$ scripe theme list\n$ scripe theme current\n$ scripe theme preview tri-material\n$ scripe theme set tri-material`,
  },
  {
    type: "info",
    variant: "info",
    titleKey: "devTools.studio.themes.noteTitle",
    contentKey: "devTools.studio.themes.noteBody",
  },
];

registerPage({
  slug: "dev-tools/studio/themes",
  titleKey: "devTools.studio.themes.title",
  descriptionKey: "devTools.studio.themes.description",
  category: "dev-tools",
  order: 24,
  sections,
  relatedSlugs: [
    "dev-tools/cli/platform-diagnostics",
    "dev-tools/studio/terminal-palette",
    "dev-tools/studio/overview",
  ],
  lastUpdated: "2026-12-16",
});
