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
    titleKey: "modules.integrations.overview.discoveryTitle",
    id: "connect-discovery",
  },
  {
    type: "paragraph",
    contentKey: "modules.integrations.overview.discoveryIntro",
  },
  {
    type: "paragraph",
    contentKey: "modules.integrations.overview.kitAndVaultIntro",
  },
  {
    type: "tabs",
    tabs: [
      {
        label: "GET /whoami",
        language: "json",
        filename: "GET /api/v1/integrations/connect/whoami (X-API-Key)",
        code: `// Requires active X-API-Key (returns Cache-Control: no-store; omits [OperationalUserOnly];
// returns 403 ApiKey.Required if called without an active API key)
{
  "authenticated": true,
  "keyId": "opaque-encrypted-key-id",
  "keyPrefix": "sc_live_ab12",
  "name": "Production Backend",
  "environment": "Production",
  "tenantId": "opaque-encrypted-tenant-id",
  "scopes": ["reservations.view"],
  "rateLimitPerMinute": 100,
  "monthlyQuota": 50000,
  "expiresAtUtc": "2027-06-01T00:00:00Z",
  "serverTimeUtc": "2027-01-01T12:00:00Z",
  "apiBaseUrl": "https://api.your-scripe-host.example"
}`,
      },
      {
        label: "GET /{id}/endpoints",
        language: "json",
        filename: "GET /api/v1/integrations/apikeys/{id}/endpoints (apikeys.view)",
        code: `// Dynamic v1 endpoint introspection (excludes [OperationalUserOnly], [PlatformUserPolicy],
// [InternalServiceOnly], anonymous/non-API-key routes; suppresses endpoints if FLS restricts scopes)
{
  "canonicalApiBaseUrl": "https://api.your-scripe-host.example",
  "whoamiPath": "/api/v1/integrations/connect/whoami",
  "openApiSpecPath": "/swagger/v1/swagger.json",
  "isScopesRestricted": false,
  "totalUnlockedCount": 2,
  "endpoints": [
    {
      "method": "GET",
      "path": "/api/v1/integrations/connect/whoami",
      "module": "Integrations",
      "requiredScope": null,
      "summary": "Verify active X-API-Key identity, environment, scopes, and quota."
    },
    {
      "method": "GET",
      "path": "/api/v1/reservations",
      "module": "Reservations",
      "requiredScope": "reservations.view",
      "summary": "GET GetReservations (Reservations)"
    }
  ],
  "errorReference": [
    { "status": 401, "code": "ApiKey.Unauthorized", "meaning": "Missing, invalid, expired, or revoked X-API-Key header." },
    { "status": 403, "code": "ApiKey.EnvironmentOrScopeForbidden", "meaning": "Key environment mismatch or missing required scope." },
    { "status": 429, "code": "RateLimit.Exceeded", "meaning": "Per-minute rate limit or monthly quota exceeded; inspect Retry-After." },
    { "status": 503, "code": "Service.Unavailable", "meaning": "Transient backend unavailability; retry with bounded backoff." }
  ]
}`,
      },
    ],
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
      {
        method: "GET",
        path: "/api/v1/integrations/apikeys/{id}/endpoints",
        descriptionKey: "modules.integrations.api.GetApiKeyEndpoints",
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
