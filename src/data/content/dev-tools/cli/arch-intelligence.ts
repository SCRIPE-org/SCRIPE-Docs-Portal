// FILE-EXCEPTION: file length
import { registerPage } from "../../../repositories/DocsRepository";
import type { DocSection } from "../../../../domain/entities/DocSection";

const sections: DocSection[] = [
  {
    type: "paragraph",
    contentKey: "devTools.cli.archIntel.intro",
  },
  {
    type: "flowchart",
    nodes: [
      {
        id: "ast",
        labelKey: "devTools.cli.archIntel.nodeAst",
        type: "primary",
      },
      {
        id: "rules",
        labelKey: "devTools.cli.archIntel.nodeRules",
        type: "warning",
      },
      {
        id: "matrix",
        labelKey: "devTools.cli.archIntel.nodeMatrix",
        type: "info",
      },
      {
        id: "gate",
        labelKey: "devTools.cli.archIntel.nodeGate",
        type: "success",
      },
    ],
    connections: [
      {
        from: "ast",
        to: "rules",
        labelKey: "devTools.cli.archIntel.edgeParse",
      },
      {
        from: "rules",
        to: "matrix",
        labelKey: "devTools.cli.archIntel.edgeEvaluate",
      },
      {
        from: "matrix",
        to: "gate",
        labelKey: "devTools.cli.archIntel.edgeEnforce",
      },
    ],
  },
  {
    type: "interactive-terminal",
    titleKey: "devTools.cli.archIntel.termTitle",
    tabs: [
      {
        tabId: "arch",
        label: "Clean Arch Verification",
        command: "scripe arch-check --changed --base origin/development",
        outputKey: "devTools.cli.archIntel.termOutputArch",
      },
      {
        tabId: "graph",
        label: "Module Dependency Graph",
        command: "scripe graph --format mermaid",
        outputKey: "devTools.cli.archIntel.termOutputGraph",
      },
      {
        tabId: "unused",
        label: "Dead Code Detection",
        command: "scripe unused --all",
        outputKey: "devTools.cli.archIntel.termOutputUnused",
      },
      {
        tabId: "bench",
        label: "CQRS Benchmarks",
        command: "scripe benchmark --iterations 5000",
        outputKey: "devTools.cli.archIntel.termOutputBench",
      },
    ],
  },
  {
    type: "heading",
    level: 2,
    titleKey: "devTools.cli.archIntel.title",
    id: "command-reference",
  },
  {
    type: "heading",
    level: 3,
    titleKey: "devTools.cli.archIntel.cmdArchCheck",
    id: "arch-check",
  },
  {
    type: "paragraph",
    contentKey: "devTools.cli.archIntel.cmdArchCheckDesc",
  },
  {
    type: "code",
    language: "bash",
    filename: "Syntax & Example",
    code: `$ scripe arch-check [--target all|frontend|backend|mobile] [--depth quick|standard|deep] [--rules <ids...>] [--changed] [--base <ref>] [--export html|docx|json] [--fix] [--json]\n\n# Real-world usage (99 active rules: 50 BE, 44 FE, 5 MO):\n$ scripe arch-check --changed --base origin/development`,
  },
  {
    type: "table",
    headers: ["Parameter / Flag", "Type", "Default", "Description"],
    rows: [
      [
        "--target <target>",
        "all | frontend | backend | mobile",
        "all",
        "Scope audit to backend (BE-000..051), frontend (FE-001..047), or mobile (MO-001..005)",
      ],
      [
        "--depth <depth>",
        "quick | standard | deep",
        "deep",
        "Scan depth from structural checks to full AST/security rules",
      ],
      [
        "--rules <rules...>",
        "string[]",
        "all",
        "Run specific rules (e.g. BE-043,BE-044,BE-045,FE-037)",
      ],
      [
        "--changed / --base <ref>",
        "boolean / string",
        "false",
        "Scope reported violations to PR-changed files against git base ref",
      ],
      [
        "--export <fmt> / -o <dir>",
        "docx | html | json",
        "-",
        "Export compliance report or emit JSON to stdout (--json)",
      ],
      ["--fix", "boolean", "false", "Auto-remediate supported frontend barrel/import findings"],
    ],
  },
  {
    type: "heading",
    level: 3,
    titleKey: "devTools.cli.archIntel.cmdSearch",
    id: "search",
  },
  {
    type: "paragraph",
    contentKey: "devTools.cli.archIntel.cmdSearchDesc",
  },
  {
    type: "code",
    language: "bash",
    filename: "Syntax & Example",
    code: `$ scripe search <query> [--type entity|handler|hook|route]\n\n# Real-world usage:\n$ scripe search Invoice --type entity`,
  },
  {
    type: "table",
    headers: ["Parameter / Flag", "Type", "Default", "Description"],
    rows: [
      ["<query>", "string (required)", "-", "Symbol or term to locate across monorepo AST index"],
      [
        "--type <type>",
        "entity | handler | hook | route | all",
        "all",
        "Filter results by semantic architectural symbol type",
      ],
    ],
  },
  {
    type: "heading",
    level: 3,
    titleKey: "devTools.cli.archIntel.cmdGraph",
    id: "graph",
  },
  {
    type: "paragraph",
    contentKey: "devTools.cli.archIntel.cmdGraphDesc",
  },
  {
    type: "code",
    language: "bash",
    filename: "Syntax & Example",
    code: `$ scripe graph [--format mermaid|text|json] [--json]\n\n# Real-world usage:\n$ scripe graph --format mermaid`,
  },
  {
    type: "table",
    headers: ["Parameter / Flag", "Type", "Default", "Description"],
    rows: [
      [
        "--format <fmt>",
        "mermaid | text | json",
        "mermaid",
        "Output dependency graph diagram format",
      ],
      ["--json", "boolean", "false", "Emit machine-readable adjacency graph JSON"],
    ],
  },
  {
    type: "heading",
    level: 3,
    titleKey: "devTools.cli.archIntel.cmdUnused",
    id: "unused",
  },
  {
    type: "paragraph",
    contentKey: "devTools.cli.archIntel.cmdUnusedDesc",
  },
  {
    type: "code",
    language: "bash",
    filename: "Syntax & Example",
    code: `$ scripe unused [--all] [--fix]\n\n# Real-world usage:\n$ scripe unused --all`,
  },
  {
    type: "table",
    headers: ["Parameter / Flag", "Type", "Default", "Description"],
    rows: [
      ["--all", "boolean", "true", "Detect unused DTOs, mappers, domain events, and React hooks"],
      ["--fix", "boolean", "false", "Safely unregister or delete unreferenced boilerplate files"],
    ],
  },
  {
    type: "heading",
    level: 3,
    titleKey: "devTools.cli.archIntel.cmdBenchmark",
    id: "benchmark",
  },
  {
    type: "paragraph",
    contentKey: "devTools.cli.archIntel.cmdBenchmarkDesc",
  },
  {
    type: "code",
    language: "bash",
    filename: "Syntax & Example",
    code: `$ scripe benchmark [--iterations <n>] [--profile memory|throughput]\n\n# Real-world usage:\n$ scripe benchmark --iterations 10000`,
  },
  {
    type: "table",
    headers: ["Parameter / Flag", "Type", "Default", "Description"],
    rows: [
      [
        "--iterations <n>",
        "integer",
        "1000",
        "Number of operations to benchmark in tight loop execution",
      ],
      [
        "--profile <type>",
        "memory | throughput | all",
        "all",
        "Performance profiling focus: allocations or RPS",
      ],
    ],
  },
  {
    type: "heading",
    level: 3,
    titleKey: "devTools.cli.archIntel.cmdDocsSync",
    id: "docs-sync",
  },
  {
    type: "paragraph",
    contentKey: "devTools.cli.archIntel.cmdDocsSyncDesc",
  },
  {
    type: "code",
    language: "bash",
    filename: "Syntax & Example",
    code: `$ scripe docs <sync|validate|coverage|health|stats|list|search|diff|open|new|export|clean|ci> [options]\n\n# Sync dev-tools across all 7 languages & run CI drift gate:\n$ scripe docs sync --category dev-tools --lang all\n$ scripe docs export --format pdf --book --toc --lang en\n$ scripe docs ci --fail-on-drift --fail-on-orphans`,
  },
  {
    type: "table",
    headers: ["Parameter / Flag", "Type", "Default", "Description"],
    rows: [
      [
        "sync / validate / coverage / health",
        "subcommand",
        "-",
        "Compile Portal TS sources to 7-language Markdown, audit quality, and score pages (0–100)",
      ],
      [
        "export --format <md|html|pdf|docx>",
        "subcommand",
        "-",
        "Export single pages or full --book bundles with --toc, --cover, and --theme",
      ],
      [
        "list / search / diff / open / new / clean",
        "subcommand",
        "-",
        "Browse, full-text search, diff, scaffold, or prune generated docs",
      ],
      [
        "ci --fail-on-drift",
        "subcommand",
        "-",
        "CI gate exiting 1 on drift, orphans, missing coverage, or low health",
      ],
    ],
  },
  {
    type: "info",
    variant: "info",
    titleKey: "devTools.cli.archIntel.title",
    contentKey: "devTools.cli.archIntel.description",
  },
];

registerPage({
  slug: "dev-tools/cli/arch-intelligence",
  titleKey: "devTools.cli.archIntel.title",
  descriptionKey: "devTools.cli.archIntel.description",
  category: "dev-tools",
  order: 20,
  sections,
  relatedSlugs: [
    "dev-tools/cli/scaffolding-module",
    "dev-tools/cli/scaffolding-blueprint",
    "dev-tools/cli/codegen-domain",
  ],
  lastUpdated: "2026-03-03",
});
