import { registerPage } from "../../repositories/DocsRepository";
import type { DocSection } from "../../../domain/entities/DocSection";

const sections: DocSection[] = [
  { type: "paragraph", contentKey: "modules.organizationCore.overview.intro" },
  {
    type: "info",
    variant: "note",
    titleKey: "modules.organizationCore.overview.infoTitle",
    contentKey: "modules.organizationCore.overview.infoContent",
  },

  // ─── Architectural Overview ────────────────────────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "modules.organizationCore.overview.archTitle",
    id: "organization-architecture",
  },
  { type: "paragraph", contentKey: "modules.organizationCore.overview.archIntro" },
  {
    type: "feature-grid",
    columns: 3,
    items: [
      {
        icon: "Building2",
        titleKey: "modules.organizationCore.overview.featureLegalEntities",
        descriptionKey: "modules.organizationCore.overview.featureLegalEntitiesDesc",
      },
      {
        icon: "Briefcase",
        titleKey: "modules.organizationCore.overview.featureBusinessUnits",
        descriptionKey: "modules.organizationCore.overview.featureBusinessUnitsDesc",
      },
      {
        icon: "GitBranch",
        titleKey: "modules.organizationCore.overview.featureBranches",
        descriptionKey: "modules.organizationCore.overview.featureBranchesDesc",
      },
      {
        icon: "MapPin",
        titleKey: "modules.organizationCore.overview.featureSites",
        descriptionKey: "modules.organizationCore.overview.featureSitesDesc",
      },
      {
        icon: "FolderTree",
        titleKey: "modules.organizationCore.overview.featureDepartments",
        descriptionKey: "modules.organizationCore.overview.featureDepartmentsDesc",
      },
      {
        icon: "Users",
        titleKey: "modules.organizationCore.overview.featureTeams",
        descriptionKey: "modules.organizationCore.overview.featureTeamsDesc",
      },
    ],
  },

  // ─── Domain Model & Entities ──────────────────────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "modules.organizationCore.overview.modelTitle",
    id: "domain-entities",
  },
  { type: "paragraph", contentKey: "modules.organizationCore.overview.modelIntro" },
  {
    type: "code",
    language: "csharp",
    filename:
      "src/Modules/OrganizationCore/OrganizationCore.Domain/Entities/LegalEntity.cs & Branch.cs",
    code: `public class LegalEntity : AuditableEntity<Guid>, ITenantAwareEntity
{
    public Guid? TenantId { get; set; }
    public string Name { get; set; } = null!;
    public string? RegistrationNumber { get; set; }
    public string Country { get; set; } = null!;
    public string? DefaultTimeZone { get; set; }
}

public class Branch : AggregateRoot<Guid>, ITenantAwareEntity
{
    public Guid? TenantId { get; set; }
    public string Name { get; set; } = null!;
    public string? NormalizedSearchName { get; set; }
    public int? SearchProfileVersion { get; set; }
    public Guid BusinessUnitId { get; set; }
    public virtual BusinessUnit BusinessUnitNavigation { get; set; } = null!;
    public string? TimeZone { get; set; }
}`,
  },

  // ─── 6-Tier Hierarchy Tree & Scoping Resolution Pipeline ───────────
  {
    type: "heading",
    level: 2,
    titleKey: "modules.organizationCore.overview.treeFlowTitle",
    id: "hierarchical-scoping-pipeline",
  },
  { type: "paragraph", contentKey: "modules.organizationCore.overview.treeFlowIntro" },
  {
    type: "flowchart",
    direction: "vertical",
    nodes: [
      { id: "A", label: "Tenant Corporate Root (Top Level)", type: "default" },
      {
        id: "B",
        label: "LegalEntity (Registered Corporate Incorporation & Tax Number)",
        type: "primary",
      },
      { id: "C", label: "BusinessUnit (Self-Parentable P&L Division)", type: "info" },
      { id: "D", label: "Branch (Regional Operational Center)", type: "info" },
      { id: "E", label: "Site (Physical Campus or Complex)", type: "warning" },
      { id: "F", label: "Department (Self-Parentable Unit)", type: "success" },
      { id: "G", label: "Team (Operational Squad)", type: "success" },
    ],
    connections: [
      { from: "A", to: "B" },
      { from: "B", to: "C" },
      { from: "C", to: "D" },
      { from: "D", to: "E" },
      { from: "D", to: "F" },
      { from: "F", to: "G" },
    ],
  },

  // ─── Tenant-scoped multilingual branch lookup ──────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "modules.organizationCore.overview.searchTitle",
    id: "multilingual-branch-search",
  },
  { type: "paragraph", contentKey: "modules.organizationCore.overview.searchIntro" },
  {
    type: "info",
    variant: "note",
    titleKey: "modules.organizationCore.overview.searchSafetyTitle",
    contentKey: "modules.organizationCore.overview.searchSafetyContent",
  },

  // ─── API Reference ────────────────────────────────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "modules.organizationCore.overview.apiTitle",
    id: "api-endpoints",
  },
  { type: "paragraph", contentKey: "modules.organizationCore.overview.apiIntro" },
  {
    type: "api-table",
    endpoints: [
      {
        method: "GET",
        path: "/api/v1/legal-entities",
        descriptionKey: "modules.organizationCore.api.listLegalEntities",
        auth: "Bearer JWT",
        permission: "legal-entities.view",
      },
      {
        method: "POST",
        path: "/api/v1/legal-entities",
        descriptionKey: "modules.organizationCore.api.createLegalEntity",
        auth: "Bearer JWT",
        permission: "legal-entities.create",
      },
      {
        method: "GET",
        path: "/api/v1/business-units",
        descriptionKey: "modules.organizationCore.api.listBusinessUnits",
        auth: "Bearer JWT",
        permission: "business-units.view",
      },
      {
        method: "GET",
        path: "/api/v1/branches",
        descriptionKey: "modules.organizationCore.api.listBranches",
        auth: "Bearer JWT",
        permission: "branches.view",
      },
      {
        method: "POST",
        path: "/api/v1/branches",
        descriptionKey: "modules.organizationCore.api.createBranch",
        auth: "Bearer JWT",
        permission: "branches.create",
      },
      {
        method: "GET",
        path: "/api/v1/sites",
        descriptionKey: "modules.organizationCore.api.listSites",
        auth: "Bearer JWT",
        permission: "sites.view",
      },
      {
        method: "GET",
        path: "/api/v1/departments",
        descriptionKey: "modules.organizationCore.api.listDepartments",
        auth: "Bearer JWT",
        permission: "departments.view",
      },
      {
        method: "GET",
        path: "/api/v1/teams",
        descriptionKey: "modules.organizationCore.api.listTeams",
        auth: "Bearer JWT",
        permission: "teams.view",
      },
    ],
  },
];

registerPage({
  slug: "modules/organization-core-overview",
  titleKey: "modules.organizationCore.overview.title",
  descriptionKey: "modules.organizationCore.overview.description",
  category: "modules",
  order: 2.95,
  sections,
  relatedSlugs: [
    "modules/hrms-overview",
    "modules/party-kernel-overview",
    "modules/venue-overview",
  ],
  lastUpdated: "2026-10-14",
});
