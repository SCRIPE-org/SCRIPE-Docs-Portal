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
        "Lesen Sie X-Webhook-Timestamp als Unix-Zeit in Sekunden. Verketten Sie den Text des Zeitstempels, einen Punkt und den unveränderten JSON-Nachrichtentext in dieser Reihenfolge. Berechnen Sie mit dem Signaturgeheimnis den HMAC-SHA256 der UTF-8-Bytes dieser Zeichenfolge. Vergleichen Sie X-Webhook-Signature mit dem Präfix sha256= gefolgt vom hexadezimalen Ergebnis in Kleinbuchstaben. Analysieren oder formatieren Sie den JSON-Text erst nach der Prüfung.",
      retryTitle: "Automatische Wiederholung und Backoff",
      retryContent:
        "Der erste Zustellversuch zählt nicht zum Wiederholungslimit. Beim Standardwert 3 für MaxRetries sind insgesamt vier Versuche möglich. Die Wartezeiten betragen der Reihe nach 10 Sekunden, 60 Sekunden und 5 Minuten. Vor jeder weiteren Wiederholung vergehen 30 Minuten. Prüfen Sie vor dem erneuten Versand eines fehlgeschlagenen Ereignisses das Zustellprotokoll.",
      securityTitle: "HMAC-SHA256-Signatursicherheit",
      securityContent:
        "Zeigen Sie auf Detailseiten für API-Schlüssel und Webhooks nur Metadaten an. Ein Webhook-Geheimnis darf ausschließlich einmalig in der Antwort auf eine autorisierte Erstellung oder Rotation erscheinen. Geben Sie es niemals über eine Detailabfrage preis. Halten Sie Geheimnisse aus URLs, Protokollen, gemeinsam genutzten Caches, der Zwischenablage und dem Browserspeicher heraus.",
      signatureWarning:
        "Behandeln Sie die Antwort auf eine Detailabfrage als sensibel, bis bestätigt ist, dass sie ausschließlich Metadaten enthält. Schreiben Sie die Antwort weder ins Protokoll noch in den Cache und kopieren Sie sie nicht. Beziehen Sie das Signaturgeheimnis nur bei einer autorisierten Erstellung oder Rotation.",
      registeringTitle: "Webhook-Verwaltungs-APIs",
    },
  },
};
