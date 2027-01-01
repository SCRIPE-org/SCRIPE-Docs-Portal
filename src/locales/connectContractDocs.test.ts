import { describe, expect, it } from "vitest";
import "../data/content/registry";
import { DocsRepository } from "../data/repositories/DocsRepository";
import {
  allDocsEn,
  allDocsAr,
  allDocsDe,
  allDocsEs,
  allDocsFr,
  allDocsRu,
  allDocsZh,
} from "./docs-registry";

const docs = new DocsRepository();
const page = docs.getPage("modules/integrations-overview");
if (!page) throw new Error("CONNECT guide missing from the portal registry");
const operations = page.sections.flatMap((section) =>
  section.type === "api-table" ? section.endpoints : [],
);

describe("CONNECT management reference", () => {
  it("keeps existing links and separates the read-only Venue example", () => {
    for (const slug of page.relatedSlugs ?? []) expect(docs.getPage(slug)).toBeDefined();
    const anchors = page.sections.flatMap((section) =>
      section.type === "heading" ? [section.id] : [],
    );
    expect(new Set(anchors).size).toBe(anchors.length);
    expect(anchors).toEqual(
      expect.arrayContaining([
        "integrations-architecture",
        "domain-entities",
        "auth-ratelimit-pipeline",
        "api-endpoints",
      ]),
    );
    expect(page.sections).toContainEqual(
      expect.objectContaining({
        type: "code",
        code: "GET /api/v1/reservations/{id}/operational-detail",
      }),
    );
  });

  it("distinguishes revocation, deletion, secret rotation and replay", () => {
    const grants = new Map(operations.map((row) => [row.method + " " + row.path, row.permission]));
    expect(grants.size).toBe(32);
    expect(operations).toHaveLength(grants.size);
    expect(grants.get("POST /api/v1/integrations/apikeys")).toBe("apikeys.create");
    expect(grants.get("GET /api/v1/integrations/apikeys/{id}/endpoints")).toBe("apikeys.view");
    expect(grants.get("POST /api/v1/integrations/apikeys/{id}/rotate")).toBe("apikeys.update");
    expect(grants.get("DELETE /api/v1/integrations/apikeys/{id}")).toBe("apikeys.delete");
    expect(grants.get("DELETE /api/v1/integrations/apikeys/{id}/permanent")).toBe("apikeys.delete");
    expect(grants.get("GET /api/v1/webhooks/{id}")).toBe("webhooks.view");
    expect(grants.get("POST /api/v1/webhooks/{id}/rotate-secret")).toBe("webhooks.update");
    expect(grants.get("POST /api/v1/webhooks/dead-letters/{logId}/replay")).toBe("webhooks.update");
    for (const row of operations) {
      expect(row.path).toMatch(/^\/api\/v1\/(integrations|webhooks)(\/|$)/);
      expect(row.path).not.toMatch(/api-keys|\/scopes/);
      expect(row.permission).toMatch(
        /^(integrations|webhooks|apikeys)\.(view|create|update|delete)$/,
      );
      if (row.method === "GET") expect(row.permission).toMatch(/\.view$/);
    }
  });

  for (const [lang, registry] of Object.entries({
    en: allDocsEn,
    ar: allDocsAr,
    de: allDocsDe,
    es: allDocsEs,
    fr: allDocsFr,
    ru: allDocsRu,
    zh: allDocsZh,
  })) {
    it(`documents the current session claims and operational policy in ${lang}`, () => {
      const {
        workforce,
        customer,
        membership,
        booking,
        managementIntro,
        scope,
        badKeyTitle,
        unavailableTitle,
      } = registry.modules.integrations.overview;
      expect(scope).toContain("modules/scripe-connect");
      expect(badKeyTitle).toContain("401");
      expect(unavailableTitle).toContain("503");
      expect(workforce).toContain("principal_type=user");
      expect(workforce).toContain("operational_user=true");
      expect(workforce).not.toContain("operational_user=false");
      expect(customer).toContain("principal_type=customer_account");
      expect(customer).toContain("operational_user=false");
      expect(customer).not.toContain("operational_user=true");
      expect(membership).toContain("operational_user");
      expect(membership).toContain("identity_context.switch");
      expect(membership).toContain("tenants.drill_down");
      expect(booking).toContain("OperationalUserOnly");
      expect(managementIntro).toContain("OperationalUserOnly");
      expect(managementIntro).toContain("X-API-Key");
      expect([workforce, customer, membership, booking, managementIntro].join(" ")).not.toMatch(
        /AdminOnly|admin=(true|false)/,
      );
    });

    it(`guides API key creation through four localized steps in ${lang}`, () => {
      const { overview } = registry.modules.integrations;
      const start = page.sections.findIndex(
        (section) => section.type === "heading" && section.id === "api-key-creation",
      );
      expect(start).toBeGreaterThan(0);
      const fields = ["keyBasics", "keyPermissions", "keySecurity", "keyReview"] as const;
      expect(page.sections[start]).toMatchObject({
        titleKey: "modules.integrations.overview.keySetupTitle",
      });
      expect(page.sections[start + 1]).toEqual({
        type: "step-guide",
        steps: fields.map((field) => ({
          titleKey: `modules.integrations.overview.${field}Title`,
          contentKey: `modules.integrations.overview.${field}`,
        })),
      });
      expect(page.sections[start + 2]).toMatchObject({ id: "api-key-recovery" });
      for (const key of [
        "keySetupTitle",
        ...fields,
        ...fields.map((field) => `${field}Title` as const),
      ] as const) {
        expect(overview[key]).toMatch(/\S/);
        if (lang !== "en")
          expect(overview[key]).not.toBe(allDocsEn.modules.integrations.overview[key]);
      }
      expect(overview.keyBasics).toMatch(/100.*500/);
      expect(overview.keyPermissions).toContain("200");
      expect(overview.keySecurity).toMatch(/\b30\b.*\b90\b.*\b365\b/);
      // Compare numeric bounds independently of each language’s thousands separator.
      const security = overview.keySecurity.replace(/(?<=\d)[,.\u00a0\u202f ](?=\d{3}\b)/gu, "");
      expect(security).toMatch(/\b0\b.*\b2147483647\b.*\b0\b/);
      for (const term of ["Enter", "IPv4", "IPv6", "CIDR", "/128", "200"]) {
        expect(overview.keySecurity).toContain(term);
      }
      expect(overview.keyIssued).toContain("422");
    });

    it(`keeps server-only request guidance and the header contract in ${lang}`, () => {
      const { overview } = registry.modules.integrations;
      const index = page.sections.findIndex(
        (section) => section.type === "heading" && section.id === "api-key-usage",
      );
      expect(index).toBeGreaterThan(0);
      expect(page.sections[index]).toMatchObject({
        titleKey: "modules.integrations.overview.keyUsageTitle",
      });
      const fields = ["keyUsageEndpoint", "keyUsageSetup", "keyUsageRequest"] as const;
      const guide = page.sections[index + 1];
      expect(page.sections[index + 2]).toMatchObject({
        type: "info",
        titleKey: "modules.integrations.overview.reviewTitle",
      });
      expect(guide).toMatchObject({
        type: "step-guide",
        steps: fields.map((field) => ({
          titleKey: `modules.integrations.overview.${field}Title`,
          contentKey: `modules.integrations.overview.${field}`,
        })),
      });
      if (guide.type !== "step-guide") throw new Error("Missing request guide");
      expect(guide.steps[1]).toMatchObject({
        codeLanguage: "powershell",
        code: "$env:SCRIPE_API_URL = Read-Host 'SCRIPE_API_URL'",
      });
      for (const field of [
        "keyUsageTitle",
        ...fields,
        ...fields.map((field) => `${field}Title` as const),
      ] as const) {
        expect(overview[field]).toMatch(/\S/);
        if (lang !== "en")
          expect(overview[field]).not.toBe(allDocsEn.modules.integrations.overview[field]);
      }
      for (const term of ["SCRIPE_API_URL", "HTTPS", "GET"]) {
        expect(overview.keyUsageEndpoint).toContain(term);
      }
      for (const term of ["SCRIPE_API_KEY", "SCRIPE_API_URL", "PowerShell"]) {
        expect(overview.keyUsageSetup).toContain(term);
      }
      expect(overview.keyUsageRequest).toContain("X-API-Key");
      expect(overview.keyUsageRequest).toContain("HTTP");
      expect(fields.map((field) => overview[field]).join(" ")).not.toMatch(
        /\bBearer\b|[?&](api[-_]?key|token)=|SCRIPE_API_KEY\s*=|https?:\/\//i,
      );
    });

    it(`keeps API key recovery next to credential guidance in ${lang}`, () => {
      const { overview } = registry.modules.integrations;
      expect(page.sections).toContainEqual(
        expect.objectContaining({
          type: "heading",
          id: "api-key-recovery",
          titleKey: "modules.integrations.overview.keyRecoveryTitle",
        }),
      );
      for (const field of [
        "keyRecoveryTitle",
        "keyIssued",
        "keyRotationReceipt",
        "keyRejected",
        "keyUnconfirmed",
        "keyReadback",
        "keyRetirement",
      ] as const) {
        const copy = overview[field];
        expect(copy).toEqual(expect.stringMatching(/\S/));
        if (lang !== "en") expect(copy).not.toBe(allDocsEn.modules.integrations.overview[field]);
        if (field !== "keyRecoveryTitle") {
          expect(page.sections).toContainEqual({
            type: "paragraph",
            contentKey: `modules.integrations.overview.${field}`,
          });
        }
      }
      expect(overview.keyRotationReceipt).toContain("GET");
      expect(overview.keyRotationReceipt).toContain("POST");
      expect(overview.keyRejected).toContain("422");
      expect(overview.keyRetirement).toContain("401");
      for (const term of ["PUT", "204", "GET", "503"]) {
        expect(overview.keyReadback).toContain(term);
      }
    });

    it(`provides local operation descriptions and preserves caller boundaries in ${lang}`, () => {
      const { overview, api } = registry.modules.integrations;
      expect(Object.keys(api).sort()).toEqual(
        operations.map((op) => op.descriptionKey.split(".").at(-1)).sort(),
      );
      for (const [action, description] of Object.entries(api)) {
        expect(description).toEqual(expect.stringMatching(/\S/));
        if (lang !== "en")
          expect(description).not.toBe(Reflect.get(allDocsEn.modules.integrations.api, action));
      }
      expect(api.ReplayAllDeadLetters).toContain("100");
      const { webhooks } = registry.modules;
      for (const header of [
        "X-Webhook-Signature",
        "X-Webhook-Timestamp",
        "sha256=",
        "HMAC-SHA256",
      ]) {
        expect(webhooks.payloadContent).toContain(header);
      }
      expect(webhooks.engineContent).toContain("X-Webhook-Delivery");
      expect(webhooks.retryContent).toContain("MaxRetries");
      expect(overview.booking).toContain("reservations.view");
      expect(overview.badKeyTitle).toContain("X-API-Key");
      expect(overview.limits).toContain("Retry-After");
      for (const key of ["discoveryTitle", "discoveryIntro", "kitAndVaultIntro"] as const) {
        const text = Reflect.get(overview, key) as string;
        expect(text).toEqual(expect.stringMatching(/\S/));
        if (lang !== "en")
          expect(text).not.toBe(Reflect.get(allDocsEn.modules.integrations.overview, key));
      }
      for (const term of [
        "/api/v1/integrations/connect/whoami",
        "Cache-Control: no-store",
        "ApiKey.Required",
        "/api/v1/integrations/apikeys/{id}/endpoints",
        "apikeys.view",
        "[OperationalUserOnly]",
        "[PlatformUserPolicy]",
        "[InternalServiceOnly]",
      ]) {
        expect(Reflect.get(overview, "discoveryIntro")).toContain(term);
      }
      for (const term of [
        "Not exposed",
        "REPLACE_WITH_YOUR_SCRIPE_API_KEY",
        "canonicalApiBaseUrl",
        "whoamiPath",
        "Copy snippet",
        "Copy AI prompt",
        "Rust",
        "Ruby",
      ]) {
        expect(Reflect.get(overview, "kitAndVaultIntro")).toContain(term);
      }
      expect(api.GetApiKeyEndpoints).toContain("v1");
      expect(api.TestSubscription).toContain("webhook.test");
      expect(api.TestSubscription).toContain("Webhook.InvalidEventType");
    });
  }
});

const portalRegistries = [
  ["en", allDocsEn],
  ["ar", allDocsAr],
  ["de", allDocsDe],
  ["es", allDocsEs],
  ["fr", allDocsFr],
  ["ru", allDocsRu],
  ["zh", allDocsZh],
] as const;

const ecosystemExpectedKeys = [
  "title",
  "description",
  "intro",
  "statApi",
  "statSecurity",
  "statAuthLatency",
  "statPortal",
  "valueTitle",
  "featKeyManagement",
  "featKeyManagementDesc",
  "featScopeDelegation",
  "featScopeDelegationDesc",
  "featQuotaEnforcement",
  "featQuotaEnforcementDesc",
  "featApiTelemetry",
  "featApiTelemetryDesc",
  "featPartnerEcosystem",
  "featPartnerEcosystemDesc",
  "featIpWhitelisting",
  "featIpWhitelistingDesc",
  "ctaTitle",
  "ctaSubtitle",
  "ctaPrimary",
  "ctaSecondary",
] as const;

const forbiddenApiKeyPatterns = [
  /sk_live_/i,
  /sk_test_/i,
  /live and test/i,
  /api\.scripe\.org/i,
  /@scripe\/sdk/i,
];

function collectLeafStrings(node: unknown): string[] {
  if (typeof node === "string") return [node];
  if (Array.isArray(node)) return node.flatMap(collectLeafStrings);
  if (node && typeof node === "object") {
    return Object.values(node).flatMap(collectLeafStrings);
  }
  return [];
}

describe("API Keys commercial ecosystem 7-language contract parity", () => {
  const enEcosystem = allDocsEn.commercial.integrationsEcosystem as Record<string, string>;

  for (const [lang, registry] of portalRegistries) {
    it(`aligns all 24 commercial.integrationsEcosystem keys and bans stale prefixes in ${lang}`, () => {
      const ecosystem = registry.commercial.integrationsEcosystem as Record<string, string>;
      expect(Object.keys(ecosystem).sort()).toEqual([...ecosystemExpectedKeys].sort());
      expect(ecosystem).not.toHaveProperty("featApiKeys");

      for (const key of ecosystemExpectedKeys) {
        const value = ecosystem[key];
        expect(typeof value).toBe("string");
        expect(value.trim().length).toBeGreaterThan(0);

        if (lang !== "en") {
          expect(value).not.toBe(enEcosystem[key]);
        }

        for (const pattern of forbiddenApiKeyPatterns) {
          expect(value).not.toMatch(pattern);
        }
      }
    });
  }
});

describe("API Keys technical contract & URL provenance parity", () => {
  it("wires #api-key-usage anchor and new overview contract keys in page.sections", () => {
    expect(page.sections.some((section) => section.id === "api-key-usage")).toBe(true);

    const sectionStrings = collectLeafStrings(page.sections);
    for (const expectedKey of [
      "modules.integrations.overview.keyIdentity",
      "modules.integrations.overview.keyQuotaConfig",
      "modules.integrations.overview.keyScopePolicy",
    ]) {
      expect(sectionStrings).toContain(expectedKey);
    }

    for (const pattern of forbiddenApiKeyPatterns) {
      for (const value of sectionStrings) {
        expect(value).not.toMatch(pattern);
      }
    }
  });

  const requiredOverviewTerms: ReadonlyArray<readonly [key: string, terms: readonly string[]]> = [
    ["keyIdentity", ["sc_live_", "scr_pat_", "Authorization: Bearer"]],
    [
      "keyQuotaConfig",
      [
        "PUT /api/v1/integrations/apikeys/{id}",
        "RateLimitPerMinute",
        "100",
        "BurstAllowancePercent",
        "MonthlyQuota",
        "QuotaResetDay",
        "AlertThresholdPercent",
        "80",
      ],
    ],
    [
      "keyScopePolicy",
      ["PUT /api/v1/integrations/apikeys/{id}", "403", "POST", "IContainsSecretsInResponse"],
    ],
    ["access", ["apikeys", "integrations", "GET", "PUT"]],
    ["keyRejected", ["422", "ApiKey.QuotaExceeded", "503", "ApiKey.QuotaUnavailable"]],
    [
      "limits",
      [
        "403",
        "Integrations.ApiKeys.Enabled",
        "Integrations.Enabled",
        "429",
        "Retry-After",
        "X-RateLimit-",
        "X-Quota-",
        "503",
      ],
    ],
    [
      "managementIntro",
      ["OperationalUserOnly", "X-API-Key", "Integrations.Enabled", "Integrations.ApiKeys.Enabled"],
    ],
  ];

  for (const [lang, registry] of portalRegistries) {
    it(`preserves exact API key contracts and zero fabricated URLs across all integrations strings in ${lang}`, () => {
      const overview = registry.modules.integrations.overview as Record<string, string>;

      for (const [key, terms] of requiredOverviewTerms) {
        const text = overview[key];
        expect(typeof text).toBe("string");
        for (const term of terms) {
          expect(text).toContain(term);
        }
      }

      const allIntegrationsStrings = collectLeafStrings(registry.modules.integrations);
      for (const value of allIntegrationsStrings) {
        for (const pattern of forbiddenApiKeyPatterns) {
          expect(value).not.toMatch(pattern);
        }
      }
    });
  }
});
