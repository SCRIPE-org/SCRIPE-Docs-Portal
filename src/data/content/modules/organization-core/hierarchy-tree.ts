import { registerPage } from "../../../repositories/DocsRepository";
import type { DocSection } from "../../../../domain/entities/DocSection";

const sections: DocSection[] = [
  { type: "paragraph", contentKey: "modules.orgCore.hierarchy.intro" },
  {
    type: "info",
    variant: "note",
    titleKey: "modules.orgCore.hierarchy.infoTitle",
    contentKey: "modules.orgCore.hierarchy.infoContent",
  },

  // ─── 5-Tier Organizational Hierarchy Model ─────────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "modules.orgCore.hierarchy.treeTitle",
    id: "five-tier-tree",
  },
  { type: "paragraph", contentKey: "modules.orgCore.hierarchy.treeDesc" },
  {
    type: "code",
    language: "text",
    filename: "OrganizationCore Single-Parent Hierarchy Structure",
    code: `Level 1: LegalEntity [Acme Holding Corp]
└── Level 2: BusinessUnit [EMEA & Sports Divisions (self-parentable)]
    └── Level 3: Branch [Regional Hub - London]
        ├── Level 4a: Site [Physical Campus / Facility Complex]
        └── Level 4b: Department [Coaching & Medical (self-parentable)]
            └── Level 5: Team [Operational Squad]`,
  },

  // ─── Legal Entity Consolidation & Fiscal Reporting ────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "modules.orgCore.hierarchy.fiscalTitle",
    id: "fiscal-consolidation",
  },
  { type: "paragraph", contentKey: "modules.orgCore.hierarchy.fiscalDesc" },

  // ─── API Reference Table ──────────────────────────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "modules.orgCore.hierarchy.apiTitle",
    id: "api-endpoints",
  },
  {
    type: "api-table",
    endpoints: [
      {
        method: "GET",
        path: "/api/v1/branches",
        descriptionKey: "modules.orgCore.hierarchy.apiBranches",
        auth: "Bearer JWT",
        permission: "branches.view",
      },
      {
        method: "POST",
        path: "/api/v1/legal-entities",
        descriptionKey: "modules.orgCore.hierarchy.apiEntities",
        auth: "Bearer JWT",
        permission: "legal-entities.create",
      },
    ],
  },
];

registerPage({
  slug: "modules/organization-core/hierarchy-tree",
  titleKey: "modules.orgCore.hierarchy.title",
  descriptionKey: "modules.orgCore.hierarchy.description",
  category: "module-organization-core",
  order: 2,
  sections,
  relatedSlugs: [
    "modules/organization-core-overview",
    "modules/organization-core/cross-branch-governance",
  ],
  lastUpdated: "2026-10-03",
});
