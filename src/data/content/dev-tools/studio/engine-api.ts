// FILE-EXCEPTION: file length
import { registerPage } from "../../../repositories/DocsRepository";
import type { DocSection } from "../../../../domain/entities/DocSection";

const sections: DocSection[] = [
  // ─── Hero Overview ──────────────────────────────────────────
  {
    type: "paragraph",
    contentKey: "devTools.studio.engineApi.intro",
  },

  // ─── Interactive Terminal ────────────────────────────────────
  {
    type: "interactive-terminal",
    titleKey: "devTools.studio.engineApi.termTitle",
    tabs: [
      {
        tabId: "primary",
        label: "Primary Daemon Execution",
        command: "scripe studio --port 4200 --engine-port 4201",
        outputKey: "devTools.studio.engineApi.termOutputRest",
      },
      {
        tabId: "secondary",
        label: "Reconciliation & AST Verification",
        command: "scripe studio status --json",
        outputKey: "devTools.studio.engineApi.termOutputWs",
      },
    ],
  },

  // ─── Visual Architecture Flowchart ──────────────────────────
  {
    type: "flowchart",
    nodes: [
      { id: "node1", labelKey: "devTools.studio.engineApi.nodeClient", type: "primary" },
      { id: "node2", labelKey: "devTools.studio.engineApi.nodeRest", type: "info" },
      { id: "node3", labelKey: "devTools.studio.engineApi.nodeWs", type: "warning" },
      { id: "node4", labelKey: "devTools.studio.engineApi.nodeDispatcher", type: "success" },
    ],
    connections: [
      { from: "node1", to: "node2", labelKey: "devTools.studio.engineApi.edgeHttp" },
      { from: "node2", to: "node3", labelKey: "devTools.studio.engineApi.edgeBidirectional" },
      { from: "node3", to: "node4", labelKey: "devTools.studio.engineApi.edgeHandle" },
    ],
  },

  // ─── Surface Controls & User Interface Table ────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "devTools.studio.engineApi.title",
    id: "ui-controls-matrix",
  },
  {
    type: "table",
    headers: [
      "Interface Control",
      "Trigger / Hotkey",
      "Default State",
      "Operational Behavior & Effect",
    ],
    rows: [
      [
        "17 DI Controllers (182 Routes)",
        "Inspect Specs",
        "GET/POST/PUT/DELETE",
        "Documents /api/modules, /api/codegen, /api/catalog, /api/astraflow, /api/database, /api/docs, and /api/diagnostics",
      ],
      [
        "Socket.io Command Streamer",
        "Inspect Protocol",
        "ws://127.0.0.1:4201",
        "Streams real-time command:output, command:complete, command:error, and health:update events",
      ],
      [
        "Bearer Engine Token Auth",
        "Inspect Header",
        ".studio/token",
        "Authorization: Bearer <token> via Next.js /api/token loopback guard on all 181 non-health endpoints",
      ],
      [
        "@scripe/codegen Live Engine",
        "Inspect Layer",
        "Zero-I/O SSOT",
        "Renders BlueprintV1 files and Mermaid ERDs identically in browser and Node.js before disk apply",
      ],
    ],
  },

  // ─── Junior Developer Step-by-Step Guide ────────────────────
  {
    type: "heading",
    level: 3,
    titleKey: "devTools.studio.engineApi.title",
    id: "step-guide-junior",
  },
  {
    type: "step-guide",
    steps: [
      {
        titleKey: "devTools.studio.engineApi.title",
        contentKey: "devTools.studio.engineApi.description",
        code: "curl -H \"Authorization: Bearer $STUDIO_TOKEN\" http://127.0.0.1:4201/api/modules",
        codeLanguage: "bash",
        codeFilename: "Step 1: Query Modules State",
      },
      {
        titleKey: "devTools.studio.engineApi.title",
        contentKey: "devTools.studio.engineApi.description",
        code: "scripe studio --dev --port 4200 --engine-port 4201",
        codeLanguage: "bash",
        codeFilename: "Step 2: Connect Studio UI & Socket.io",
      },
      {
        titleKey: "devTools.studio.engineApi.title",
        contentKey: "devTools.studio.engineApi.description",
        code: "curl -X POST -H \"Authorization: Bearer $STUDIO_TOKEN\" -H \"Content-Type: application/json\" http://127.0.0.1:4201/api/codegen/preview -d '{}'",
        codeLanguage: "bash",
        codeFilename: "Step 3: Preview @scripe/codegen Blueprint",
      },
    ],
  },

  // ─── Code Snippet ───────────────────────────────────────────
  {
    type: "code",
    language: "csharp",
    filename: "Domain/Entities/ENGINEAPISample.cs",
    code: `// Clean Architecture Virtual AST Output
namespace SCRIPE.ENGINEAPI.Domain.Entities;

public class SampleEngineApiEntity : AuditableEntity
{
    public string Name { get; set; } = string.Empty;
    public decimal Amount { get; set; }
    public EntityStatus Status { get; set; } = EntityStatus.Active;
    
    // Logical cross-module reference (Never direct physical foreign key)
    public Guid LogicalTenantId { get; set; }
}`,
  },

  // ─── Architectural Callout Info Alert ───────────────────────
  {
    type: "info",
    variant: "tip",
    titleKey: "devTools.studio.engineApi.title",
    contentKey: "devTools.studio.engineApi.description",
  },
];

registerPage({
  slug: "dev-tools/studio/engine-api",
  titleKey: "devTools.studio.engineApi.title",
  descriptionKey: "devTools.studio.engineApi.description",
  category: "dev-tools",
  order: 20,
  sections,
  relatedSlugs: [
    "dev-tools/studio/overview",
    "dev-tools/studio/dashboard",
    "dev-tools/studio/schema-designer",
  ],
  lastUpdated: "2026-10-23",
});
