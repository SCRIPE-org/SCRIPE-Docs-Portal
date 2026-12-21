import { registerPage } from "../../../repositories/DocsRepository";
import type { DocSection } from "../../../../domain/entities/DocSection";

const sections: DocSection[] = [
  {
    type: "paragraph",
    contentKey: "modules.identityMenuSystem.intro",
  },

  // ── MenuItem ──────────────────────────────────────────────────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "modules.identityMenuSystem.menuItemTitle",
    id: "menu-item",
  },
  {
    type: "paragraph",
    contentKey: "modules.identityMenuSystem.menuItemIntro",
  },
  {
    type: "table",
    headers: ["Field", "Type", "Notes"],
    rows: [
      ["Slug", "string (max 100)", "Stable unique identifier for this menu item"],
      ["NameEn", "string (max 200)", "English display name"],
      ["NameAr", "string (max 200)", "Arabic display name"],
      ["Href", "string? (max 500)", "Navigation URL or route path"],
      ["Icon", "string? (max 100)", "Lucide icon name for the menu item"],
      ["Order", "int", "Display order in the parent group (ascending)"],
      ["ParentMenuItemId", "Guid?", "Self-referencing FK for hierarchical menus"],
      [
        "Resource",
        "string? (max 100)",
        "Permission resource key (e.g., 'admins') — resolves to {resource}.view, {resource}.create, etc.",
      ],
      [
        "TenantScopeJson",
        "string? (max 2000)",
        "JSON array of tenant IDs to restrict visibility. null = visible to all tenants",
      ],
      [
        "RequiresPlatformContext",
        "bool",
        "When true, only visible to system admins with no tenant drilled into",
      ],
      [
        "RequiresTenantContext",
        "bool",
        "When true, only visible when the admin has a tenant context (own tenant or drill-down)",
      ],
      [
        "FeatureFlag",
        "string? (max 100)",
        "Optional feature flag dependency — hides the item if the flag is off",
      ],
      [
        "WorkspaceId",
        "Guid?",
        "FK → Workspace. Links item to a specific workspace in the workspace navigation shell. null = all workspaces",
      ],
      [
        "IsSystem",
        "bool (default true)",
        "true = seeded by IModuleMenuProvider (auto-refreshed on startup, admin-only fields preserved). false = SuperAdmin-created (never auto-modified)",
      ],
    ],
  },
  {
    type: "code",
    language: "csharp",
    filename: "Identity.Domain/Entities/MenuItem.cs",
    code: `public class MenuItem : AuditableEntity<Guid>
{
    public string Slug { get; set; } = null!;
    public string NameEn { get; set; } = null!;
    public string NameAr { get; set; } = null!;
    public string? Href { get; set; }
    public string? Icon { get; set; }
    public int Order { get; set; }
    public Guid? ParentMenuItemId { get; set; }

    // Permission resource key (e.g., "admins")
    public string? Resource { get; set; }

    // null = all tenants; ["id1","id2"] = restrict to these tenants
    public string? TenantScopeJson { get; set; }

    public bool RequiresPlatformContext { get; set; }
    public bool RequiresTenantContext { get; set; }

    public string? FeatureFlag { get; set; }
    public Guid? WorkspaceId { get; set; }
    public bool IsSystem { get; set; } = true;

    // Navigation
    public virtual MenuItem? ParentMenuItem { get; set; }
    public virtual ICollection<MenuItem> Children { get; set; } = [];
    public virtual ICollection<RoleMenuItem> RoleMenuItems { get; set; } = [];
    public virtual Workspace? Workspace { get; set; }
}`,
  },

  // ── RoleMenuItem ──────────────────────────────────────────────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "modules.identityMenuSystem.roleMenuItemTitle",
    id: "role-menu-item",
  },
  {
    type: "paragraph",
    contentKey: "modules.identityMenuSystem.roleMenuItemIntro",
  },
  {
    type: "table",
    headers: ["Field", "Type", "Notes"],
    rows: [
      ["RoleId", "Guid", "FK → Role"],
      ["MenuItemId", "Guid", "FK → MenuItem"],
      [
        "IsVisible",
        "bool",
        "Explicit visibility: true = show, false = hide. If no record exists for this pair, visibility is auto-inherited from permission",
      ],
    ],
  },
  {
    type: "info",
    variant: "note",
    contentKey: "modules.identityMenuSystem.roleMenuItemNote",
  },

  // ── Resolution Flowchart ──────────────────────────────────────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "modules.identityMenuSystem.resolutionFlowTitle",
    id: "menu-resolution-flow",
  },
  {
    type: "paragraph",
    contentKey: "modules.identityMenuSystem.resolutionFlowIntro",
  },
  {
    type: "flowchart",
    direction: "horizontal",
    nodes: [
      { id: "A", label: "Base MenuItem\n(IsSystem)", type: "default" },
      { id: "B", label: "Role filter\n(RoleMenuItem)", type: "primary" },
      { id: "C", label: "Final rendered menu", type: "primary" },
    ],
    connections: [
      { from: "A", to: "B", label: "filter by role visibility & permissions" },
      { from: "B", to: "C" },
    ],
  },
  {
    type: "info",
    variant: "note",
    contentKey: "modules.identityMenuSystem.resolutionNote",
  },
];

registerPage({
  slug: "modules/identity/menu-system",
  titleKey: "modules.identityMenuSystem.title",
  descriptionKey: "modules.identityMenuSystem.description",
  category: "modules",
  order: 61,
  sections,
  relatedSlugs: ["features/menu-system", "modules/identity/auth-sessions"],
  lastUpdated: "2026-12-21",
});
