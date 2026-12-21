import { registerPage } from "../../repositories/DocsRepository";
import type { DocSection } from "../../../domain/entities/DocSection";

const sections: DocSection[] = [
  { type: "paragraph", contentKey: "architecture.modernization.intro" },
  {
    type: "heading",
    level: 2,
    titleKey: "architecture.modernization.runtimeTitle",
    id: "runtime-baseline",
  },
  { type: "paragraph", contentKey: "architecture.modernization.runtimeIntro" },
  {
    type: "table",
    headers: ["Package / Surface", "Verified Version / State", "Repository Reference"],
    rows: [
      ["React / React DOM", "19.3.1", "SCRIPE-Frontend/package.json (GH-75)"],
      ["Vite / @vitejs/plugin-react", "8.4.4 / 6.3.1", "SCRIPE-Frontend/package.json (GH-75)"],
      [
        "@tanstack/react-router / @tanstack/router-cli",
        "1.171.0 / 1.168.2",
        "src/routes + generated src/routeTree.gen.ts",
      ],
      ["Tailwind CSS / @tailwindcss/postcss", "4.3.5", "SCRIPE-Frontend/package.json"],
      ["SCRIPE-Docs-Portal", "Next.js 16 (isolated docs engine)", "/archify SSOT & :3002"],
    ],
  },
  {
    type: "heading",
    level: 2,
    titleKey: "architecture.modernization.mergedTitle",
    id: "merged-slices",
  },
  { type: "paragraph", contentKey: "architecture.modernization.mergedIntro" },
  {
    type: "table",
    headers: ["Ticket / Pillar", "PR & Merge SHA", "Core Contract Delivered"],
    rows: [
      [
        "SCRIPE-813 (P03)",
        "FE #220 (747a97db0)",
        "Candidate A skeletons, LoadingRegion, QueryUiStateFrame, FE-045 = 0",
      ],
      [
        "SCRIPE-822..824 (P07)",
        "FE #217/#219/#221/#222",
        "ShellSwitchHost isolating Nexus, AdaptiveShellLayout, standalone /hub route",
      ],
      [
        "SCRIPE-820 (P06)",
        "FE #223 (80c4d2055)",
        "Five-host S05 Record Experience (side_sheet, split_view, dialog, expanded_row, full_page) + Amendment A",
      ],
      [
        "SCRIPE-826 (P08)",
        "BE #239/#240 (da4127251 / b98f20729)",
        "Five settings scopes, impersonation 403 guard, atomic RowVersion PATCH (409)",
      ],
      [
        "SCRIPE-827 (P08)",
        "BE #241 (02133a737)",
        "GovernedAuthBrandingProjector parity across /resolve and /branding with DraftBrandingJson = null",
      ],
      [
        "SCRIPE-825 (P08)",
        "BE #245 (5d483a4fe)",
        "403 non-branding firewall on PUT /api/v1/customization/settings + 410 Gone deferred menu mutations",
      ],
      [
        "SCRIPE-832 (P10)",
        "BE #247 (fd872975e)",
        "WorkManagement.Enabled / Hrms.Enabled menu parity, /media placeholder retirement, 410 Gone retired themes/presets",
      ],
      [
        "SCRIPE-828 (P07)",
        "FE #234 (cdd1ae8ff)",
        "<=1180px narrow Hub DOM focus order (desktop >1180px preserved), 44x44px touch floors & coarse pointer, banner-offset tablet drawer",
      ],
      [
        "SCRIPE-1113 (P08)",
        "FE #235 (73f35ee27)",
        "Single neutral Auth Shell (SplitRightLayout), BE #241 branding field parity, https-only external / app-rooted legal URLs, transient tenant error view",
      ],
      [
        "SCRIPE-1112 (P06)",
        "FE #238 (7ad5704a7), FE #240 (ab6c1effe)",
        "Live opt-in on identity.users, crm.leads, venue.receivables; activeScopeKeyRef fencing; Reset to adaptive; View More/Edit footer & full_page handoff",
      ],
      [
        "SCRIPE-832 (P10)",
        "FE #239 (372e6ac10)",
        "Capability availability lifecycle, unknown-404 SPA fallback, unauth recovery & landing lifecycle guard",
      ],
      [
        "SCRIPE-786 (DT)",
        "DT #72 (029120fd6)",
        "102 arch-check rules (50 BE / 47 FE / 5 MO), Vite 8 routes & EGM parity",
      ],
      [
        "SCRIPE-836 / 818 Slice 1",
        "BE #254 (f9605b0dd), FE #255 (c955944d5), FE #260",
        "Single runtime ScripeMainLayout shell (Legacy Nexus frozen at 24 files for release-pointer rollback; Hub switching remains live); removed synthetic default admin workspace pin",
      ],
      [
        "SCRIPE-858 (Docs)",
        "Docs #32 (b58c43c), Docs #33 (341caf8)",
        "Customer account authentication, session restoration, tenant checks, and webhook contract alignment",
      ],
    ],
  },
  {
    type: "heading",
    level: 2,
    titleKey: "architecture.modernization.openTitle",
    id: "open-follow-ups",
  },
  { type: "paragraph", contentKey: "architecture.modernization.openIntro" },
  {
    type: "table",
    headers: ["Ticket", "Active PR / Branch", "Status & Remaining Scope"],
    rows: [
      [
        "SCRIPE-832",
        "fix/SCRIPE-832-retired-route-spa-recovery",
        "Queued Option A follow-up to FE #239 (PRRT_kwDOREZNvM7GrF0v): serve standalone recovery HTML on retired routes while keeping prod-dev 0-byte 404",
      ],
      [
        "SCRIPE-832",
        "fix/SCRIPE-832-platform-admin-marketplace-and-menu-reparenting",
        "Queued follow-up to BE #247 for tenantless Platform Admin Marketplace.Enabled, custom menu reparenting, and slug preservation",
      ],
      [
        "SCRIPE-834",
        "refactor/SCRIPE-834-retire-customization-tables-and-columns + docs/SCRIPE-834-retire-legacy-customization-docs",
        "Retiring 6 authorized legacy tables (LoginThemePurchases, TenantThemeFavorites, ThemeApplyLogs, LoginThemes, DashboardPresets, TenantMenuOverrides), 25 seeders, dead BootstrapAdminPinsCommand, and obsolete theme/menu/dashboard-builder feature flags; column drops (incl. AdminSettingsJson) and Identity.DashboardBuilder.AdminOverride.Enabled deferred until post-FE decoupling PR",
      ],
      [
        "SCRIPE-828/829/830/832/835/1112/1113",
        "Post-merge live Playwright QA",
        "Required unmocked browser verification across 320-2560px, Auth Shell, RecordDisplay, A11y, and AR RTL before Done",
      ],
    ],
  },
  {
    type: "info",
    variant: "note",
    contentKey: "architecture.modernization.archifyNote",
  },
];

registerPage({
  slug: "architecture/modernization",
  titleKey: "architecture.modernization.title",
  descriptionKey: "architecture.modernization.description",
  category: "architecture",
  order: 14,
  sections,
  relatedSlugs: ["architecture/overview", "architecture/frontend", "architecture/backend"],
  lastUpdated: "2026-12-21",
});
