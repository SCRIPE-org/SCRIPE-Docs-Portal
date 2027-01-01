// FILE-EXCEPTION: file length
import { registerPage } from "../../repositories/DocsRepository";
import type { DocSection } from "../../../domain/entities/DocSection";

const sections: DocSection[] = [
  { type: "paragraph", contentKey: "apiReference.webhookEmailApi.intro" },

  // ─── Webhooks ─────────────────────────────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "apiReference.webhookEmailApi.webhooksTitle",
    id: "webhooks",
  },
  { type: "paragraph", contentKey: "apiReference.webhookEmailApi.webhooksIntro" },
  {
    type: "api-table",
    endpoints: [
      {
        method: "GET",
        path: "/api/v1/webhooks",
        descriptionKey: "apiReference.webhookEmailApi.listWebhooksDesc",
        auth: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/{id}",
        descriptionKey: "apiReference.webhookEmailApi.getWebhookDesc",
        auth: "webhooks.view",
      },
      {
        method: "POST",
        path: "/api/v1/webhooks",
        descriptionKey: "apiReference.webhookEmailApi.createWebhookDesc",
        auth: "webhooks.create",
      },
      {
        method: "PUT",
        path: "/api/v1/webhooks/{id}",
        descriptionKey: "apiReference.webhookEmailApi.updateWebhookDesc",
        auth: "webhooks.update",
      },
      {
        method: "DELETE",
        path: "/api/v1/webhooks/{id}",
        descriptionKey: "apiReference.webhookEmailApi.deleteWebhookDesc",
        auth: "webhooks.delete",
      },
      {
        method: "POST",
        path: "/api/v1/webhooks/{id}/test",
        descriptionKey: "apiReference.webhookEmailApi.testWebhookDesc",
        auth: "webhooks.update",
      },
      {
        method: "POST",
        path: "/api/v1/webhooks/{id}/rotate-secret",
        descriptionKey: "apiReference.webhookEmailApi.rotateSecretDesc",
        auth: "webhooks.update",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/events",
        descriptionKey: "apiReference.webhookEmailApi.webhookEventsDesc",
        auth: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/summary",
        descriptionKey: "apiReference.webhookEmailApi.webhookSummaryDesc",
        auth: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/deliveries/recent",
        descriptionKey: "apiReference.webhookEmailApi.recentDeliveriesDesc",
        auth: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/{id}/audit",
        descriptionKey: "apiReference.webhookEmailApi.webhookAuditDesc",
        auth: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/{id}/logs",
        descriptionKey: "apiReference.webhookEmailApi.webhookLogsDesc",
        auth: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/owner-options",
        descriptionKey: "apiReference.webhookEmailApi.ownerOptionsDesc",
        auth: "webhooks.view + create|update",
      },
    ],
  },
  {
    type: "tabs",
    tabs: [
      {
        label: "Create Webhook",
        language: "json",
        filename: "POST /api/v1/webhooks — Request",
        code: `{
  "url": "https://api.example.com/webhooks/scripe",
  "name": "Production CRM Sync",
  "environment": "Production",
  "useCase": "system_integration",
  "description": "Sync curated user and tenant lifecycle changes",
  "events": [
    "user.created",
    "user.updated",
    "user.deleted",
    "user.blocked",
    "user.unblocked",
    "user.invited",
    "customer_account.created",
    "customer_account.updated",
    "customer_account.deleted",
    "customer_account.blocked",
    "customer_account.unblocked",
    "customer_account.invited",
    "tenant.updated"
  ],
  "subscribeAllEvents": false,
  "tags": ["crm", "prod-sync"],
  "scope": "tenant_only",
  "maxRetries": 3,
  "maxConsecutiveFailures": 10,
  "timeoutSeconds": 30,
  "retryBackoffStrategy": "Exponential",
  "initialRetryDelaySeconds": 10,
  "maxRetryDelaySeconds": 1800,
  "deadLetterEnabled": true,
  "alertingEnabled": true,
  "alertFailureRatePercent": 5,
  "alertWindowMinutes": 15
}`,
      },
      {
        label: "Webhook Payload",
        language: "json",
        filename: "Webhook Delivery Payload",
        code: `// POST to subscribed HTTPS URL (signing secret is generated server-side once on create/rotate;
// new secrets use prefix "sc_whsec_" + 64 hex chars (73 chars), backward-compatible with legacy 64-char hex;
// ordinary GET responses return metadata with a fixed masked sentinel "••••••••")
{
  "event": "user.created",
  "timestamp": "2026-02-20T15:30:00Z",
  "tenantId": "tenant-uuid",
  "actorId": "actor-uuid",
  "actorTenantId": "actor-tenant-uuid",
  "resultId": "opaque-encrypted-id"
}

// Headers:
// X-Webhook-Signature: sha256=<current_hex>[,sha256=<previous_hex>]
// X-Webhook-Timestamp: 1771591800
// X-Webhook-Event: user.created
// X-Webhook-Delivery: event-delivery-uuid
// X-Webhook-Attempt: 1
// X-Webhook-Id: subscription-uuid
// Signature input: "{X-Webhook-Timestamp}.{rawBody}"`,
      },
      {
        label: "Command Center & Audit",
        language: "json",
        filename: "GET /summary, /deliveries/recent & /{id}/audit",
        code: `// GET /api/v1/webhooks/summary?days=30 (alias: /api/v1/webhooks/dashboard-summary)
{
  "days": 30,
  "totalEndpoints": 4,
  "activeEndpoints": 3,
  "totalEventSubscriptions": 18,
  "p95LatencyMs": 142.5,
  "successRatePct": 99.2,
  "successRateDeltaPp": 0.4,
  "failedDeltaPct": -12.5,
  "activeEndpointsDelta": null
}

// GET /api/v1/webhooks/deliveries/recent?status=all&limit=20 (scheme://host[:port] only; omits headers/payload/body/query)
// Status values: Pending | Delivered | Retrying | DeadLettered | Failed (when deadLetterEnabled is false)
{
  "items": [
    {
      "id": "delivery-uuid",
      "subscriptionId": "sub-uuid",
      "endpointName": "Production CRM Sync",
      "endpointUrlHost": "https://api.example.com",
      "eventType": "customer_account.created",
      "status": "Delivered",
      "httpStatusCode": 200,
      "attemptNumber": 1,
      "maxAttempts": 4,
      "latencyMs": 84.2,
      "isSuccess": true,
      "errorMessage": null,
      "createdAt": "2026-12-31T10:00:00Z"
    }
  ],
  "totalCount": 1
}

// GET /api/v1/webhooks/{id}/audit?limit=20 (bare array; redacted timeline omitting secrets, emails, user IDs, user agents, raw old/new values)
[
  {
    "id": "audit-uuid",
    "action": "UpdateWebhook",
    "actorName": "Ops Lead",
    "actorInitials": "OL",
    "summary": "Updated webhook policy",
    "occurredAt": "2026-12-31T10:00:00Z",
    "details": null
  }
]`,
      },
      {
        label: "Sample Event Test",
        language: "json",
        filename: "POST /api/v1/webhooks/{id}/test",
        code: `// Optional request body (omit body for backward-compatible default "webhook.test" ping;
// pass registered IWebhookEventRegistry key to dispatch samplePayloadJson, or 422 Webhook.InvalidEventType)
{
  "eventType": "customer_account.created"
}`,
      },
    ],
  },
  {
    type: "table",
    headers: ["Event Type", "Trigger", "Data Fields"],
    rows: [
      ["user.created", "New operational user registered", "Event-specific payload"],
      ["user.updated", "Operational user profile changed", "Event-specific payload"],
      ["user.deleted", "Operational user soft-deleted", "Event-specific payload"],
      ["user.blocked", "Operational user account blocked", "Event-specific payload"],
      ["user.unblocked", "Operational user account unblocked", "Event-specific payload"],
      ["user.invited", "Operational user invitation", "Event-specific payload"],
      ["customer_account.created", "Customer account registered", "Event-specific payload"],
      ["customer_account.updated", "Customer account profile updated", "Event-specific payload"],
      ["customer_account.deleted", "Customer account soft-deleted", "Event-specific payload"],
      ["customer_account.blocked", "Customer account blocked", "Event-specific payload"],
      ["customer_account.unblocked", "Customer account unblocked", "Event-specific payload"],
      ["customer_account.invited", "Customer account invitation", "Event-specific payload"],
      ["tenant.created", "New tenant created", "Event-specific payload (tenant context)"],
      ["tenant.updated", "Tenant settings changed", "Event-specific payload (tenant context)"],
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
        "security.account_locked",
        "Account locked out",
        "Event-specific payload (redacted credentials)",
      ],
    ],
  },

  // ─── Email System ─────────────────────────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "apiReference.webhookEmailApi.emailTitle",
    id: "email-system",
  },
  { type: "paragraph", contentKey: "apiReference.webhookEmailApi.emailIntro" },
  {
    type: "api-table",
    endpoints: [
      {
        method: "GET",
        path: "/api/v1/emails/sent",
        descriptionKey: "apiReference.webhookEmailApi.listEmailsDesc",
        auth: "emails.view",
      },
      {
        method: "POST",
        path: "/api/v1/emails/send",
        descriptionKey: "apiReference.webhookEmailApi.sendEmailDesc",
        auth: "emails.create",
      },
      {
        method: "POST",
        path: "/api/v1/emails/send-bulk",
        descriptionKey: "apiReference.webhookEmailApi.sendBulkDesc",
        auth: "emails.create",
      },
      {
        method: "DELETE",
        path: "/api/v1/emails/{id}",
        descriptionKey: "apiReference.webhookEmailApi.cancelEmailDesc",
        auth: "emails.create",
      },
      {
        method: "POST",
        path: "/api/v1/emails/{id}/resend",
        descriptionKey: "apiReference.webhookEmailApi.resendEmailDesc",
        auth: "emails.create",
      },
      {
        method: "GET",
        path: "/api/v1/emails/statistics",
        descriptionKey: "apiReference.webhookEmailApi.emailStatsDesc",
        auth: "emails.view",
      },
      {
        method: "GET",
        path: "/api/v1/emails/search-recipients",
        descriptionKey: "apiReference.webhookEmailApi.searchRecipientsDesc",
        auth: "emails.view",
      },
    ],
  },
  {
    type: "tabs",
    tabs: [
      {
        label: "Send Email",
        language: "json",
        filename: "POST /emails/send — Request",
        code: `{
  "recipientType": "CustomerAccount",
  "recipientId": null,
  "recipientEmail": "member@example.com",
  "subject": "Training schedule",
  "body": "Training starts at 10:00 UTC on Saturday."
}`,
      },
      {
        label: "Send Bulk",
        language: "json",
        filename: "POST /emails/send-bulk — Request",
        code: `{
  "recipientEmails": [
    "member@example.com",
    "coach@example.com"
  ],
  "subject": "Training schedule",
  "body": "Training starts at 10:00 UTC on Saturday."
}`,
      },
    ],
  },

  // ─── Message Templates ────────────────────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "apiReference.webhookEmailApi.templatesTitle",
    id: "message-templates",
  },
  { type: "paragraph", contentKey: "apiReference.webhookEmailApi.templatesIntro" },
  {
    type: "api-table",
    endpoints: [
      {
        method: "GET",
        path: "/api/v1/message-templates",
        descriptionKey: "apiReference.webhookEmailApi.listTemplatesDesc",
        auth: "templates.view",
      },
      {
        method: "GET",
        path: "/api/v1/message-templates/{id}",
        descriptionKey: "apiReference.webhookEmailApi.getTemplateDesc",
        auth: "templates.view",
      },
      {
        method: "POST",
        path: "/api/v1/message-templates",
        descriptionKey: "apiReference.webhookEmailApi.createTemplateDesc",
        auth: "templates.create",
      },
      {
        method: "PUT",
        path: "/api/v1/message-templates/{id}",
        descriptionKey: "apiReference.webhookEmailApi.updateTemplateDesc",
        auth: "templates.update",
      },
      {
        method: "DELETE",
        path: "/api/v1/message-templates/{id}",
        descriptionKey: "apiReference.webhookEmailApi.deleteTemplateDesc",
        auth: "templates.delete",
      },
      {
        method: "POST",
        path: "/api/v1/message-templates/{id}/preview",
        descriptionKey: "apiReference.webhookEmailApi.previewTemplateDesc",
        auth: "templates.view",
      },
      {
        method: "POST",
        path: "/api/v1/message-templates/{id}/render",
        descriptionKey: "apiReference.webhookEmailApi.renderTemplateDesc",
        auth: "templates.view",
      },
    ],
  },
  {
    type: "code",
    language: "json",
    filename: "Message Template Example",
    code: `{
  "id": "template-uuid",
  "name": "welcome-admin",
  "subject": "Welcome to {{companyName}}!",
  "bodyHtml": "<h1>Hello {{name}}</h1><p>Welcome to {{companyName}}...</p>",
  "bodyText": "Hello {{name}}, Welcome to {{companyName}}...",
  "engine": "scriban",
  "variables": ["name", "companyName", "activationUrl"],
  "category": "onboarding",
  "isActive": true
}
// Template engine: Scriban (Liquid-compatible)
// Variables use {{variableName}} syntax`,
  },

  // ─── Notifications ────────────────────────────────────────
  {
    type: "heading",
    level: 2,
    titleKey: "apiReference.webhookEmailApi.notificationsTitle",
    id: "notifications",
  },
  {
    type: "api-table",
    endpoints: [
      {
        method: "GET",
        path: "/api/v1/notifications",
        descriptionKey: "apiReference.webhookEmailApi.listNotificationsDesc",
        auth: "Bearer Token",
      },
      {
        method: "GET",
        path: "/api/v1/notifications/unread-count",
        descriptionKey: "apiReference.webhookEmailApi.unreadCountDesc",
        auth: "Bearer Token",
      },
      {
        method: "PUT",
        path: "/api/v1/notifications/{id}/read",
        descriptionKey: "apiReference.webhookEmailApi.markReadDesc",
        auth: "Bearer Token",
      },
      {
        method: "PUT",
        path: "/api/v1/notifications/read-all",
        descriptionKey: "apiReference.webhookEmailApi.markAllReadDesc",
        auth: "Bearer Token",
      },
      {
        method: "DELETE",
        path: "/api/v1/notifications/{id}",
        descriptionKey: "apiReference.webhookEmailApi.deleteNotifDesc",
        auth: "Bearer Token",
      },
      {
        method: "GET",
        path: "/api/v1/notifications/search-targets",
        descriptionKey: "apiReference.webhookEmailApi.searchTargetsDesc",
        auth: "notifications.send",
      },
    ],
  },
  {
    type: "info",
    variant: "tip",
    contentKey: "apiReference.webhookEmailApi.signalrTip",
  },
];

registerPage({
  slug: "api-reference/webhook-email-api",
  titleKey: "apiReference.webhookEmailApi.title",
  descriptionKey: "apiReference.webhookEmailApi.description",
  category: "api-reference",
  order: 7,
  sections,
  relatedSlugs: [
    "api-reference/system-api",
    "security/audit-compliance",
    "api-reference/admin-api",
  ],
  lastUpdated: "2026-12-31",
});
