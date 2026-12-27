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
        "Read X-Webhook-Timestamp as Unix seconds. Join its text, a period and the exact JSON body as received. Verify X-Webhook-Signature against sha256= followed by the lowercase hexadecimal HMAC-SHA256 of those UTF-8 bytes using the signing secret. Avoid parsing or reformatting the body before verification.",
      retryTitle: "Automatic Retry & Backoff",
      retryContent:
        "The retry limit excludes the initial attempt. With the default MaxRetries of 3 there can be four attempts. The retry delays are 10 seconds, 60 seconds and 5 minutes. Additional retries use a 30-minute delay. Check the delivery log before replaying a failed event.",
      securityTitle: "HMAC-SHA256 Signature Security",
      securityContent:
        "Show only metadata on API key and webhook detail pages. A webhook secret belongs only in an authorized one-time creation or rotation response. Never use a detail request to reveal it. Keep secrets out of URLs, logs, shared caches, clipboard and browser storage.",
      signatureWarning:
        "Treat the detail response as sensitive until the metadata-only contract is verified. Do not log, cache or copy the response. Use only authorized creation or rotation to receive a signing secret.",
      registeringTitle: "Webhook Management APIs",
    },
  },
};
