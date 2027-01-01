/**
 * Documentation for module export
 */
export const de = {
  modules: {
    webhooks: {
      title: "Webhooks",
      description:
        "Ein Webhook übermittelt ein Ereignis an einen registrierten Empfänger. Prüfen Sie einzelne Zustellversuche im Zustellprotokoll. Für das fachliche Ergebnis bleibt der Dienst verantwortlich, der das Ereignis erzeugt hat.",
      intro:
        "Die Zustellung bestätigt, dass der Empfänger den Eingang der Nachricht quittiert hat. Warten Sie, bis der zuständige Dienst das fachliche Ergebnis bestätigt.",
      engineTitle: "Webhook-Versand-Engine",
      engineContent:
        "Erkennen Sie wiederholte Zustellungen an X-Webhook-Delivery und unterscheiden Sie einzelne Versuche anhand von X-Webhook-Attempt. X-Webhook-Id bezeichnet das Abonnement. Protokollieren Sie das Ergebnis, ohne Geheimnisse oder sensible Nutzdaten zu speichern.",
      payloadTitle: "Payload-Struktur und -Format",
      payloadContent:
        "Lesen Sie X-Webhook-Timestamp als Unix-Zeit in Sekunden. Verketten Sie den Text des Zeitstempels, einen Punkt und den unveränderten JSON-Nachrichtentext in dieser Reihenfolge. Berechnen Sie mit dem Signaturgeheimnis den HMAC-SHA256 der UTF-8-Bytes dieser Zeichenfolge. Vergleichen Sie X-Webhook-Signature mit dem Präfix sha256= gefolgt vom hexadezimalen Ergebnis in Kleinbuchstaben (während der 24h-Übergangsfrist enthält X-Webhook-Signature kommaseparierte sha256=-Werte für das aktuelle und das vorherige Secret). Analysieren oder formatieren Sie den JSON-Text erst nach der Prüfung.",
      retryTitle: "Automatische Wiederholung, Backoff & Alerting",
      retryContent:
        "Der erste Zustellversuch zählt nicht zum Limit: bei Standard MaxRetries = 3 (bis 10) steuern timeoutSeconds (1–60, Standard 30), retryBackoffStrategy (Exponential, Linear, Fixed), initialRetryDelaySeconds (1–300, Standard 10) und maxRetryDelaySeconds (10–86400, Standard 1800) plus bis zu 20% Jitter den Abstand, ergänzt durch Alerting (alertFailureRatePercent 1–100 Standard 5, alertWindowMinutes 5–1440). Nicht wiederholbare 4xx-Antworten enden sofort in DeadLettered (oder terminal in Failed bei deadLetterEnabled = false ohne Replay), 429 beachtet begrenztes Retry-After und inaktive Abonnements blockieren Replay (409).",
      securityTitle: "HMAC-SHA256-Signatursicherheit",
      securityContent:
        "Zeigen Sie auf Webhook-Detailseiten nur Metadaten mit festem Masken-Sentinel an. Ein Signaturgeheimnis verwendet das Präfix sc_whsec_ + 64 Hex-Zeichen (73 Zeichen, abwärtskompatibel zu 64-Hex-Altgeheimnissen), wird mit AES-256-GCM ruhend verschlüsselt und ausschließlich einmalig bei Erstellung oder Rotation ausgegeben. Geben Sie es niemals über GET-Anfragen preis und halten Sie Geheimnisse aus URLs, Protokollen, Caches, Zwischenablage und Browserspeicher heraus.",
      signatureWarning:
        "GET Detail/Edit zeigt dauerhaft Not exposed mit festem Masken-Sentinel ohne Eye- oder Copy-Buttons, und owner-options/Audit enthalten keine PII-E-Mails. Create-/Rotate-Dialoge zeigen das Einmal-Secret maskiert mit Eye-Toggle und Copy-Button; nutzen Sie das 9-Sprachen-Kit (Node.js (TS), C# (.NET), Python, Go, Rust, Java, PHP, Ruby, cURL + Other (AI Prompt), Copy snippet + Copy AI prompt).",
      registeringTitle: "Webhook-Verwaltungs- & Observability-APIs",
      eventsEndpointDesc:
        "Kuratierter Ereigniskatalog inklusive samplePayloadJson-Beispielnutzlasten.",
      summaryEndpointDesc:
        "Command-Center-Metriken (?days=30, max. 90; mit p95LatencyMs, totalEventSubscriptions und Deltas; Alias /dashboard-summary).",
      recentDeliveriesEndpointDesc:
        "Aktuelle Zustellungen über alle Endpunkte (?status=all|failed|retrying&limit=20, nur Host, ohne Header oder Payloads).",
      auditEndpointDesc:
        "Bereinigte Lebenszyklus-Audit-Timeline (?limit=20; ohne Alt-/Neuwerte, Secrets, E-Mails, User-IDs oder User-Agents).",
      ownerOptionsEndpointDesc:
        "Nicht-personenbezogene Owner-Auswahl (UserId, DisplayName, Initials; erfordert webhooks.view plus webhooks.create oder webhooks.update).",
    },
  },
};
