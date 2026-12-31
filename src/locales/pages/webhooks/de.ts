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
      retryTitle: "Automatische Wiederholung und Backoff",
      retryContent:
        "Der erste Zustellversuch zählt nicht zum Wiederholungslimit. Beim Standardwert 3 für MaxRetries sind insgesamt vier Versuche möglich. Die Wartezeiten betragen der Reihe nach 10 Sekunden, 60 Sekunden und 5 Minuten; vor jeder weiteren Wiederholung vergehen 30 Minuten. Nicht wiederholbare 4xx-Antworten werden sofort in DeadLettered überführt, 429 beachtet begrenztes Retry-After, und inaktive Abonnements lehnen den Replay (409) bis zur Reaktivierung ab.",
      securityTitle: "HMAC-SHA256-Signatursicherheit",
      securityContent:
        "Zeigen Sie auf Webhook-Detailseiten nur Metadaten mit festem Masken-Sentinel an. Ein Signaturgeheimnis wird mit AES-256-GCM ruhend verschlüsselt und ausschließlich einmalig bei Erstellung oder Rotation ausgegeben. Geben Sie es niemals über GET-Anfragen preis und halten Sie Geheimnisse aus URLs, Protokollen, Caches, Zwischenablage und Browserspeicher heraus.",
      signatureWarning:
        "GET-Antworten für Listen und Details liefern ausschließlich Metadaten mit festem Masken-Sentinel (weder Klartext noch Endzeichen). Beziehen Sie das Signaturgeheimnis nur einmalig bei Erstellung oder Rotation und kopieren oder protokollieren Sie es niemals.",
      registeringTitle: "Webhook-Verwaltungs-APIs",
    },
  },
};
