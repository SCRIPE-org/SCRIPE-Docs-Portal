/**
 * Documentation for module export
 */
export const en = {
  modules: {
    webhooks: {
      title: "Webhooks",
      description:
        "A webhook delivers an event to a registered recipient. Use the delivery log to investigate an attempt. The service that produced the event remains responsible for the business result.",
      intro:
        "Delivery confirms that the recipient acknowledged the message. Wait for the owning service to confirm the business result.",
      engineTitle: "Webhook Dispatch Engine",
      engineContent:
        "Use X-Webhook-Delivery to recognize repeated deliveries and X-Webhook-Attempt to distinguish attempts. X-Webhook-Id identifies the subscription. Record the outcome without storing secrets or sensitive payloads.",
      payloadTitle: "Payload Structure & Format",
      payloadContent:
        "Read X-Webhook-Timestamp as Unix seconds. Join its text, a period and the exact JSON body as received. Verify X-Webhook-Signature against sha256= followed by the lowercase hexadecimal HMAC-SHA256 of those UTF-8 bytes using the signing secret (during a 24-hour rotation grace period, X-Webhook-Signature lists comma-separated sha256= values for the current and previous secrets). Avoid parsing or reformatting the body before verification.",
      retryTitle: "Automatic Retry, Policy & Alerting",
      retryContent:
        "The retry limit excludes the initial attempt: with default MaxRetries of 3 (up to 10), retries use configurable timeoutSeconds (1–60, default 30), retryBackoffStrategy (Exponential, Linear, or Fixed), initialRetryDelaySeconds (1–300, default 10), and maxRetryDelaySeconds (10–86400, default 1800) with up to 20% jitter, plus failure alerting (alertFailureRatePercent 1–100 default 5, alertWindowMinutes 5–1440). Non-retryable 4xx responses finish immediately (DeadLettered when deadLetterEnabled is true, or terminal Failed when false and excluded from replay), 429 honors bounded Retry-After, and inactive subscriptions reject dead-letter replay (409) until reactivated.",
      securityTitle: "HMAC-SHA256 Signature Security",
      securityContent:
        "Show only metadata with a fixed masked sentinel on webhook detail pages. A webhook signing secret uses prefix sc_whsec_ + 64 hex chars (73 chars, backward-compatible with legacy 64-char hex secrets), is returned only once in an authorized creation or rotation response, and is encrypted at rest with AES-256-GCM. Never expose it on GET detail requests or keep secrets in URLs, logs, shared caches, clipboard and browser storage.",
      signatureWarning:
        "GET Detail and Edit views stay permanently Not exposed with a fixed masked sentinel and zero Eye/Copy controls, while owner-options/audit omit PII emails. Create and Rotate modals mask the one-time secret by default with an Eye reveal toggle and Copy button; pair with the 9-language Verification Kit (Node.js (TS), C# (.NET), Python, Go, Rust, Java, PHP, Ruby, cURL + Other (AI Prompt), Copy snippet + Copy AI prompt) and never log or cache secrets.",
      registeringTitle: "Webhook Management & Observability APIs",
      eventsEndpointDesc:
        "List the curated subscribable event catalog including samplePayloadJson examples.",
      summaryEndpointDesc:
        "Get command-center metrics (?days=30, max 90; adds p95LatencyMs, totalEventSubscriptions, and deltas; alias /dashboard-summary).",
      recentDeliveriesEndpointDesc:
        "List recent cross-endpoint deliveries (?status=all|failed|retrying&limit=20, host only, omitting headers/payloads/bodies).",
      auditEndpointDesc:
        "Get the redacted subscription lifecycle audit timeline (?limit=20; omits old/new values, secrets, emails, user IDs, and user agents).",
      ownerOptionsEndpointDesc:
        "List non-PII steward options (UserId, DisplayName, Initials; requires webhooks.view plus webhooks.create or webhooks.update).",
    },
  },
};
