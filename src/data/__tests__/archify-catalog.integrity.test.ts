import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  ARCHIFY_CATALOG,
  ARCHIFY_PILLAR_META,
  ARCHIFY_TOTAL_COUNT,
  isSafeGitRevision,
  resolveArchifySourceGithubUrl,
} from "../archify-catalog";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

describe("Archify SSOT catalog registration & asset integrity", () => {
  it("registers the SCRIPE-1107..1111 echarts-option-a-migration-and-decisions explainer with LF SHA-256 parity and pinned GitHub @source links", () => {
    const entry = ARCHIFY_CATALOG.find(
      (item) => item.id === "echarts-option-a-migration-and-decisions",
    );
    expect(entry).toBeDefined();
    expect(entry?.pillar).toBe("fullstack");
    expect(entry?.mode).toBe("explainer");
    expect(entry?.htmlUrl).toBe("/archify-hub/echarts-option-a-migration-and-decisions.html");
    expect(entry?.specUrl).toBe(
      "/archify-hub/specs/echarts-option-a-migration-and-decisions.archify.md",
    );

    const htmlPath = path.join(PUBLIC_DIR, entry!.htmlUrl.replace(/^\//, ""));
    const specPath = path.join(PUBLIC_DIR, entry!.specUrl.replace(/^\//, ""));
    const receiptPath = path.join(
      PUBLIC_DIR,
      "archify-hub",
      "echarts-option-a-migration-and-decisions.delivery.json",
    );
    expect(existsSync(htmlPath)).toBe(true);
    expect(existsSync(specPath)).toBe(true);
    expect(existsSync(receiptPath)).toBe(true);

    const htmlBuffer = readFileSync(htmlPath);
    const specBuffer = readFileSync(specPath);
    const receiptBuffer = readFileSync(receiptPath);
    expect(htmlBuffer.includes("\r\n")).toBe(false);
    expect(specBuffer.includes("\r\n")).toBe(false);
    expect(receiptBuffer.includes("\r\n")).toBe(false);

    const receipt = JSON.parse(receiptBuffer.toString("utf8")) as {
      specification: { sha256: string; bytes: number };
      artifact: { sha256: string; bytes: number };
    };
    expect(receipt.specification.bytes).toBe(specBuffer.length);
    expect(receipt.specification.sha256).toBe(
      createHash("sha256").update(specBuffer).digest("hex"),
    );
    expect(receipt.artifact.bytes).toBe(htmlBuffer.length);
    expect(receipt.artifact.sha256).toBe(createHash("sha256").update(htmlBuffer).digest("hex"));

    const sourceUrls = specBuffer
      .toString("utf8")
      .split(/\r?\n/)
      .filter((line) => line.startsWith("@source "))
      .map((line) => line.match(/url=(\S+)/)?.[1] ?? "");
    expect(sourceUrls.length).toBeGreaterThanOrEqual(9);
    for (const url of sourceUrls) {
      expect(url.startsWith("https://github.com/SCRIPE-org/")).toBe(true);
      expect(url).not.toMatch(/\/(tree|blob)\/development\//);
      expect(url).toMatch(
        /^https:\/\/github\.com\/SCRIPE-org\/SCRIPE-(?:Frontend|Backend)\/(?:tree|blob)\/(?:f9ba17ace|3542e537f|[0-9a-f]{40})\//,
      );
    }

    expect(entry!.keySources).toHaveLength(9);
    for (const src of entry!.keySources) {
      expect(resolveArchifySourceGithubUrl(entry!, src)).toMatch(
        /^https:\/\/github\.com\/SCRIPE-org\/SCRIPE-(?:Frontend|Backend)\/blob\/(?:f9ba17ace|3542e537f)\//,
      );
    }
  });

  it("links the customer session explainer to both reviewed source revisions", () => {
    const entry = ARCHIFY_CATALOG.find((item) => item.id === "customer-session");
    expect(entry?.pillar).toBe("fullstack");
    expect(entry?.mode).toBe("explainer");
    const spec = readFileSync(path.join(PUBLIC_DIR, entry!.specUrl), "utf8");
    const html = readFileSync(path.join(PUBLIC_DIR, entry!.htmlUrl), "utf8");
    for (const repo of ["SCRIPE-Backend", "SCRIPE-Frontend"] as const) {
      const revision = entry!.sourceRevisions?.[repo];
      expect(revision).toMatch(/^[0-9a-f]{40}$/);
      const url = `https://github.com/SCRIPE-org/${repo}/blob/${revision}/`;
      expect(spec).toContain(url);
      expect(html).toContain(url);
    }
    expect(entry!.keySources).toHaveLength(3);
    for (const source of entry!.keySources) {
      expect(resolveArchifySourceGithubUrl(entry!, source)).toBe(
        `https://github.com/SCRIPE-org/SCRIPE-Backend/blob/${entry!.repoCommit}/${source.slice("SCRIPE-Backend/".length)}`,
      );
    }
    expect(html).toContain("/customer-accounts/current");
  });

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

    const htmlBuffer = readFileSync(htmlPath);
    const specBuffer = readFileSync(specPath);
    const receiptBuffer = readFileSync(receiptPath);
    expect(htmlBuffer.includes("\r\n")).toBe(false);
    expect(specBuffer.includes("\r\n")).toBe(false);
    expect(receiptBuffer.includes("\r\n")).toBe(false);

    const receipt = JSON.parse(receiptBuffer.toString("utf8")) as {
      specification: { sha256: string; bytes: number };
      artifact: { sha256: string; bytes: number };
    };
    expect(receipt.specification.bytes).toBe(specBuffer.length);
    expect(receipt.specification.sha256).toBe(
      createHash("sha256").update(specBuffer).digest("hex"),
    );
    expect(receipt.artifact.bytes).toBe(htmlBuffer.length);
    expect(receipt.artifact.sha256).toBe(createHash("sha256").update(htmlBuffer).digest("hex"));

    const specText = specBuffer.toString("utf8");
    const sourceUrls = specText
      .split(/\r?\n/)
      .filter((line) => line.startsWith("@source "))
      .map((line) => line.match(/url=(\S+)/)?.[1] ?? "");
    expect(sourceUrls.length).toBeGreaterThanOrEqual(5);
    for (const url of sourceUrls) {
      expect(url.startsWith("https://github.com/SCRIPE-org/")).toBe(true);
      expect(url).not.toMatch(/\/(tree|blob)\/development\//);
    }

    const renderedSources = entry!.keySources.map((src) =>
      resolveArchifySourceGithubUrl(entry!, src),
    );
    expect(renderedSources).toEqual([
      "https://github.com/SCRIPE-org/SCRIPE/blob/7d8a89fa2/.agents/rules/archify-docs-portal-ssot.md",
      "https://github.com/SCRIPE-org/SCRIPE/blob/7d8a89fa2/.github/workflows/meta-ci.yml",
      "https://github.com/SCRIPE-org/SCRIPE-Dev-Tools/blob/f49464c42/scripe-cli/src/commands/arch-check-security-rules.ts",
      "https://github.com/SCRIPE-org/SCRIPE-Backend/blob/d61670ea9/src/Modules/Identity/Identity.Application/Commands/Auth/RefreshTokenCommandHandler.cs",
      "https://github.com/SCRIPE-org/SCRIPE-Backend/blob/d61670ea9/src/Modules/Identity/Identity.Infrastructure/Services/SecurityPolicyService.Cache.cs",
      "https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/2d767dc28/src/core/cache/effective-scope-math.ts",
    ]);
  });

  it("registers the SCRIPE-786 platform-modernization-ssot explainer with LF SHA-256 parity and pinned GitHub @source links", () => {
    const entry = ARCHIFY_CATALOG.find((item) => item.id === "platform-modernization-ssot");
    expect(entry).toBeDefined();
    expect(entry?.pillar).toBe("fullstack");
    expect(entry?.mode).toBe("explainer");
    expect(entry?.htmlUrl).toBe("/archify-hub/platform-modernization-ssot.html");
    expect(entry?.specUrl).toBe("/archify-hub/specs/platform-modernization-ssot.archify.md");

    const htmlPath = path.join(PUBLIC_DIR, entry!.htmlUrl.replace(/^\//, ""));
    const specPath = path.join(PUBLIC_DIR, entry!.specUrl.replace(/^\//, ""));
    const receiptPath = path.join(
      PUBLIC_DIR,
      "archify-hub",
      "platform-modernization-ssot.delivery.json",
    );
    expect(existsSync(htmlPath)).toBe(true);
    expect(existsSync(specPath)).toBe(true);
    expect(existsSync(receiptPath)).toBe(true);

    const htmlBuffer = readFileSync(htmlPath);
    const specBuffer = readFileSync(specPath);
    const receiptBuffer = readFileSync(receiptPath);
    expect(htmlBuffer.includes("\r\n")).toBe(false);
    expect(specBuffer.includes("\r\n")).toBe(false);
    expect(receiptBuffer.includes("\r\n")).toBe(false);

    const receipt = JSON.parse(receiptBuffer.toString("utf8")) as {
      specification: { sha256: string; bytes: number };
      artifact: { sha256: string; bytes: number };
    };
    expect(receipt.specification.bytes).toBe(specBuffer.length);
    expect(receipt.specification.sha256).toBe(
      createHash("sha256").update(specBuffer).digest("hex"),
    );
    expect(receipt.artifact.bytes).toBe(htmlBuffer.length);
    expect(receipt.artifact.sha256).toBe(createHash("sha256").update(htmlBuffer).digest("hex"));

    const sourceUrls = specBuffer
      .toString("utf8")
      .split(/\r?\n/)
      .filter((line) => line.startsWith("@source "))
      .map((line) => line.match(/url=(\S+)/)?.[1] ?? "");
    expect(sourceUrls.length).toBeGreaterThanOrEqual(10);
    for (const url of sourceUrls) {
      expect(url.startsWith("https://github.com/SCRIPE-org/")).toBe(true);
      expect(url).not.toMatch(/\/(tree|blob)\/development\//);
    }

    const renderedSources = entry!.keySources.map((src) =>
      resolveArchifySourceGithubUrl(entry!, src),
    );
    expect(renderedSources).toEqual([
      "https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/7ad5704a7/src/core/crud/components/generic-crud-view.tsx",
      "https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/7ad5704a7/src/core/ui/layout/adaptive/AdaptiveTopbar.tsx",
      "https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/7ad5704a7/src/core/record-experience/useSyncedRecordDisplayPreferences.ts",
      "https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/7ad5704a7/src/modules/shared/auth/signin/src/presentation/__tests__/governed-auth-shell.test.tsx",
      "https://github.com/SCRIPE-org/SCRIPE-Backend/blob/fd872975e/src/Modules/Identity/Identity.Application/Commands/Account/PatchAccountRecordDisplayPreferencesCommandHandler.cs",
      "https://github.com/SCRIPE-org/SCRIPE-Backend/blob/fd872975e/src/Modules/Identity/Identity.Application/Services/GovernedAuthBrandingProjector.cs",
      "https://github.com/SCRIPE-org/SCRIPE-Backend/blob/fd872975e/src/Host/API/Controllers/Customization/CustomizationController.cs",
      "https://github.com/SCRIPE-org/SCRIPE-Backend/blob/fd872975e/src/Modules/Identity/Identity.Infrastructure/Persistence/Seeding/MenuItemSeeder.LegacyRetirements.cs",
    ]);
  });

  it("resolves clean GitHub blob URLs for every catalog entry keySources link and preserves slash-named branch refs", () => {
    const validGithubBlobUrlRe = /^https:\/\/github\.com\/SCRIPE-org\/[^/\s]+\/blob\/\S+$/;
    for (const item of ARCHIFY_CATALOG) {
      for (const src of item.keySources) {
        const resolved = resolveArchifySourceGithubUrl(item, src);
        expect(resolved, `${item.id}: malformed GitHub link for ${src}`).toMatch(
          validGithubBlobUrlRe,
        );
        expect(resolved).not.toContain(" ");
      }
    }

    const crmBranchEntry = ARCHIFY_CATALOG.find(
      (item) => item.id === "scripe-internal-sovereign-tenant-architecture",
    );
    expect(crmBranchEntry).toBeDefined();
    expect(
      resolveArchifySourceGithubUrl(crmBranchEntry!, crmBranchEntry!.keySources[0]!),
    ).toContain("/blob/Update/CRM/");

    const securityBranchEntry = ARCHIFY_CATALOG.find(
      (item) => item.id === "scripe-security-remediation-program-2026-11-27",
    );
    expect(securityBranchEntry).toBeDefined();
    expect(
      resolveArchifySourceGithubUrl(securityBranchEntry!, securityBranchEntry!.keySources[0]!),
    ).toContain("/blob/security/unified-identity-platform-remediation/");

    expect(isSafeGitRevision("Update/CRM")).toBe(true);
    expect(isSafeGitRevision("security/unified-identity-platform-remediation")).toBe(true);
    expect(isSafeGitRevision("7d8a89fa2")).toBe(true);
    expect(isSafeGitRevision("4fcda4873 / 02f123a06 / 98d114b")).toBe(false);
    expect(isSafeGitRevision("working-tree evidence")).toBe(false);
    expect(isSafeGitRevision("/leading-slash")).toBe(false);
    expect(isSafeGitRevision("trailing-slash/")).toBe(false);
    expect(isSafeGitRevision("double//slash")).toBe(false);
    expect(isSafeGitRevision("parent..ref")).toBe(false);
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
