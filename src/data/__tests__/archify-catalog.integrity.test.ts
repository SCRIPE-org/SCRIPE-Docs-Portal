import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ARCHIFY_CATALOG, ARCHIFY_PILLAR_META, ARCHIFY_TOTAL_COUNT } from "../archify-catalog";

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

  it("registers the SCRIPE-842 / SCRIPE-786 platform-modernization-architecture explainer with valid HTML, spec, delivery receipt, and GitHub @source links", () => {
    const entry = ARCHIFY_CATALOG.find((item) => item.id === "platform-modernization-architecture");
    expect(entry).toBeDefined();
    expect(entry?.pillar).toBe("fullstack");
    expect(entry?.mode).toBe("explainer");
    expect(entry?.htmlUrl).toBe("/archify-hub/platform-modernization-architecture.html");
    expect(entry?.specUrl).toBe(
      "/archify-hub/specs/platform-modernization-architecture.archify.md",
    );

    const htmlPath = path.join(PUBLIC_DIR, entry!.htmlUrl.replace(/^\//, ""));
    const specPath = path.join(PUBLIC_DIR, entry!.specUrl.replace(/^\//, ""));
    const receiptPath = path.join(
      PUBLIC_DIR,
      "archify-hub",
      "platform-modernization-architecture.delivery.json",
    );
    expect(existsSync(htmlPath), `Missing compiled HTML artifact at ${htmlPath}`).toBe(true);
    expect(statSync(htmlPath).size).toBeGreaterThan(100_000);
    expect(existsSync(specPath), `Missing Archify spec source at ${specPath}`).toBe(true);
    expect(statSync(specPath).size).toBeGreaterThan(2_000);
    expect(existsSync(receiptPath), `Missing delivery receipt at ${receiptPath}`).toBe(true);

    const specText = readFileSync(specPath, "utf8");
    const sourceUrls = specText
      .split(/\r?\n/)
      .filter((line) => line.startsWith("@source "))
      .map((line) => line.match(/url=(\S+)/)?.[1] ?? "");
    expect(sourceUrls.length).toBeGreaterThanOrEqual(5);
    for (const url of sourceUrls) {
      expect(url.startsWith("https://github.com/SCRIPE-org/")).toBe(true);
    }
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

  it("keeps ARCHIFY_PILLAR_META counts and ARCHIFY_TOTAL_COUNT synchronized with catalog entries", () => {
    const fullstackEntries = ARCHIFY_CATALOG.filter((item) => item.pillar === "fullstack");
    const backendEntries = ARCHIFY_CATALOG.filter((item) => item.pillar === "backend");
    const frontendEntries = ARCHIFY_CATALOG.filter((item) => item.pillar === "frontend");
    expect(ARCHIFY_PILLAR_META.fullstack.count).toBe(fullstackEntries.length);
    expect(ARCHIFY_PILLAR_META.backend.count).toBe(backendEntries.length);
    expect(ARCHIFY_PILLAR_META.frontend.count).toBe(frontendEntries.length);
    expect(ARCHIFY_TOTAL_COUNT).toBe(ARCHIFY_CATALOG.length);
  });
});
