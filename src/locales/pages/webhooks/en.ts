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
      retryTitle: "Automatic Retry & Backoff",
      retryContent:
        "The retry limit excludes the initial attempt. With the default MaxRetries of 3 there can be four attempts. The retry delays are 10 seconds, 60 seconds and 5 minutes. Additional retries use a 30-minute delay. Non-retryable 4xx responses dead-letter immediately, 429 honors bounded Retry-After, and inactive subscriptions reject dead-letter replay (409) until reactivated.",
      securityTitle: "HMAC-SHA256 Signature Security",
      securityContent:
        "Show only metadata with a fixed masked sentinel on webhook detail pages. A webhook signing secret is returned only once in an authorized creation or rotation response and encrypted at rest with AES-256-GCM. Never expose it on GET detail requests or keep secrets in URLs, logs, shared caches, clipboard and browser storage.",
      signatureWarning:
        "GET detail and list responses return metadata only with a fixed masked sentinel (never plaintext or tail characters). Obtain a signing secret solely from the one-time creation or rotation response, and never log, cache or copy it to the clipboard.",
      registeringTitle: "Webhook Management APIs",
    },
  },
};
