import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ARCHIFY_CATALOG, ARCHIFY_PILLAR_META } from "../archify-catalog";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

describe("Archify SSOT catalog registration & asset integrity", () => {
  it("registers the ADR-050 enterprise-architecture-integrity-hardening explainer with valid HTML and spec assets", () => {
    const entry = ARCHIFY_CATALOG.find(
      (item) => item.id === "enterprise-architecture-integrity-hardening",
    );
    expect(entry).toBeDefined();
    expect(entry?.pillar).toBe("fullstack");
    expect(entry?.mode).toBe("explainer");
    expect(entry?.htmlUrl).toBe("/archify-hub/enterprise-architecture-integrity-hardening.html");
    expect(entry?.specUrl).toBe(
      "/archify-hub/specs/enterprise-architecture-integrity-hardening.archify.md",
    );

    const htmlPath = path.join(PUBLIC_DIR, entry!.htmlUrl.replace(/^\//, ""));
    const specPath = path.join(PUBLIC_DIR, entry!.specUrl.replace(/^\//, ""));
    expect(existsSync(htmlPath), `Missing compiled HTML artifact at ${htmlPath}`).toBe(true);
    expect(statSync(htmlPath).size).toBeGreaterThan(10_000);
    expect(existsSync(specPath), `Missing Archify spec source at ${specPath}`).toBe(true);
    expect(statSync(specPath).size).toBeGreaterThan(500);
  });

  it("ensures every registered Archify catalog entry points to existing local HTML and spec files", () => {
    const missingAssets: string[] = [];
    for (const item of ARCHIFY_CATALOG) {
      const htmlPath = path.join(PUBLIC_DIR, item.htmlUrl.replace(/^\//, ""));
      const specPath = path.join(PUBLIC_DIR, item.specUrl.replace(/^\//, ""));
      if (!existsSync(htmlPath)) missingAssets.push(`${item.id}: htmlUrl -> ${item.htmlUrl}`);
      if (!existsSync(specPath)) missingAssets.push(`${item.id}: specUrl -> ${item.specUrl}`);
    }
    expect(missingAssets).toEqual([]);
  });

  it("keeps ARCHIFY_PILLAR_META fullstack count synchronized with catalog entries", () => {
    const fullstackEntries = ARCHIFY_CATALOG.filter((item) => item.pillar === "fullstack");
    expect(ARCHIFY_PILLAR_META.fullstack.count).toBe(fullstackEntries.length);
  });
});
