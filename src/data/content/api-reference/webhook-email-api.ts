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
    ],
  },
  {
    type: "tabs",
    tabs: [
      {
        label: "Create Webhook",
        language: "json",
        filename: "POST /webhooks — Request",
        code: `{
  "url": "https://api.example.com/webhooks/scripe",
  "secret": "whsec_a1b2c3d4e5f6...",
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
    "tenant.settings_changed"
  ],
  "isActive": true,
  "description": "Sync user changes to external system"
}`,
      },
      {
        label: "Webhook Payload",
        language: "json",
        filename: "Webhook Delivery Payload",
        code: `// POST to subscriber URL
{
  "id": "event-uuid",
  "type": "user.created",
  "timestamp": "2026-02-20T15:30:00Z",
  "tenantId": "tenant-uuid",
  "data": {
    "userId": "user-uuid",
    "email": "new-user@acme.com",
    "firstName": "John",
    "role": "Manager"
  },
  "signature": "sha256=abc123..."
}

// Headers:
// X-Webhook-Signature: sha256=HMAC(secret, body)
// X-Webhook-Id: event-uuid
// X-Webhook-Retry: 0`,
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
      ["tenant.created", "New tenant created", "tenantId, name, parentId"],
      ["tenant.settings_changed", "Tenant settings updated", "tenantId, changedSettings"],
      ["role.permissions_changed", "Role permissions modified", "roleId, addedPerms, removedPerms"],
      ["security.login_failed", "Failed login attempt", "email, ip, attempts"],
      ["security.account_locked", "Account locked out", "userId, lockoutEnd"],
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
  lastUpdated: "2026-12-26",
});
