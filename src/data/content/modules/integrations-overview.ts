import { webhookTable } from "./webhook-endpoints";
import { registerPage } from "../../repositories/DocsRepository";
import type { DocSection } from "../../../domain/entities/DocSection";

const sections: DocSection[] = [
  {
    type: "info",
    variant: "note",
    titleKey: "modules.integrations.overview.scopeTitle",
    contentKey: "modules.integrations.overview.scope",
  },
  {
    type: "heading",
    level: 2,
    titleKey: "modules.integrations.overview.accessTitle",
    id: "integrations-architecture",
  },
  {
    type: "paragraph",
    contentKey: "modules.integrations.overview.access",
  },
  {
    type: "heading",
    level: 3,
    titleKey: "modules.integrations.overview.keys",
    id: "auth-ratelimit-pipeline",
  },
  {
    type: "feature-grid",
    columns: 3,
    items: [
      {
        icon: "Key",
        titleKey: "modules.integrations.overview.plainTitle",
        descriptionKey: "modules.integrations.overview.plain",
      },
      {
        icon: "ShieldAlert",
        titleKey: "modules.integrations.overview.badKeyTitle",
        descriptionKey: "modules.integrations.overview.badKey",
      },
      {
        icon: "Activity",
        titleKey: "modules.integrations.overview.unavailableTitle",
        descriptionKey: "modules.integrations.overview.unavailable",
      },
    ],
  },
  {
    type: "info",
    variant: "tip",
    titleKey: "modules.integrations.overview.limitsTitle",
    contentKey: "modules.integrations.overview.limits",
  },
  {
    type: "heading",
    level: 2,
    titleKey: "modules.integrations.overview.bookingTitle",
    id: "booking360",
  },
  {
    type: "paragraph",
    contentKey: "modules.integrations.overview.booking",
  },
  {
    type: "code",
    language: "http",
    code: "GET /api/v1/reservations/{id}/operational-detail",
  },
  {
    type: "paragraph",
    contentKey: "modules.integrations.overview.fresh",
  },
  {
    type: "heading",
    level: 2,
    titleKey: "modules.integrations.overview.resultTitle",
    id: "outcomes",
  },
  {
    type: "feature-grid",
    columns: 3,
    items: [
      {
        icon: "Activity",
        titleKey: "modules.integrations.overview.deliveredTitle",
        descriptionKey: "modules.integrations.overview.delivered",
      },
      {
        icon: "ShieldAlert",
        titleKey: "modules.integrations.overview.unknownTitle",
        descriptionKey: "modules.integrations.overview.unknown",
      },
      {
        icon: "BarChart2",
        titleKey: "modules.integrations.overview.recordedTitle",
        descriptionKey: "modules.integrations.overview.recorded",
      },
    ],
  },
  {
    type: "heading",
    level: 2,
    titleKey: "modules.integrations.overview.identityTitle",
    id: "domain-entities",
  },
  {
    type: "paragraph",
    contentKey: "modules.integrations.overview.workforce",
  },
  {
    type: "paragraph",
    contentKey: "modules.integrations.overview.customer",
  },
  {
    type: "paragraph",
    contentKey: "modules.integrations.overview.membership",
  },
  {
    type: "info",
    variant: "tip",
    titleKey: "modules.integrations.overview.recoveryTitle",
    contentKey: "modules.integrations.overview.recovery",
  },
  {
    type: "paragraph",
    contentKey: "modules.integrations.overview.migration",
  },
  {
    type: "heading",
    level: 2,
    titleKey: "modules.integrations.overview.secretTitle",
    id: "credentials",
  },
  {
    type: "paragraph",
    contentKey: "modules.integrations.overview.secret",
  },
  {
    type: "paragraph",
    contentKey: "modules.integrations.overview.keyIdentity",
  },
  {
    type: "paragraph",
    contentKey: "modules.integrations.overview.keyQuotaConfig",
  },
  {
    type: "heading",
    level: 3,
    titleKey: "modules.integrations.overview.keySetupTitle",
    id: "api-key-creation",
  },
  {
    type: "step-guide",
    steps: [
      {
        titleKey: "modules.integrations.overview.keyBasicsTitle",
        contentKey: "modules.integrations.overview.keyBasics",
      },
      {
        titleKey: "modules.integrations.overview.keyPermissionsTitle",
        contentKey: "modules.integrations.overview.keyPermissions",
      },
      {
        titleKey: "modules.integrations.overview.keySecurityTitle",
        contentKey: "modules.integrations.overview.keySecurity",
      },
      {
        titleKey: "modules.integrations.overview.keyReviewTitle",
        contentKey: "modules.integrations.overview.keyReview",
      },
    ],
  },
  {
    type: "heading",
    level: 3,
    titleKey: "modules.integrations.overview.keyRecoveryTitle",
    id: "api-key-recovery",
  },
  { type: "paragraph", contentKey: "modules.integrations.overview.keyIssued" },
  { type: "paragraph", contentKey: "modules.integrations.overview.keyRotationReceipt" },
  { type: "paragraph", contentKey: "modules.integrations.overview.keyRejected" },
  { type: "paragraph", contentKey: "modules.integrations.overview.keyUnconfirmed" },
  { type: "paragraph", contentKey: "modules.integrations.overview.keyReadback" },
  { type: "paragraph", contentKey: "modules.integrations.overview.keyRetirement" },
  { type: "paragraph", contentKey: "modules.integrations.overview.keyScopePolicy" },
  {
    type: "heading",
    level: 3,
    titleKey: "modules.integrations.overview.keyUsageTitle",
    id: "api-key-usage",
  },
  {
    type: "step-guide",
    steps: [
      {
        titleKey: "modules.integrations.overview.keyUsageEndpointTitle",
        contentKey: "modules.integrations.overview.keyUsageEndpoint",
      },
      {
        titleKey: "modules.integrations.overview.keyUsageSetupTitle",
        contentKey: "modules.integrations.overview.keyUsageSetup",
        codeLanguage: "powershell",
        code: "$env:SCRIPE_API_URL = Read-Host 'SCRIPE_API_URL'",
      },
      {
        titleKey: "modules.integrations.overview.keyUsageRequestTitle",
        contentKey: "modules.integrations.overview.keyUsageRequest",
      },
    ],
  },
  {
    type: "info",
    variant: "warning",
    titleKey: "modules.integrations.overview.reviewTitle",
    contentKey: "modules.integrations.overview.review",
  },
  {
    type: "heading",
    level: 2,
    titleKey: "modules.integrations.overview.management",
    id: "api-endpoints",
  },
  {
    type: "paragraph",
    contentKey: "modules.integrations.overview.managementIntro",
  },
  {
    type: "paragraph",
    contentKey: "modules.integrations.overview.actions",
  },
  {
    type: "heading",
    level: 3,
    titleKey: "modules.integrations.overview.connections",
    id: "connections",
  },
  {
    type: "api-table",
    endpoints: [
      {
        method: "GET",
        path: "/api/v1/integrations",
        descriptionKey: "modules.integrations.api.GetIntegrations",
        auth: "Bearer JWT",
        permission: "integrations.view",
      },
      {
        method: "GET",
        path: "/api/v1/integrations/{id}",
        descriptionKey: "modules.integrations.api.GetIntegration",
        auth: "Bearer JWT",
        permission: "integrations.view",
      },
      {
        method: "POST",
        path: "/api/v1/integrations",
        descriptionKey: "modules.integrations.api.CreateIntegration",
        auth: "Bearer JWT",
        permission: "integrations.create",
      },
      {
        method: "PUT",
        path: "/api/v1/integrations/{id}",
        descriptionKey: "modules.integrations.api.UpdateIntegration",
        auth: "Bearer JWT",
        permission: "integrations.update",
      },
      {
        method: "DELETE",
        path: "/api/v1/integrations/{id}",
        descriptionKey: "modules.integrations.api.DeleteIntegration",
        auth: "Bearer JWT",
        permission: "integrations.delete",
      },
    ],
  },
  {
    type: "heading",
    level: 3,
    titleKey: "modules.integrations.overview.keys",
    id: "api-keys",
  },
  {
    type: "api-table",
    endpoints: [
      {
        method: "GET",
        path: "/api/v1/integrations/apikeys",
        descriptionKey: "modules.integrations.api.GetApiKeys",
        auth: "Bearer JWT",
        permission: "apikeys.view",
      },
      {
        method: "POST",
        path: "/api/v1/integrations/apikeys",
        descriptionKey: "modules.integrations.api.CreateApiKey",
        auth: "Bearer JWT",
        permission: "apikeys.create",
      },
      {
        method: "DELETE",
        path: "/api/v1/integrations/apikeys/{id}",
        descriptionKey: "modules.integrations.api.RevokeApiKey",
        auth: "Bearer JWT",
        permission: "apikeys.delete",
      },
      {
        method: "DELETE",
        path: "/api/v1/integrations/apikeys/{id}/permanent",
        descriptionKey: "modules.integrations.api.DeleteApiKeyPermanently",
        auth: "Bearer JWT",
        permission: "apikeys.delete",
      },
      {
        method: "GET",
        path: "/api/v1/integrations/apikeys/{id}",
        descriptionKey: "modules.integrations.api.GetApiKey",
        auth: "Bearer JWT",
        permission: "apikeys.view",
      },
      {
        method: "PUT",
        path: "/api/v1/integrations/apikeys/{id}",
        descriptionKey: "modules.integrations.api.UpdateApiKey",
        auth: "Bearer JWT",
        permission: "apikeys.update",
      },
      {
        method: "POST",
        path: "/api/v1/integrations/apikeys/{id}/rotate",
        descriptionKey: "modules.integrations.api.RotateApiKey",
        auth: "Bearer JWT",
        permission: "apikeys.update",
      },
      {
        method: "GET",
        path: "/api/v1/integrations/apikeys/{id}/stats",
        descriptionKey: "modules.integrations.api.GetApiKeyStats",
        auth: "Bearer JWT",
        permission: "apikeys.view",
      },
      {
        method: "GET",
        path: "/api/v1/integrations/apikeys/{id}/chart-data",
        descriptionKey: "modules.integrations.api.GetApiKeyChartData",
        auth: "Bearer JWT",
        permission: "apikeys.view",
      },
      {
        method: "GET",
        path: "/api/v1/integrations/apikeys/{id}/activity",
        descriptionKey: "modules.integrations.api.GetApiKeyActivity",
        auth: "Bearer JWT",
        permission: "apikeys.view",
      },
    ],
  },
  {
    type: "heading",
    level: 3,
    titleKey: "modules.integrations.overview.hooks",
    id: "webhooks",
  },
  webhookTable,
];

registerPage({
  slug: "modules/integrations-overview",
  titleKey: "modules.integrations.overview.title",
  descriptionKey: "modules.integrations.overview.intro",
  category: "modules",
  order: 2.39,
  sections,
  relatedSlugs: ["infrastructure/integrations", "modules/webhooks", "security/api-security"],
  lastUpdated: "2026-12-31",
});
