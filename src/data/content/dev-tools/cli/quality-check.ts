// FILE-EXCEPTION: file length
import { registerPage } from "../../../repositories/DocsRepository";
import type { DocSection } from "../../../../domain/entities/DocSection";

const sections: DocSection[] = [
  {
    type: "paragraph",
    contentKey: "devTools.cli.qualityCheck.intro",
  },
  {
    type: "interactive-terminal",
    titleKey: "devTools.cli.qualityCheck.termTitle",
    tabs: [
      {
        tabId: "check",
        label: "5-Stage Pre-Push Gate",
        command: "scripe check",
        outputKey: "devTools.cli.qualityCheck.termOutputCheck",
      },
      {
        tabId: "lint",
        label: "Linting (oxlint + Roslynator)",
        command: "scripe lint --fix",
        outputKey: "devTools.cli.qualityCheck.termOutputLint",
      },
      {
        tabId: "format",
        label: "Formatting (CSharpier + oxfmt)",
        command: "scripe format --check",
        outputKey: "devTools.cli.qualityCheck.termOutputFormat",
      },
      {
        tabId: "analyze",
        label: "Bundle Analyzer",
        command: "scripe analyze frontend --size",
        outputKey: "devTools.cli.qualityCheck.termOutputAnalyze",
      },
    ],
  },
  {
    type: "heading",
    level: 2,
    titleKey: "devTools.cli.qualityCheck.title",
    id: "command-reference",
  },
  {
    type: "heading",
    level: 3,
    titleKey: "devTools.cli.qualityCheck.cmdCheck",
    id: "check",
  },
  {
    type: "paragraph",
    contentKey: "devTools.cli.qualityCheck.cmdCheckDesc",
  },
  {
    type: "code",
    language: "bash",
    filename: "Syntax & Example",
    code: `$ scripe check [--quick] [--fix] [--changed] [--base <ref>] [--verify-seed] [--skip-db-diff] [--json]\n\n# Real-world usage:\n$ scripe check --quick --changed --base origin/development`,
  },
  {
    type: "table",
    headers: ["Parameter / Flag", "Type", "Default", "Description"],
    rows: [
      [
        "--quick",
        "boolean",
        "false",
        "Fast mode: run linting, formatting, compilation, locales, and EF diff without full test suites",
      ],
      ["--fix", "boolean", "false", "Auto-fix lint and formatting violations before verifying"],
      [
        "--changed",
        "boolean",
        "false",
        "Scope lint, format, and arch-check checks to files changed in git",
      ],
      [
        "--base <ref>",
        "string",
        "auto",
        "Git base ref for --changed PR scoping (e.g. origin/development)",
      ],
      [
        "--verify-seed / --skip-db-diff",
        "boolean",
        "false",
        "Run 2x idempotent seeding check or skip EF pending-model check",
      ],
      ["--json", "boolean", "false", "Structured JSON audit output for CI pipelines"],
    ],
  },
  {
    type: "heading",
    level: 3,
    titleKey: "devTools.cli.qualityCheck.cmdLint",
    id: "lint",
  },
  {
    type: "paragraph",
    contentKey: "devTools.cli.qualityCheck.cmdLintDesc",
  },
  {
    type: "code",
    language: "bash",
    filename: "Syntax & Example",
    code: `$ scripe lint [target] [--fix] [--changed] [--base <ref>] [--oxc] [--roslynator] [--dry-run]\n\n# Real-world usage:\n$ scripe lint frontend --fix`,
  },
  {
    type: "table",
    headers: ["Parameter / Flag", "Type", "Default", "Description"],
    rows: [
      [
        "[target]",
        "frontend | backend | docs | mobile",
        "all",
        "Target subsystem (oxlint for TS, Roslynator for C#, dart analyze for mobile)",
      ],
      ["--fix", "boolean", "false", "Auto-fix detected issues in place"],
      [
        "--changed / --base <ref>",
        "boolean / string",
        "false",
        "Scope lint to branch-changed files only",
      ],
      ["--oxc / --roslynator", "boolean", "false", "Explicitly invoke oxlint or Roslynator pass"],
      ["--dry-run", "boolean", "false", "Preview what --fix would change without modifying files"],
    ],
  },
  {
    type: "heading",
    level: 3,
    titleKey: "devTools.cli.qualityCheck.cmdFormat",
    id: "format",
  },
  {
    type: "paragraph",
    contentKey: "devTools.cli.qualityCheck.cmdFormatDesc",
  },
  {
    type: "code",
    language: "bash",
    filename: "Syntax & Example",
    code: `$ scripe format [target] [--check] [--changed] [--base <ref>] [--csharpier] [--dry-run]\n\n# Real-world usage:\n$ scripe format --check --changed --base origin/development`,
  },
  {
    type: "table",
    headers: ["Parameter / Flag", "Type", "Default", "Description"],
    rows: [
      [
        "[target]",
        "frontend | backend | docs | mobile",
        "all",
        "Target subsystem (CSharpier for C#, oxfmt+oxlint for TS, dart format for mobile)",
      ],
      ["--check", "boolean", "false", "Verify-only mode (exits non-zero if unformatted)"],
      [
        "--changed / --base <ref>",
        "boolean / string",
        "false",
        "Format or verify only files modified against the git base ref",
      ],
      [
        "--csharpier / --dry-run",
        "boolean",
        "false",
        "Target CSharpier directly or preview changes without writing",
      ],
    ],
  },
  {
    type: "heading",
    level: 3,
    titleKey: "devTools.cli.qualityCheck.cmdAnalyze",
    id: "analyze",
  },
  {
    type: "paragraph",
    contentKey: "devTools.cli.qualityCheck.cmdAnalyzeDesc",
  },
  {
    type: "code",
    language: "bash",
    filename: "Syntax & Example",
    code: `$ scripe analyze [target] [--size] [--deps]\n\n# Real-world usage:\n$ scripe analyze frontend --size`,
  },
  {
    type: "table",
    headers: ["Parameter / Flag", "Type", "Default", "Description"],
    rows: [
      ["[target]", "frontend | backend", "frontend", "Target subsystem"],
      ["--size", "boolean", "true", "Show bundle size table and React + Vite route chunks"],
      ["--deps", "boolean", "false", "Show dependency count breakdown per module"],
    ],
  },
  {
    type: "info",
    variant: "info",
    titleKey: "devTools.cli.qualityCheck.title",
    contentKey: "devTools.cli.qualityCheck.description",
  },
];

registerPage({
  slug: "dev-tools/cli/quality-check",
  titleKey: "devTools.cli.qualityCheck.title",
  descriptionKey: "devTools.cli.qualityCheck.description",
  category: "dev-tools",
  order: 10,
  sections,
  relatedSlugs: [
    "dev-tools/cli/scaffolding-module",
    "dev-tools/cli/scaffolding-blueprint",
    "dev-tools/cli/codegen-domain",
  ],
  lastUpdated: "2026-03-03",
});
