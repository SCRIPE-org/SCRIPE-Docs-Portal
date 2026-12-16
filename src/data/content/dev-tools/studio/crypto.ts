import { registerPage } from "../../../repositories/DocsRepository";
import type { DocSection } from "../../../../domain/entities/DocSection";

/**
 * SCRIPE Studio — Cryptography Operations & Migration page (/crypto).
 * All prose lives in locales/pages/dev-tools/*.ts under devTools.studio.crypto.*
 */
const sections: DocSection[] = [
  {
    type: "paragraph",
    contentKey: "devTools.studio.crypto.intro",
  },
  {
    type: "flowchart",
    direction: "horizontal",
    nodes: [
      { id: "keyring", labelKey: "devTools.studio.crypto.nKeyring", type: "primary" },
      { id: "rotate", labelKey: "devTools.studio.crypto.nRotate", type: "warning" },
      { id: "rewrap", labelKey: "devTools.studio.crypto.nRewrap", type: "info" },
      { id: "verify", labelKey: "devTools.studio.crypto.nVerify", type: "success" },
    ],
    connections: [
      { from: "keyring", to: "rotate", labelKey: "devTools.studio.crypto.eRotate" },
      { from: "rotate", to: "rewrap", labelKey: "devTools.studio.crypto.eRewrap" },
      { from: "rewrap", to: "verify", labelKey: "devTools.studio.crypto.eVerify" },
    ],
  },
  {
    type: "heading",
    level: 2,
    titleKey: "devTools.studio.crypto.hSurface",
    id: "crypto-surface",
  },
  {
    type: "table",
    headers: ["devTools.studio.crypto.thControl", "devTools.studio.crypto.thBehavior"],
    rows: [
      ["devTools.studio.crypto.sMetrics", "devTools.studio.crypto.sMetricsD"],
      ["devTools.studio.crypto.sKeyring", "devTools.studio.crypto.sKeyringD"],
      ["devTools.studio.crypto.sRotate", "devTools.studio.crypto.sRotateD"],
      ["devTools.studio.crypto.sRewrap", "devTools.studio.crypto.sRewrapD"],
    ],
  },
  {
    type: "code",
    language: "bash",
    filename: "Equivalent CLI & Engine Endpoints",
    code: `# Engine status endpoint:\nGET /api/crypto/status\n\n# Equivalent CLI lifecycle:\n$ scripe crypto status --json\n$ scripe crypto rotate --platform\n$ scripe crypto rewrap --batch 500\n$ scripe crypto verify`,
  },
  {
    type: "info",
    variant: "note",
    titleKey: "devTools.studio.crypto.noteTitle",
    contentKey: "devTools.studio.crypto.noteBody",
  },
];

registerPage({
  slug: "dev-tools/studio/crypto",
  titleKey: "devTools.studio.crypto.title",
  descriptionKey: "devTools.studio.crypto.description",
  category: "dev-tools",
  order: 25,
  sections,
  relatedSlugs: [
    "dev-tools/studio/enterprise-crypto",
    "dev-tools/cli/crypto-envelope",
    "dev-tools/studio/overview",
  ],
  lastUpdated: "2026-12-16",
});
