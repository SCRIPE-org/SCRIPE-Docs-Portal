import { registerPage } from "../../repositories/DocsRepository";
import type { DocSection } from "../../../domain/entities/DocSection";

const sections: DocSection[] = [
  { type: "paragraph", contentKey: "commercial.webhookIntegration.intro" },

  // ─── Available Events ───────────────────────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "commercial.webhookIntegration.eventsTitle",
    id: "events",
  },
  {
    type: "table",
    headers: ["Event", "Trigger", "Payload"],
    rows: [
      ["customer_account.created", "Customer account registered", "Event-specific payload"],
      ["customer_account.updated", "Customer account profile updated", "Event-specific payload"],
      ["customer_account.deleted", "Customer account soft-deleted", "Event-specific payload"],
      ["customer_account.blocked", "Customer account blocked", "Event-specific payload"],
      ["customer_account.unblocked", "Customer account unblocked", "Event-specific payload"],
      ["customer_account.invited", "Customer account invitation", "Event-specific payload"],
      ["tenant.created", "New tenant provisioned", "Event-specific payload (tenant context)"],
      ["tenant.updated", "Tenant settings changed", "Event-specific payload (tenant context)"],
      ["tenant.suspended", "Tenant suspended", "Event-specific payload (tenant context)"],
      [
        "role.updated",
        "Role permissions or name changed",
        "Event-specific payload (non-sensitive fields)",
      ],
      [
        "security.login_failed",
        "Failed login attempt",
        "Event-specific payload (redacted credentials)",
      ],
      [
        "audit.action",
        "Auditable platform or tenant action",
        "Event-specific payload (redacted secrets)",
      ],
    ],
  },

  // ─── Security ──────────────────────────────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "commercial.webhookIntegration.securityTitle",
    id: "security",
  },
  { type: "paragraph", contentKey: "commercial.webhookIntegration.securityContent" },
  {
    type: "code",
    language: "text",
    filename: "Webhook Delivery Security",
    code: `POST /your-webhook-endpoint HTTP/1.1
Content-Type: application/json
X-Webhook-Signature: sha256=abc123...[,sha256=prev456...]
X-Webhook-Timestamp: 1771588800
X-Webhook-Event: customer_account.created
X-Webhook-Delivery: 550e8400-e29b-41d4-a716-446655440000
X-Webhook-Attempt: 1
X-Webhook-Id: 9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d

{
  "event": "customer_account.created",
  "timestamp": "2026-02-20T12:00:00Z",
  "tenantId": "tenant-uuid",
  "actorId": "actor-uuid",
  "resultId": "opaque-encrypted-id"
}

// Verify each sha256= token in X-Webhook-Signature:
// HMAC-SHA256(secret, "{X-Webhook-Timestamp}.{rawBody}")`,
  },

  // ─── Retry Policy ──────────────────────────────────────────
  { type: "heading", level: 2, titleKey: "commercial.webhookIntegration.retryTitle", id: "retry" },
  { type: "paragraph", contentKey: "commercial.webhookIntegration.retryContent" },
  {
    type: "table",
    headers: ["Attempt", "Delay (Exponential Default)", "Timeout (Configurable)"],
    rows: [
      ["Attempt 1 (initial)", "Immediate", "30s default (timeoutSeconds 1–60)"],
      ["Attempt 2 (retry 1)", "10s default (initialRetryDelaySeconds 1–300)", "1–60s"],
      ["Attempt 3 (retry 2)", "20s Exponential / 20s Linear / 10s Fixed (+0–20% jitter)", "1–60s"],
      [
        "Attempt 4 (retry 3, default MaxRetries=3)",
        "40s Exponential / 30s Linear / 10s Fixed (capped at maxRetryDelaySeconds)",
        "1–60s",
      ],
      [
        "Attempt 5+ (when MaxRetries >= 4)",
        "Scales up to maxRetryDelaySeconds (10–86,400s; 1,800s default)",
        "1–60s",
      ],
    ],
  },

  // ─── Delivery Logs ─────────────────────────────────────────
  { type: "heading", level: 2, titleKey: "commercial.webhookIntegration.logsTitle", id: "logs" },
  {
    type: "table",
    headers: ["Log Field", "Description"],
    rows: [
      ["Delivery ID", "Correlation UUID (X-Webhook-Delivery) shared across retries"],
      [
        "Status",
        "Pending, Delivered, Retrying, DeadLettered, Failed (when deadLetterEnabled is false)",
      ],
      ["HTTP Status", "Response code from your endpoint (0 on network/timeout failure)"],
      ["Duration", "Time taken for delivery (ms)"],
      ["Attempt #", "Current attempt index against MaxAttempts"],
      ["Response Body", "First 2,048 chars of response (for debugging)"],
    ],
  },

  // ─── Management API ─────────────────────────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "commercial.webhookIntegration.managementTitle",
    id: "management",
  },
  {
    type: "api-table",
    endpoints: [
      {
        method: "GET",
        path: "/api/v1/webhooks",
        descriptionKey: "List subscriptions (supports search, isActive, and environment filters)",
        auth: "Required",
        permission: "webhooks.view",
      },
      {
        method: "POST",
        path: "/api/v1/webhooks",
        descriptionKey:
          "Create subscription (returns signing secret once; configurable policy, tags, and alerting)",
        auth: "Required",
        permission: "webhooks.create",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/{id}",
        descriptionKey: "Get subscription metadata (secret always masked)",
        auth: "Required",
        permission: "webhooks.view",
      },
      {
        method: "PUT",
        path: "/api/v1/webhooks/{id}",
        descriptionKey:
          "Update HTTPS URL, curated or subscribeAllEvents catalog, retry policy, tags, or alerting",
        auth: "Required",
        permission: "webhooks.update",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/events",
        descriptionKey: "List curated event catalog including samplePayloadJson templates",
        auth: "Required",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/summary",
        descriptionKey:
          "Get enriched command-center KPI summary (p95LatencyMs, totalEventSubscriptions, deltas)",
        auth: "Required",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/deliveries/recent",
        descriptionKey:
          "List recent cross-endpoint deliveries (?status=all|failed|retrying&limit=20)",
        auth: "Required",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/{id}/audit",
        descriptionKey: "View redacted lifecycle audit timeline (?limit=20)",
        auth: "Required",
        permission: "webhooks.view",
      },
      {
        method: "PATCH",
        path: "/api/v1/webhooks/{id}/toggle",
        descriptionKey: "Activate or deactivate subscription (resets failure count)",
        auth: "Required",
        permission: "webhooks.update",
      },
      {
        method: "POST",
        path: "/api/v1/webhooks/{id}/rotate-secret",
        descriptionKey: "Rotate signing secret (24h dual-signature grace, shown once)",
        auth: "Required",
        permission: "webhooks.update",
      },
      {
        method: "DELETE",
        path: "/api/v1/webhooks/{id}",
        descriptionKey: "Delete subscription",
        auth: "Required",
        permission: "webhooks.delete",
      },
      {
        method: "POST",
        path: "/api/v1/webhooks/{id}/test",
        descriptionKey:
          "Send default webhook.test ping or optional { eventType } sample event (422 Webhook.InvalidEventType if unregistered)",
        auth: "Required",
        permission: "webhooks.update",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/{id}/logs",
        descriptionKey: "View delivery logs",
        auth: "Required",
        permission: "webhooks.view",
      },
      {
        method: "POST",
        path: "/api/v1/webhooks/dead-letters/{logId}/replay",
        descriptionKey:
          "Replay dead-lettered delivery (requires active subscription and deadLetterEnabled)",
        auth: "Required",
        permission: "webhooks.update",
      },
    ],
  },
];

registerPage({
  slug: "commercial/webhook-integration",
  titleKey: "commercial.webhookIntegration.title",
  descriptionKey: "commercial.webhookIntegration.description",
  category: "commercial-integration",
  order: 2,
  sections,
  relatedSlugs: ["commercial/rest-api-overview", "commercial/email-integration"],
  lastUpdated: "2026-12-31",
});
