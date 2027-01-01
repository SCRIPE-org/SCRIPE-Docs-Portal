import { webhookTable } from "./webhook-endpoints";
import { registerPage } from "../../repositories/DocsRepository";
import type { DocSection } from "../../../domain/entities/DocSection";

const sections: DocSection[] = [
  { type: "heading", level: 2, titleKey: "modules.webhooks.engineTitle", id: "engine" },
  { type: "paragraph", contentKey: "modules.webhooks.engineContent" },
  { type: "paragraph", contentKey: "modules.webhooks.intro" },
  { type: "heading", level: 2, titleKey: "modules.webhooks.payloadTitle", id: "payload" },
  { type: "paragraph", contentKey: "modules.webhooks.payloadContent" },
  {
    type: "code",
    language: "text",
    code: 'X-Webhook-Signature = "sha256=" + hex(HMAC-SHA256(secret, X-Webhook-Timestamp + "." + rawBody))\n// During 24h rotation grace: X-Webhook-Signature: sha256=<current>,sha256=<previous>',
  },
  { type: "heading", level: 2, titleKey: "modules.webhooks.retryTitle", id: "retry" },
  { type: "paragraph", contentKey: "modules.webhooks.retryContent" },
  { type: "heading", level: 2, titleKey: "modules.webhooks.securityTitle", id: "security" },
  { type: "paragraph", contentKey: "modules.webhooks.securityContent" },
  {
    type: "info",
    variant: "warning",
    titleKey: "modules.integrations.overview.secretTitle",
    contentKey: "modules.webhooks.signatureWarning",
  },
  { type: "heading", level: 2, titleKey: "modules.webhooks.registeringTitle", id: "registering" },
  { type: "paragraph", contentKey: "modules.integrations.overview.managementIntro" },
  { type: "paragraph", contentKey: "modules.integrations.overview.actions" },
  webhookTable,
  {
    type: "api-table",
    endpoints: [
      {
        method: "GET",
        path: "/api/v1/webhooks/events",
        descriptionKey: "modules.webhooks.eventsEndpointDesc",
        auth: "Bearer",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/summary",
        descriptionKey: "modules.webhooks.summaryEndpointDesc",
        auth: "Bearer",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/deliveries/recent",
        descriptionKey: "modules.webhooks.recentDeliveriesEndpointDesc",
        auth: "Bearer",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/{id}/audit",
        descriptionKey: "modules.webhooks.auditEndpointDesc",
        auth: "Bearer",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/owner-options",
        descriptionKey: "modules.webhooks.ownerOptionsEndpointDesc",
        auth: "Bearer",
        permission: "webhooks.view",
      },
    ],
  },
];

registerPage({
  slug: "modules/webhooks",
  titleKey: "modules.webhooks.title",
  descriptionKey: "modules.webhooks.description",
  category: "modules",
  order: 6,
  sections,
  relatedSlugs: [
    "modules/integrations-overview",
    "modules/security-monitoring",
    "modules/marketplace",
    "architecture/domain-events",
  ],
  lastUpdated: "2026-12-31",
});
