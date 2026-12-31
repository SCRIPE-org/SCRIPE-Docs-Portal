import { describe, expect, it } from "vitest";
import "../data/content/registry";
import { DocsRepository } from "../data/repositories/DocsRepository";
import {
  allDocsAr,
  allDocsDe,
  allDocsEn,
  allDocsEs,
  allDocsFr,
  allDocsRu,
  allDocsZh,
} from "./docs-registry";

const docs = new DocsRepository();

const webhookPages = [
  "commercial/webhook-integration",
  "api-reference/webhook-email-api",
  "features/webhook-system",
  "modules/webhooks",
] as const;

const portalRegistries = [
  ["en", allDocsEn],
  ["ar", allDocsAr],
  ["de", allDocsDe],
  ["es", allDocsEs],
  ["fr", allDocsFr],
  ["ru", allDocsRu],
  ["zh", allDocsZh],
] as const;

const bannedWebhookPatterns = [
  /X-Webhook-Signature-Old/i,
  /X-Webhook-Retry/i,
  /\/api\/webhooks\b/,
  /\/delivery-logs\b/,
  /\/available-events\b/,
  /\bwebhooks\.edit\b/i,
  /\bWebhooks\.(View|Create|Update|Delete)\b/,
  /\btenant\.settings_changed\b/,
  /\btenant\.deactivated\b/,
  /\baudit\.security_event\b/,
  /\brole\.permissions_changed\b/,
  /\brole\.permissions\.changed\b/,
  /\bauth\.login\.failed\b/,
  /\bentity\.created\/updated\/deleted\b/,
  /\bIncludeChildren\b/,
  /"secret":\s*"whsec_/i,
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

function getPageOrThrow(slug: (typeof webhookPages)[number]) {
  const page = docs.getPage(slug);
  if (!page) throw new Error(`Missing webhook doc page: ${slug}`);
  return page;
}

function expectNoBannedPatterns(values: readonly string[]) {
  for (const value of values) {
    for (const pattern of bannedWebhookPatterns) {
      expect(value).not.toMatch(pattern);
    }
  }
}

describe("Webhook docs contract & W3-W5 structural parity (SCRIPE-901)", () => {
  it("eliminates all legacy endpoints, events, and deprecated headers across all 4 webhook pages", () => {
    for (const slug of webhookPages) {
      const page = getPageOrThrow(slug);
      expectNoBannedPatterns(collectLeafStrings(page.sections));
    }
  });

  it("keeps commercial/webhook-integration aligned with real v1 routes, retry delays, and curated events", () => {
    const page = getPageOrThrow("commercial/webhook-integration");
    const anchors = page.sections.flatMap((sec) => (sec.type === "heading" ? [sec.id] : []));
    expect(anchors).toEqual(["events", "security", "retry", "logs", "management"]);

    const endpoints = page.sections.flatMap((sec) =>
      sec.type === "api-table" ? sec.endpoints : [],
    );
    expect(endpoints.length).toBeGreaterThanOrEqual(8);
    for (const endpoint of endpoints) {
      expect(endpoint.path).toMatch(/^\/api\/v1\/webhooks(\/|$)/);
      expect(endpoint.permission).toMatch(/^webhooks\.(view|create|update|delete)$/);
      if (endpoint.method === "GET") expect(endpoint.permission).toBe("webhooks.view");
    }
    expect(endpoints).toContainEqual(
      expect.objectContaining({
        method: "POST",
        path: "/api/v1/webhooks/{id}/test",
        permission: "webhooks.update",
      }),
    );

    const securityCode = page.sections.find((sec) => sec.type === "code");
    expect(securityCode?.type).toBe("code");
    if (securityCode?.type === "code") {
      for (const term of [
        "X-Webhook-Signature",
        "X-Webhook-Timestamp",
        "X-Webhook-Event",
        "X-Webhook-Delivery",
        "X-Webhook-Attempt",
        "X-Webhook-Id",
        "{X-Webhook-Timestamp}.{rawBody}",
      ]) {
        expect(securityCode.code).toContain(term);
      }
    }

    const sectionStrings = collectLeafStrings(page.sections);
    for (const term of [
      "tenant.suspended",
      "role.updated",
      "security.login_failed",
      "audit.action",
      "timeoutSeconds 1–60",
      "initialRetryDelaySeconds 1–300",
      "20s Exponential",
      "40s Exponential",
      "maxRetryDelaySeconds (10–86,400s",
      "Pending, Delivered, Retrying, DeadLettered, Failed",
      "2,048 chars",
    ]) {
      expect(sectionStrings.some((s) => s.includes(term))).toBe(true);
    }

    for (const path of [
      "/api/v1/webhooks/{id}",
      "/api/v1/webhooks/events",
      "/api/v1/webhooks/summary",
      "/api/v1/webhooks/deliveries/recent",
      "/api/v1/webhooks/{id}/audit",
    ]) {
      expect(endpoints).toContainEqual(
        expect.objectContaining({ method: "GET", path, permission: "webhooks.view" }),
      );
    }
  });

  it("keeps api-reference/webhook-email-api aligned with server-generated secrets and payload format", () => {
    const page = getPageOrThrow("api-reference/webhook-email-api");
    const tabs = page.sections.flatMap((sec) => (sec.type === "tabs" ? sec.tabs : []));
    const createTab = tabs.find((tab) => tab.label === "Create Webhook");
    const payloadTab = tabs.find((tab) => tab.label === "Webhook Payload");
    expect(createTab?.filename).toBe("POST /api/v1/webhooks — Request");
    expect(payloadTab).toBeDefined();

    const parsedCreate = JSON.parse(createTab?.code ?? "null") as Record<string, unknown>;
    expect(parsedCreate).toMatchObject({
      url: expect.stringMatching(/^https:\/\//),
      scope: "tenant_only",
      maxRetries: 3,
      maxConsecutiveFailures: 10,
    });
    expect(parsedCreate).not.toHaveProperty("secret");
    expect(parsedCreate).not.toHaveProperty("isActive");
    expect(parsedCreate.events).toContain("tenant.updated");

    const payloadCode = payloadTab?.code ?? "";
    for (const term of [
      "X-Webhook-Signature",
      "X-Webhook-Timestamp",
      "X-Webhook-Event",
      "X-Webhook-Delivery",
      "X-Webhook-Attempt",
      "X-Webhook-Id",
      "{X-Webhook-Timestamp}.{rawBody}",
      "••••••••",
    ]) {
      expect(payloadCode).toContain(term);
    }
    expect(payloadCode).not.toMatch(/"signature"\s*:/);

    const sectionStrings = collectLeafStrings(page.sections);
    expect(sectionStrings).toContain("tenant.updated");
    expect(sectionStrings).toContain("role.updated");
  });

  it("keeps features/webhook-system aligned with W3-W5 entities, dual-sig verification, and controller routes", () => {
    const page = getPageOrThrow("features/webhook-system");
    const anchors = page.sections.flatMap((sec) => (sec.type === "heading" ? [sec.id] : []));
    expect(anchors).toEqual([
      "architecture",
      "entity",
      "hmac",
      "secret-rotation",
      "include-children",
      "circuit-breaker",
      "retry",
      "delivery-logs",
      "events",
      "management-endpoints",
      "operations-endpoints",
    ]);

    const codeBlocks = page.sections
      .filter((sec) => sec.type === "code")
      .map((sec) => (sec.type === "code" ? sec.code : ""))
      .join("\n");
    for (const term of [
      "[MaxLength(2048)]",
      "[AuditRedacted] [MaxLength(128)]",
      "public string[] Events",
      "public int MaxRetries { get; set; } = 3;",
      "CryptographicOperations.FixedTimeEquals",
      "X-Webhook-Signature",
      "X-Webhook-Id",
    ]) {
      expect(codeBlocks).toContain(term);
    }

    const endpoints = page.sections.flatMap((sec) =>
      sec.type === "api-table" ? sec.endpoints : [],
    );
    for (const ep of endpoints) {
      expect(ep.path).toMatch(/^\/api\/v1\/webhooks(\/|$)/);
      expect(ep.permission).toMatch(/^webhooks\.(view|create|update|delete)$/);
    }
    expect(endpoints).toContainEqual(
      expect.objectContaining({
        method: "PATCH",
        path: "/api/v1/webhooks/{id}/toggle",
        permission: "webhooks.update",
      }),
    );
    expect(endpoints).toContainEqual(
      expect.objectContaining({
        method: "GET",
        path: "/api/v1/webhooks/{id}/logs",
        permission: "webhooks.view",
      }),
    );
    expect(endpoints).toContainEqual(
      expect.objectContaining({
        method: "GET",
        path: "/api/v1/webhooks/events",
        permission: "webhooks.view",
      }),
    );
    expect(endpoints).toContainEqual(
      expect.objectContaining({
        method: "POST",
        path: "/api/v1/webhooks/dead-letters/{logId}/replay",
        permission: "webhooks.update",
      }),
    );
  });

  it("keeps modules/webhooks anchors and dual-signature code example intact", () => {
    const page = getPageOrThrow("modules/webhooks");
    const anchors = page.sections.flatMap((sec) => (sec.type === "heading" ? [sec.id] : []));
    expect(anchors).toEqual(["engine", "payload", "retry", "security", "registering"]);

    const codeBlock = page.sections.find((sec) => sec.type === "code");
    expect(codeBlock?.type).toBe("code");
    if (codeBlock?.type === "code") {
      expect(codeBlock.code).toContain("sha256=<current>,sha256=<previous>");
    }
  });
});

describe("Webhook docs 7-language locale parity & contract terminology (SCRIPE-901)", () => {
  const sections: ReadonlyArray<{
    readonly name: string;
    readonly getSection: (registry: (typeof portalRegistries)[number][1]) => Record<string, string>;
    readonly translatedKeys: readonly string[];
    readonly requiredTerms: ReadonlyArray<readonly [key: string, terms: readonly string[]]>;
  }> = [
    {
      name: "commercial.webhookIntegration",
      getSection: (reg) => reg.commercial.webhookIntegration as Record<string, string>,
      translatedKeys: [
        "description",
        "eventsTitle",
        "intro",
        "logsTitle",
        "managementTitle",
        "retryContent",
        "retryTitle",
        "securityContent",
        "securityTitle",
        "title",
      ],
      requiredTerms: [
        ["intro", ["HTTPS", "SSRF", "customer_account.created", "customer_account.invited"]],
        ["retryContent", ["MaxRetries", "3", "10", "30", "4xx", "429", "409"]],
        [
          "securityContent",
          ["{X-Webhook-Timestamp}.{rawBody}", "HMAC-SHA256", "GET", "24", "X-Webhook-Signature"],
        ],
      ],
    },
    {
      name: "apiReference.webhookEmailApi",
      getSection: (reg) => reg.apiReference.webhookEmailApi as Record<string, string>,
      translatedKeys: [
        "webhooksIntro",
        "listWebhooksDesc",
        "createWebhookDesc",
        "updateWebhookDesc",
      ],
      requiredTerms: [
        [
          "webhooksIntro",
          [
            "HTTPS",
            "SSRF",
            "HMAC-SHA256",
            "{X-Webhook-Timestamp}.{rawBody}",
            "customer_account.created",
          ],
        ],
        ["createWebhookDesc", ["HMAC-SHA256", "201 Created"]],
        ["updateWebhookDesc", ["HTTPS"]],
      ],
    },
    {
      name: "features.webhookSystem",
      getSection: (reg) => reg.features.webhookSystem as Record<string, string>,
      translatedKeys: [
        "description",
        "architectureIntro",
        "hmacIntro",
        "secretRotationIntro",
        "includeChildrenTitle",
        "includeChildrenIntro",
        "retryIntro",
        "deliveryLogsIntro",
      ],
      requiredTerms: [
        ["hmacIntro", ["HMAC-SHA256", "{X-Webhook-Timestamp}.{rawBody}", "GET"]],
        ["secretRotationIntro", ["24", "X-Webhook-Signature", "sha256="]],
        [
          "includeChildrenIntro",
          ["WebhookScope", "TenantOnly", "TenantWithChildren", "PlatformOnly", "AllTenants"],
        ],
        [
          "retryIntro",
          ["MaxRetries", "408", "429", "Retry-After", "5xx", "4xx", "DeadLettered", "409"],
        ],
      ],
    },
    {
      name: "modules.webhooks",
      getSection: (reg) => reg.modules.webhooks as Record<string, string>,
      translatedKeys: ["payloadContent", "retryContent", "securityContent", "signatureWarning"],
      requiredTerms: [
        [
          "payloadContent",
          ["X-Webhook-Timestamp", "HMAC-SHA256", "X-Webhook-Signature", "sha256=", "24"],
        ],
        ["retryContent", ["MaxRetries", "10", "60", "5", "30", "4xx", "429", "Retry-After", "409"]],
        ["securityContent", ["AES-256-GCM", "GET"]],
        ["signatureWarning", ["GET"]],
      ],
    },
  ];

  for (const spec of sections) {
    const enSection = spec.getSection(allDocsEn);
    const enKeys = Object.keys(enSection).sort();

    for (const [lang, registry] of portalRegistries) {
      it(`maintains 100% key parity, non-EN localization, and clean contracts for ${spec.name} in ${lang}`, () => {
        const current = spec.getSection(registry);
        expect(Object.keys(current).sort()).toEqual(enKeys);

        for (const key of enKeys) {
          const val = current[key];
          expect(typeof val).toBe("string");
          expect(val.trim().length).toBeGreaterThan(0);
          expectNoBannedPatterns([val]);
        }

        if (lang !== "en") {
          for (const key of spec.translatedKeys) {
            expect(current[key]).not.toBe(enSection[key]);
          }
        }

        for (const [key, terms] of spec.requiredTerms) {
          for (const term of terms) {
            expect(current[key]).toContain(term);
          }
        }
      });
    }
  }
});
