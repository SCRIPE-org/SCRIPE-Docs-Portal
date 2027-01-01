// FILE-EXCEPTION: file length
import { registerPage } from "../../repositories/DocsRepository";
import type { DocSection } from "../../../domain/entities/DocSection";

const sections: DocSection[] = [
  // ── Architecture Section ──
  {
    type: "heading",
    level: 2,
    titleKey: "features.webhookSystem.architectureTitle",
    id: "architecture",
  },
  { type: "paragraph", contentKey: "features.webhookSystem.architectureIntro" },
  {
    type: "flowchart",
    direction: "vertical",
    title: "Webhook Delivery & Signature Verification Flow",
    nodes: [
      { id: "webhook_event", label: "Domain Event Triggered", type: "default" },
      { id: "resolver", label: "Match active WebhookSubscriptions", type: "primary" },
      { id: "payload_check", label: "NFR-02: Size Check & Truncation", type: "info" },
      { id: "ssrf_filter", label: "SSRF URL Verification", type: "danger" },
      { id: "hmac_compute", label: "Compute HMAC-SHA256 Signature", type: "success" },
      { id: "prev_secret_check", label: "PreviousSecret Exists & Not Expired?", type: "info" },
      {
        id: "dual_sign",
        label: "Dual-Sign in X-Webhook-Signature (current, previous)",
        type: "warning",
      },
      { id: "client_post", label: "HTTP POST (timeoutSeconds 1–60, default 30s)", type: "warning" },
      { id: "receiver_verify", label: "Receiver Signature Verification", type: "success" },
      { id: "retry_logic", label: "WebhookRetryJob (Atomic claim + backoff)", type: "danger" },
    ],
    connections: [
      { from: "webhook_event", to: "resolver" },
      { from: "resolver", to: "payload_check" },
      { from: "payload_check", to: "ssrf_filter" },
      { from: "ssrf_filter", to: "hmac_compute", label: "URL resolved & allowed" },
      { from: "hmac_compute", to: "prev_secret_check" },
      { from: "prev_secret_check", to: "dual_sign", label: "Yes (rotation active)" },
      { from: "prev_secret_check", to: "client_post", label: "No (regular state)" },
      { from: "dual_sign", to: "client_post" },
      { from: "client_post", to: "receiver_verify", label: "Request dispatched" },
      { from: "client_post", to: "retry_logic", label: "Failed attempt (non-2xx / timeout)" },
    ],
  },

  // ── Entity Details Section ──
  {
    type: "heading",
    level: 2,
    titleKey: "features.webhookSystem.entityTitle",
    id: "entity",
  },
  {
    type: "code",
    language: "csharp",
    filename: "WebhookSubscription.cs",
    code: `public class WebhookSubscription : AuditableEntity<Guid>
{
    public Guid? TenantId { get; set; }                  // Null = System scope, Guid = Tenant scope
    public WebhookScope Scope { get; set; } = WebhookScope.TenantOnly;
    public WebhookEnvironment Environment { get; set; } = WebhookEnvironment.Production; // Immutable

    [Required] [MaxLength(2048)]
    public string Url { get; set; } = string.Empty;      // Allowed HTTPS destination URL
    [MaxLength(100)] public string? Name { get; set; }
    [MaxLength(50)] public string? UseCase { get; set; }   // Closed metadata allowlist
    [MaxLength(50)] public string? IconKey { get; set; }   // Closed Lucide icon key
    [MaxLength(32)] public string? IconColor { get; set; } // Closed Nexus color token
    public Guid? OwnerUserId { get; set; }               // Non-PII operational steward ID
    public string? Description { get; set; }
    public string[] Events { get; set; } = [];           // Curated catalog event keys
    public bool SubscribeAllEvents { get; set; }         // Expands scope-authorized keys (no "*")
    public string[] Tags { get; set; } = [];             // Max 10 lowercase ASCII tags

    [Required] [AuditRedacted] [MaxLength(128)]
    public string Secret { get; set; } = string.Empty;   // AES-256-GCM at rest; plaintext uses "sc_whsec_" + 64 hex chars (73 chars; legacy 64-char hex supported)

    [AuditRedacted] [MaxLength(128)]
    public string? PreviousSecret { get; set; }          // Previous secret during 24h rotation grace
    public DateTime? PreviousSecretExpiresAt { get; set; }

    public int TimeoutSeconds { get; set; } = 30;        // Bounded 1..60 seconds per attempt
    public WebhookRetryBackoffStrategy RetryBackoffStrategy { get; set; } =
        WebhookRetryBackoffStrategy.Exponential;         // Exponential | Linear | Fixed
    public int InitialRetryDelaySeconds { get; set; } = 10; // Bounded 1..300 seconds
    public int MaxRetryDelaySeconds { get; set; } = 1800;   // Bounded 10..86400 (>= initial)
    public bool DeadLetterEnabled { get; set; } = true;     // false => terminal DeliveryStatus.Failed
    public bool AlertingEnabled { get; set; }
    public int AlertFailureRatePercent { get; set; } = 5;   // Bounded 1..100%
    public int AlertWindowMinutes { get; set; } = 15;       // Bounded 5..1440 minutes

    public int MaxRetries { get; set; } = 3;             // Default 3 retries (configurable up to 10)
    public int ConsecutiveFailures { get; set; }
    public int MaxConsecutiveFailures { get; set; } = 10; // Circuit breaker threshold
    public bool IsActive { get; set; } = true;
}`,
  },

  // ── HMAC Signature Check ──
  {
    type: "heading",
    level: 2,
    titleKey: "features.webhookSystem.hmacTitle",
    id: "hmac",
  },
  { type: "paragraph", contentKey: "features.webhookSystem.hmacIntro" },
  {
    type: "code",
    language: "csharp",
    filename: "WebhookSignatureVerification.cs",
    code: `// Server-side: Sign payload with timestamp prefix
long timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
string signatureInput = $"{timestamp}.{payloadJson}";
using var hmac = new HMACSHA256(Encoding.UTF8.GetBytes(currentSecret));
byte[] hashBytes = hmac.ComputeHash(Encoding.UTF8.GetBytes(signatureInput));
string signature = $"sha256={Convert.ToHexString(hashBytes).ToLowerInvariant()}";
// During active 24h rotation grace, previous signature is appended as ",sha256={previousHash}".

// Dispatched HTTP Headers:
// X-Webhook-Signature: sha256={hash}[,sha256={previousHash}]
// X-Webhook-Timestamp: {timestamp}
// X-Webhook-Event: {eventType}
// X-Webhook-Delivery: {eventDeliveryId} (same for all retries)
// X-Webhook-Attempt: {attemptNumber}
// X-Webhook-Id: {subscriptionId}

// Receiver: Reconstruct signature input & verify any sha256= entry in X-Webhook-Signature
string receivedHeader = request.Headers["X-Webhook-Signature"];
string receivedTimestamp = request.Headers["X-Webhook-Timestamp"];
string requestBody = await ReadBodyAsStringAsync(request);

string computedInput = $"{receivedTimestamp}.{requestBody}";
using var verifierHmac = new HMACSHA256(Encoding.UTF8.GetBytes(mySecret));
byte[] computedHash = verifierHmac.ComputeHash(Encoding.UTF8.GetBytes(computedInput));
byte[] expectedBytes = Encoding.UTF8.GetBytes($"sha256={Convert.ToHexString(computedHash).ToLowerInvariant()}");

bool isValid = receivedHeader
    .Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
    .Any(sig => CryptographicOperations.FixedTimeEquals(expectedBytes, Encoding.UTF8.GetBytes(sig)));`,
  },

  // ── Secret Rotation ──
  {
    type: "heading",
    level: 2,
    titleKey: "features.webhookSystem.secretRotationTitle",
    id: "secret-rotation",
  },
  { type: "paragraph", contentKey: "features.webhookSystem.secretRotationIntro" },
  {
    type: "flowchart",
    title: "Secret Rotation 24-Hour Grace Period Lifecycle",
    direction: "horizontal",
    nodes: [
      { id: "rotate", label: "POST /rotate-secret (one-time secret response)", type: "primary" },
      { id: "backup", label: "PreviousSecret = current Secret", type: "info" },
      { id: "expiry", label: "Set PreviousSecretExpiresAt = Now + 24h", type: "info" },
      {
        id: "generate",
        label: "Secret = new encrypted Secret (GET returns ••••••••)",
        type: "success",
      },
      { id: "dual_sign", label: "Dual-sign in X-Webhook-Signature", type: "warning" },
      { id: "purge", label: "Previous signature omitted after 24h", type: "danger" },
    ],
    connections: [
      { from: "rotate", to: "backup" },
      { from: "backup", to: "expiry" },
      { from: "expiry", to: "generate" },
      { from: "generate", to: "dual_sign", label: "Active grace window" },
      { from: "dual_sign", to: "purge", label: "After 24 hours" },
    ],
  },

  // ── Tenant Hierarchy & Scopes ──
  {
    type: "heading",
    level: 2,
    titleKey: "features.webhookSystem.includeChildrenTitle",
    id: "include-children",
  },
  { type: "paragraph", contentKey: "features.webhookSystem.includeChildrenIntro" },
  {
    type: "table",
    headers: ["Webhook Scope Type", "TenantId Context", "Event Filtering Logic", "Common Use Case"],
    rows: [
      [
        "PlatformOnly",
        "null",
        "Receives events from the platform level only (TenantId = null)",
        "Global analytics / tenant management engines",
      ],
      [
        "AllTenants",
        "null",
        "Receives all events across all tenants in the system",
        "System-wide audits & monitoring dashboard",
      ],
      [
        "TenantOnly",
        "non-null",
        "Receives events originating strictly from own tenant context",
        "Single tenant custom automation hooks",
      ],
      [
        "TenantWithChildren",
        "non-null",
        "Receives events from own tenant and all descendant tenants",
        "Parent companies monitoring branch subsidiaries",
      ],
    ],
  },

  // ── Circuit Breaker Section ──
  {
    type: "heading",
    level: 2,
    titleKey: "features.webhookSystem.circuitBreakerTitle",
    id: "circuit-breaker",
  },
  { type: "paragraph", contentKey: "features.webhookSystem.circuitBreakerIntro" },
  {
    type: "flowchart",
    title: "Webhook Circuit Breaker & Auto-Disable Logic",
    direction: "vertical",
    nodes: [
      { id: "deliver", label: "DeliverAsync execution", type: "default" },
      { id: "is_success", label: "Delivery successful (HTTP 2xx)?", type: "info" },
      { id: "reset_count", label: "Reset ConsecutiveFailures = 0", type: "success" },
      { id: "inc_count", label: "ConsecutiveFailures++", type: "warning" },
      { id: "check_breaker", label: "ConsecutiveFailures >= Max?", type: "info" },
      { id: "disable", label: "IsActive = false (Auto-Disabled)", type: "danger" },
      { id: "audit_log", label: "Log security event (WebhookCircuitBroken)", type: "danger" },
    ],
    connections: [
      { from: "deliver", to: "is_success" },
      { from: "is_success", to: "reset_count", label: "Yes" },
      { from: "is_success", to: "inc_count", label: "No" },
      { from: "inc_count", to: "check_breaker" },
      { from: "check_breaker", to: "disable", label: "Yes" },
      { from: "disable", to: "audit_log" },
    ],
  },

  // ── Retry Policy Section ──
  {
    type: "heading",
    level: 2,
    titleKey: "features.webhookSystem.retryTitle",
    id: "retry",
  },
  { type: "paragraph", contentKey: "features.webhookSystem.retryIntro" },
  {
    type: "table",
    headers: [
      "Attempt / Outcome",
      "Configurable Delay Formula",
      "Default Timing",
      "Mechanism Details",
    ],
    rows: [
      [
        "Attempt 1 (Initial)",
        "Immediate (timeoutSeconds 1–60s)",
        "0s (30s timeout)",
        "Decoupled delivery queued cleanly without blocking business DB transactions",
      ],
      [
        "Attempt 2 (1st Retry)",
        "initialRetryDelaySeconds (1–300s)",
        "10s",
        "Claimed atomically as DeliveryStatus.Retrying by WebhookRetryJob (+0–20% jitter)",
      ],
      [
        "Attempt 3 (2nd Retry)",
        "Exponential: initial*2 | Linear: initial*2 | Fixed: initial",
        "20s (Exp/Lin) / 10s (Fix)",
        "HTTP 429 honors Retry-After directly clamped to [1s..1h]",
      ],
      [
        "Attempt 4 (3rd Retry, default MaxRetries=3)",
        "Exponential: initial*4 | Linear: initial*3 | Fixed: initial",
        "40s (Exp) / 30s (Lin) / 10s (Fix)",
        "Default final retry before DeadLettered (or Failed if deadLetterEnabled=false)",
      ],
      [
        "Attempt 5+ (MaxRetries up to 10)",
        "Capped at maxRetryDelaySeconds (10–86,400s)",
        "Up to 1,800s (30m)",
        "Non-retryable 4xx / SSRF-blocked deliveries terminate immediately",
      ],
      [
        "DeadLettered vs Failed",
        "DeadLetterEnabled toggle",
        "DeadLettered (3) / Failed (4)",
        "DeadLettered allows manual replay (409 if inactive); Failed (deadLetterEnabled=false) is terminal and excluded from replay",
      ],
    ],
  },

  // ── Delivery Logs Details ──
  {
    type: "heading",
    level: 2,
    titleKey: "features.webhookSystem.deliveryLogsTitle",
    id: "delivery-logs",
  },
  { type: "paragraph", contentKey: "features.webhookSystem.deliveryLogsIntro" },
  {
    type: "code",
    language: "csharp",
    filename: "WebhookDeliveryLog.cs",
    code: `public class WebhookDeliveryLog
{
    public Guid Id { get; set; }
    public Guid SubscriptionId { get; set; }
    public Guid? TenantId { get; set; }           // Denormalized owning tenant for indexed RLS
    public Guid EventDeliveryId { get; set; }      // Shared across all retry attempts for dedup
    public Guid? EventTenantId { get; set; }       // Subject tenant context of origin event
    public string EventType { get; set; } = "";
    public string PayloadJson { get; set; } = "";
    
    public string RequestUrl { get; set; } = "";
    public string? RequestHeaders { get; set; }    // JSON string of sent headers (secrets excluded)
    public int HttpStatusCode { get; set; }        // HTTP response code (0 on network/timeout issue)
    public string? ResponseBody { get; set; }      // Snapped response preview (max 2,048 chars)
    
    public DeliveryStatus Status { get; set; }     // Pending, Delivered, Retrying, DeadLettered, Failed
    public DateTime? NextRetryAt { get; set; }
    public int MaxAttempts { get; set; } = 4;      // 1 initial + MaxRetries
    public int AttemptNumber { get; set; }         // Attempt index: 1, 2, 3...
    public double LatencyMs { get; set; }
    public bool IsSuccess { get; set; }
    public string? ErrorMessage { get; set; }
    public DateTime CreatedAt { get; set; }
}`,
  },

  // ── Event Types Catalog ──
  {
    type: "heading",
    level: 2,
    titleKey: "features.webhookSystem.eventsTitle",
    id: "events",
  },
  {
    type: "table",
    headers: ["Subscribable Event Type", "Payload Attributes", "Trigger Point Description"],
    rows: [
      [
        "user.created",
        "Event-specific payload (User ID, Email, TenantId context)",
        "Triggered when a new operational user is registered",
      ],
      [
        "user.updated",
        "Event-specific payload (modified property changes)",
        "Triggered when operational user profile changes are saved",
      ],
      [
        "user.deleted",
        "Event-specific payload (User ID, Soft-delete timestamp)",
        "Triggered when an operational user account is soft-deleted",
      ],
      [
        "user.blocked",
        "Event-specific payload",
        "Triggered when an operational user account is blocked",
      ],
      [
        "user.unblocked",
        "Event-specific payload",
        "Triggered when an operational user account is unblocked",
      ],
      [
        "user.invited",
        "Event-specific payload",
        "Triggered when an operational user is invited to the platform",
      ],
      [
        "tenant.created",
        "Tenant details, plan setting overrides",
        "Triggered when a new tenant/workspace is registered",
      ],
      [
        "tenant.updated",
        "Modified settings or billing preferences",
        "Triggered when workspace configuration is updated",
      ],
      [
        "tenant.deleted",
        "Tenant ID, cascade deletion results status",
        "Triggered when a workspace is soft-deleted",
      ],
      [
        "tenant.suspended",
        "Tenant context snapshot (redacted)",
        "Triggered when a tenant is suspended",
      ],
      [
        "role.created",
        "Role metadata (redacted sensitive fields)",
        "Triggered when a new user role is created",
      ],
      [
        "role.updated",
        "Role permissions or name changes",
        "Triggered when role permissions or metadata are updated",
      ],
      [
        "audit.action",
        "Audited action context, actor, and target resource",
        "Triggered when an auditable platform or tenant action occurs",
      ],
      [
        "security.login_failed",
        "Failed authentication attempt context (redacted secrets)",
        "Triggered on failed authentication attempts",
      ],
    ],
  },

  // ── Subscription Management Endpoints ──
  {
    type: "heading",
    level: 2,
    titleKey: "features.webhookSystem.endpointsManagementTitle",
    id: "management-endpoints",
  },
  {
    type: "api-table",
    endpoints: [
      {
        method: "GET",
        path: "/api/v1/webhooks",
        descriptionKey: "List all subscriptions (tenant-scoped, metadata only)",
        auth: "JWT",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/{id}",
        descriptionKey: "Get subscription details (secret masked with fixed sentinel)",
        auth: "JWT",
        permission: "webhooks.view",
      },
      {
        method: "POST",
        path: "/api/v1/webhooks",
        descriptionKey: "Create subscription (returns generated secret once)",
        auth: "JWT",
        permission: "webhooks.create",
      },
      {
        method: "PUT",
        path: "/api/v1/webhooks/{id}",
        descriptionKey: "Update subscription HTTPS URL, curated events, scope, or retry limits",
        auth: "JWT",
        permission: "webhooks.update",
      },
      {
        method: "DELETE",
        path: "/api/v1/webhooks/{id}",
        descriptionKey: "Permanently remove a webhook subscription",
        auth: "JWT",
        permission: "webhooks.delete",
      },
    ],
  },

  // ── Operations Monitoring Endpoints ──
  {
    type: "heading",
    level: 2,
    titleKey: "features.webhookSystem.endpointsOperationsTitle",
    id: "operations-endpoints",
  },
  {
    type: "api-table",
    endpoints: [
      {
        method: "POST",
        path: "/api/v1/webhooks/{id}/rotate-secret",
        descriptionKey: "Rotate HMAC secret with 24-hour dual-signature grace (shown once)",
        auth: "JWT",
        permission: "webhooks.update",
      },
      {
        method: "PATCH",
        path: "/api/v1/webhooks/{id}/toggle",
        descriptionKey: "Enable/disable subscription (resets circuit breaker on activation)",
        auth: "JWT",
        permission: "webhooks.update",
      },
      {
        method: "POST",
        path: "/api/v1/webhooks/{id}/test",
        descriptionKey:
          "Dispatch default 'webhook.test' ping or optional { eventType } registered IWebhookEventRegistry sample payload (422 Webhook.InvalidEventType if unknown)",
        auth: "JWT",
        permission: "webhooks.update",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/{id}/logs",
        descriptionKey: "Get paginated delivery logs (supports isSuccess filter)",
        auth: "JWT",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/events",
        descriptionKey:
          "Get curated event catalog with key, category, description, and samplePayloadJson",
        auth: "JWT",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/summary",
        descriptionKey:
          "Get enriched command-center summary (?days=30, ?environment; adds p95LatencyMs, totalEventSubscriptions, deltas; alias /dashboard-summary)",
        auth: "JWT",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/deliveries/recent",
        descriptionKey:
          "List cross-endpoint recent deliveries (?status=all|failed|retrying&limit=20; EndpointUrlHost only, omits headers/payload/body/query)",
        auth: "JWT",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/{id}/audit",
        descriptionKey:
          "Get redacted lifecycle audit timeline (?limit=20; omits old/new values, secrets, emails, user IDs, and user agents)",
        auth: "JWT",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/owner-options",
        descriptionKey:
          "List non-PII operational stewards (UserId, DisplayName, Initials; requires webhooks.view plus webhooks.create or webhooks.update)",
        auth: "JWT",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/health",
        descriptionKey: "Get aggregate webhook health summary across scope",
        auth: "JWT",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/{id}/analytics",
        descriptionKey: "Get 30-day delivery analytics for a subscription",
        auth: "JWT",
        permission: "webhooks.view",
      },
      {
        method: "GET",
        path: "/api/v1/webhooks/{id}/dead-letters",
        descriptionKey: "Get paginated dead-lettered deliveries for a subscription",
        auth: "JWT",
        permission: "webhooks.view",
      },
      {
        method: "POST",
        path: "/api/v1/webhooks/dead-letters/{logId}/replay",
        descriptionKey: "Replay a single dead-lettered delivery (requires active subscription)",
        auth: "JWT",
        permission: "webhooks.update",
      },
      {
        method: "POST",
        path: "/api/v1/webhooks/{id}/dead-letters/replay-all",
        descriptionKey: "Replay up to 100 dead-lettered deliveries (requires active subscription)",
        auth: "JWT",
        permission: "webhooks.update",
      },
      {
        method: "POST",
        path: "/api/v1/webhooks/bulk-toggle",
        descriptionKey: "Bulk enable or pause subscriptions for maintenance",
        auth: "JWT",
        permission: "webhooks.update",
      },
    ],
  },
];

registerPage({
  slug: "features/webhook-system",
  titleKey: "features.webhookSystem.title",
  descriptionKey: "features.webhookSystem.description",
  category: "features",
  order: 6,
  sections,
  relatedSlugs: ["features/audit-system", "features/multi-tenancy"],
  lastUpdated: "2026-12-31",
});
