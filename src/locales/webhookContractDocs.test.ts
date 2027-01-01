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
  /X-SCRIPE-Signature/i,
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

describe("Webhook docs contract & multi-language structural parity (SCRIPE-901)", () => {
  it("eliminates all legacy endpoints, events, and deprecated headers across all 4 webhook pages", () => {
    for (const slug of webhookPages) {
      const page = getPageOrThrow(slug);
      expectNoBannedPatterns(collectLeafStrings(page.sections));
    }
  });

  it("bans legacy X-SCRIPE-Signature across every registered page and 7-language registry", () => {
    for (const page of docs.getAllPages()) {
      for (const value of collectLeafStrings(page.sections)) {
        expect(value).not.toMatch(/X-SCRIPE-Signature/i);
      }
    }
    for (const [, registry] of portalRegistries) {
      for (const value of collectLeafStrings(registry)) {
        expect(value).not.toMatch(/X-SCRIPE-Signature/i);
      }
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
      "samplePayloadJson",
      "p95LatencyMs",
      "totalEventSubscriptions",
      "deadLetterEnabled",
      "subscribeAllEvents",
      "alerting",
      "tags",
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
    expect(endpoints).toContainEqual(
      expect.objectContaining({
        method: "GET",
        path: "/api/v1/webhooks",
        descriptionKey: "List subscriptions (supports search, isActive, and environment filters)",
      }),
    );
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
      name: "Production CRM Sync",
      environment: "Production",
      useCase: "system_integration",
      subscribeAllEvents: false,
      tags: ["crm", "prod-sync"],
      scope: "tenant_only",
      maxRetries: 3,
      maxConsecutiveFailures: 10,
      timeoutSeconds: 30,
      retryBackoffStrategy: "Exponential",
      initialRetryDelaySeconds: 10,
      maxRetryDelaySeconds: 1800,
      deadLetterEnabled: true,
      alertingEnabled: true,
      alertFailureRatePercent: 5,
      alertWindowMinutes: 15,
    });
    expect([
      "system_integration",
      "mobile_app",
      "analytics",
      "automation",
      "connector",
      "testing",
      "custom",
    ]).toContain(parsedCreate.useCase);
    expect(parsedCreate).not.toHaveProperty("secret");
    expect(parsedCreate).not.toHaveProperty("isActive");
    expect(parsedCreate.events).toContain("tenant.updated");

    const commandCenterTab = tabs.find((tab) => tab.label === "Command Center & Audit");
    expect(commandCenterTab).toBeDefined();
    for (const term of [
      "/api/v1/webhooks/summary",
      "/api/v1/webhooks/dashboard-summary",
      "p95LatencyMs",
      "totalEventSubscriptions",
      '"activeEndpointsDelta": null',
      "/api/v1/webhooks/deliveries/recent",
      "endpointUrlHost",
      '"totalCount": 1',
      '"createdAt":',
      "Failed",
      "/api/v1/webhooks/{id}/audit",
      '"details": null',
    ]) {
      expect(commandCenterTab?.code ?? "").toContain(term);
    }
    expect(commandCenterTab?.code ?? "").toMatch(/GET \/api\/v1\/webhooks\/\{id\}\/audit.*\n\[/s);

    const sampleTestTab = tabs.find((tab) => tab.label === "Sample Event Test");
    expect(sampleTestTab).toBeDefined();
    for (const term of [
      "webhook.test",
      "IWebhookEventRegistry",
      "samplePayloadJson",
      "Webhook.InvalidEventType",
      '"eventType": "customer_account.created"',
    ]) {
      expect(sampleTestTab?.code ?? "").toContain(term);
    }

    const webhookEndpoints = page.sections.flatMap((sec) =>
      sec.type === "api-table"
        ? sec.endpoints.filter((ep) => ep.path.startsWith("/api/v1/webhooks"))
        : [],
    );
    for (const expected of [
      { method: "GET", path: "/api/v1/webhooks/{id}", auth: "webhooks.view" },
      { method: "POST", path: "/api/v1/webhooks/{id}/rotate-secret", auth: "webhooks.update" },
      { method: "GET", path: "/api/v1/webhooks/events", auth: "webhooks.view" },
      { method: "GET", path: "/api/v1/webhooks/summary", auth: "webhooks.view" },
      { method: "GET", path: "/api/v1/webhooks/deliveries/recent", auth: "webhooks.view" },
      { method: "GET", path: "/api/v1/webhooks/{id}/audit", auth: "webhooks.view" },
      { method: "GET", path: "/api/v1/webhooks/{id}/logs", auth: "webhooks.view" },
      {
        method: "GET",
        path: "/api/v1/webhooks/owner-options",
        auth: "webhooks.view + create|update",
      },
    ]) {
      expect(webhookEndpoints).toContainEqual(expect.objectContaining(expected));
    }

    const payloadCode = payloadTab?.code ?? "";
    for (const term of [
      "sc_whsec_",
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

  it("keeps features/webhook-system aligned with W3-W6 entities, dual-sig verification, and controller routes", () => {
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
      "WebhookEnvironment Environment",
      "public bool SubscribeAllEvents",
      "public string[] Tags",
      "public int TimeoutSeconds { get; set; } = 30;",
      "WebhookRetryBackoffStrategy RetryBackoffStrategy",
      "public int InitialRetryDelaySeconds { get; set; } = 10;",
      "public int MaxRetryDelaySeconds { get; set; } = 1800;",
      "public bool DeadLetterEnabled { get; set; } = true;",
      "public bool AlertingEnabled",
      "public int AlertFailureRatePercent { get; set; } = 5;",
      "public int AlertWindowMinutes { get; set; } = 15;",
      "Pending, Delivered, Retrying, DeadLettered, Failed",
      "CryptographicOperations.FixedTimeEquals",
      "sc_whsec_",
      "X-Webhook-Signature",
      "X-Webhook-Id",
    ]) {
      expect(codeBlocks).toContain(term);
    }
    expect(collectLeafStrings(page.sections)).toContain("DeadLettered (3) / Failed (4)");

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
    for (const path of [
      "/api/v1/webhooks/summary",
      "/api/v1/webhooks/deliveries/recent",
      "/api/v1/webhooks/{id}/audit",
      "/api/v1/webhooks/owner-options",
    ]) {
      expect(endpoints).toContainEqual(
        expect.objectContaining({ method: "GET", path, permission: "webhooks.view" }),
      );
    }
    expect(endpoints).toContainEqual(
      expect.objectContaining({
        method: "POST",
        path: "/api/v1/webhooks/dead-letters/{logId}/replay",
        permission: "webhooks.update",
      }),
    );
  });

  it("keeps modules/webhooks anchors, dual-signature code example, and W6 observability table intact", () => {
    const page = getPageOrThrow("modules/webhooks");
    const anchors = page.sections.flatMap((sec) => (sec.type === "heading" ? [sec.id] : []));
    expect(anchors).toEqual(["engine", "payload", "retry", "security", "registering"]);

    const codeBlock = page.sections.find((sec) => sec.type === "code");
    expect(codeBlock?.type).toBe("code");
    if (codeBlock?.type === "code") {
      expect(codeBlock.code).toContain("sha256=<current>,sha256=<previous>");
    }

    const endpoints = page.sections.flatMap((sec) =>
      sec.type === "api-table" ? sec.endpoints : [],
    );
    for (const path of [
      "/api/v1/webhooks/events",
      "/api/v1/webhooks/summary",
      "/api/v1/webhooks/deliveries/recent",
      "/api/v1/webhooks/{id}/audit",
      "/api/v1/webhooks/owner-options",
    ]) {
      expect(endpoints).toContainEqual(
        expect.objectContaining({ method: "GET", path, permission: "webhooks.view" }),
      );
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
        [
          "intro",
          [
            "HTTPS",
            "SSRF",
            "customer_account.created",
            "customer_account.invited",
            "subscribeAllEvents",
            "tags",
          ],
        ],
        [
          "retryContent",
          [
            "MaxRetries",
            "3",
            "10",
            "30",
            "timeoutSeconds",
            "retryBackoffStrategy",
            "initialRetryDelaySeconds",
            "maxRetryDelaySeconds",
            "deadLetterEnabled",
            "Failed",
            "alertingEnabled",
            "/summary",
            "p95LatencyMs",
            "totalEventSubscriptions",
            "/deliveries/recent",
            "/{id}/audit",
            "samplePayloadJson",
            "4xx",
            "429",
            "409",
          ],
        ],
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
        "getWebhookDesc",
        "createWebhookDesc",
        "updateWebhookDesc",
        "rotateSecretDesc",
        "webhookEventsDesc",
        "webhookSummaryDesc",
        "recentDeliveriesDesc",
        "webhookAuditDesc",
        "webhookLogsDesc",
        "ownerOptionsDesc",
      ],
      requiredTerms: [
        [
          "webhooksIntro",
          [
            "HTTPS",
            "SSRF",
            "HMAC-SHA256",
            "{X-Webhook-Timestamp}.{rawBody}",
            "X-Webhook-Signature",
            "customer_account.created",
            "subscribeAllEvents",
            "10",
          ],
        ],
        [
          "getWebhookDesc",
          [
            "timeoutSeconds",
            "retryBackoffStrategy",
            "initialRetryDelaySeconds",
            "maxRetryDelaySeconds",
            "deadLetterEnabled",
          ],
        ],
        [
          "createWebhookDesc",
          ["HMAC-SHA256", "sc_whsec_", "64", "201 Created", "subscribeAllEvents"],
        ],
        ["updateWebhookDesc", ["HTTPS", "retryBackoffStrategy", "timeoutSeconds"]],
        [
          "testWebhookDesc",
          ["webhook.test", "eventType", "IWebhookEventRegistry", "422 Webhook.InvalidEventType"],
        ],
        ["webhookEventsDesc", ["samplePayloadJson"]],
        ["webhookSummaryDesc", ["p95LatencyMs", "totalEventSubscriptions", "/dashboard-summary"]],
        ["recentDeliveriesDesc", ["Failed", "deadLetterEnabled"]],
        ["webhookAuditDesc", ["20", "100"]],
        ["ownerOptionsDesc", ["UserId", "DisplayName", "Initials", "webhooks.view"]],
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
        [
          "architectureIntro",
          ["environment", "subscribeAllEvents", "timeoutSeconds", "HMAC-SHA256"],
        ],
        ["hmacIntro", ["HMAC-SHA256", "{X-Webhook-Timestamp}.{rawBody}", "GET"]],
        [
          "secretRotationIntro",
          ["24", "X-Webhook-Signature", "sha256=", "Not exposed", "Eye", "Copy"],
        ],
        [
          "includeChildrenIntro",
          [
            "WebhookScope",
            "TenantOnly",
            "TenantWithChildren",
            "PlatformOnly",
            "AllTenants",
            "subscribeAllEvents",
          ],
        ],
        [
          "retryIntro",
          [
            "MaxRetries",
            "retryBackoffStrategy",
            "initialRetryDelaySeconds",
            "maxRetryDelaySeconds",
            "deadLetterEnabled",
            "Failed",
            "408",
            "429",
            "Retry-After",
            "5xx",
            "4xx",
            "DeadLettered",
            "409",
          ],
        ],
        [
          "deliveryLogsIntro",
          [
            "Failed",
            "/summary",
            "p95LatencyMs",
            "totalEventSubscriptions",
            "/deliveries/recent",
            "/{id}/audit",
            "owner-options",
            "samplePayloadJson",
            "POST /{id}/test",
            "422 Webhook.InvalidEventType",
            "Rust",
            "Ruby",
            "Copy snippet",
            "Copy AI prompt",
          ],
        ],
      ],
    },
    {
      name: "modules.webhooks",
      getSection: (reg) => reg.modules.webhooks as Record<string, string>,
      translatedKeys: [
        "payloadContent",
        "retryContent",
        "securityContent",
        "signatureWarning",
        "eventsEndpointDesc",
        "summaryEndpointDesc",
        "recentDeliveriesEndpointDesc",
        "auditEndpointDesc",
        "ownerOptionsEndpointDesc",
      ],
      requiredTerms: [
        [
          "payloadContent",
          ["X-Webhook-Timestamp", "HMAC-SHA256", "X-Webhook-Signature", "sha256=", "24"],
        ],
        [
          "retryContent",
          [
            "MaxRetries",
            "timeoutSeconds",
            "retryBackoffStrategy",
            "initialRetryDelaySeconds",
            "maxRetryDelaySeconds",
            "deadLetterEnabled",
            "Failed",
            "10",
            "60",
            "5",
            "30",
            "4xx",
            "429",
            "Retry-After",
            "409",
          ],
        ],
        ["securityContent", ["AES-256-GCM", "sc_whsec_", "64", "73", "GET"]],
        [
          "signatureWarning",
          [
            "GET",
            "owner-options",
            "Not exposed",
            "Eye",
            "Copy",
            "Rust",
            "Ruby",
            "Copy snippet",
            "Copy AI prompt",
          ],
        ],
        ["eventsEndpointDesc", ["samplePayloadJson"]],
        ["summaryEndpointDesc", ["p95LatencyMs", "totalEventSubscriptions", "/dashboard-summary"]],
        ["recentDeliveriesEndpointDesc", ["20"]],
        ["auditEndpointDesc", ["20"]],
        ["ownerOptionsEndpointDesc", ["UserId", "DisplayName", "Initials", "webhooks.view"]],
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
