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
        "Hub DOM focus order, 44x44px touch floors (<=1180px & coarse pointer), banner-offset tablet drawer",
      ],
      [
        "SCRIPE-1113 (P08)",
        "FE #235 (73f35ee27)",
        "Single neutral Auth Shell (SplitRightLayout), BE #241 branding field parity, transient tenant error view",
      ],
      [
        "SCRIPE-1112 (P06)",
        "FE #238 (7ad5704a7)",
        "Live opt-in on identity.users, crm.leads, venue.receivables; activeScopeKeyRef fencing; Reset to adaptive",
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
        "SCRIPE-1112",
        "FE #240 (9115f80c1)",
        "Open follow-up to FE #238 restoring View inspector More/Edit footer (GqXug) and default full_page handoff (GqXui)",
      ],
      [
        "SCRIPE-832",
        "FE #239 (53506a915)",
        "Open CI rework for check-browser.mjs, unknown-404 proxy response, active preview routes, and gate a11y/RTL",
      ],
      [
        "SCRIPE-832",
        "fix/SCRIPE-832-platform-admin-marketplace-and-menu-reparenting",
        "Queued follow-up to BE #247 for tenantless Platform Admin Marketplace.Enabled, custom menu reparenting, and slug preservation",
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
  lastUpdated: "2026-12-20",
});
