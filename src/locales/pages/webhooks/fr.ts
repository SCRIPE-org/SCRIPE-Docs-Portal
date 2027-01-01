/**
 * Documentation for module export
 */
export const fr = {
  modules: {
    webhooks: {
      title: "Webhooks",
      description:
        "Un webhook transmet un événement à un destinataire enregistré. Consultez le journal des livraisons pour examiner une tentative. Le service qui a produit l’événement reste responsable du résultat de l’opération métier.",
      intro:
        "La livraison confirme que le destinataire a accusé réception du message. Attendez que le service responsable confirme le résultat de l’opération métier.",
      engineTitle: "Moteur d'Envoi de Webhooks",
      engineContent:
        "Utilisez X-Webhook-Delivery pour repérer les livraisons répétées et X-Webhook-Attempt pour distinguer les tentatives. X-Webhook-Id identifie l’abonnement. Consignez le résultat sans enregistrer de secrets ni de données sensibles de l’événement.",
      payloadTitle: "Structure et Format du Payload",
      payloadContent:
        "Interprétez X-Webhook-Timestamp comme un horodatage Unix en secondes. Concaténez la valeur textuelle de cet en-tête, un point et le corps JSON tel que vous l’avez reçu. À l’aide du secret de signature, calculez le HMAC-SHA256 des octets UTF-8 obtenus. Vérifiez que X-Webhook-Signature correspond au préfixe sha256= suivi de la valeur calculée en hexadécimal en minuscules (pendant la période de grâce de 24 heures après rotation, X-Webhook-Signature énumère les valeurs sha256= actuelles et précédentes séparées par une virgule). N’analysez pas le corps et ne le reformatez pas avant de vérifier la signature.",
      retryTitle: "Tentative Automatique, Backoff et Alertes",
      retryContent:
        "La limite exclut la tentative initiale : avec MaxRetries = 3 par défaut (jusqu'à 10), la politique combine timeoutSeconds (1–60, défaut 30), retryBackoffStrategy (Exponential, Linear ou Fixed), initialRetryDelaySeconds (1–300, défaut 10) et maxRetryDelaySeconds (10–86400, défaut 1800) avec jusqu'à 20% de gigue, plus des alertes (alertFailureRatePercent 1–100 défaut 5, alertWindowMinutes 5–1440). Les 4xx non réessayables se terminent immédiatement (DeadLettered ou statut terminal Failed si deadLetterEnabled vaut false, exclu du rejeu), 429 respecte Retry-After borné et un abonnement inactif rejette le rejeu (409).",
      securityTitle: "Sécurité de Signature HMAC-SHA256",
      securityContent:
        "N’affichez que les métadonnées avec une sentinelle fixe masquée sur les pages de détail. Un secret de signature utilise le préfixe sc_whsec_ + 64 caractères hexadécimaux (73 caractères, rétrocompatible avec les secrets hex à 64 caractères), est chiffré au repos via AES-256-GCM et renvoyé une seule fois lors d’une création ou rotation autorisée. Ne l’exposez jamais via GET et excluez tout secret des URL, journaux, caches partagés, presse-papiers et stockage du navigateur.",
      signatureWarning:
        "Les vues GET Detail/Edit affichent définitivement Not exposed avec sentinelle masquée sans boutons Eye ni Copy, et owner-options/audit omettent tout e-mail PII. Les modales de création et rotation masquent le secret unique par défaut avec bascule Eye et bouton Copy ; utilisez-les avec le kit 9 langages (Node.js (TS), C# (.NET), Python, Go, Rust, Java, PHP, Ruby, cURL + Other (AI Prompt), Copy snippet + Copy AI prompt).",
      registeringTitle: "APIs de Gestion et d'Observabilité des Webhooks",
      eventsEndpointDesc:
        "Liste le catalogue d'événements pris en charge avec modèles samplePayloadJson.",
      summaryEndpointDesc:
        "Indicateurs du centre de commande (?days=30, max 90 ; p95LatencyMs, totalEventSubscriptions et deltas ; alias /dashboard-summary).",
      recentDeliveriesEndpointDesc:
        "Livraisons récentes multi-endpoints (?status=all|failed|retrying&limit=20, hôte seul, sans en-têtes ni charges utiles).",
      auditEndpointDesc:
        "Chronologie d'audit expurgée (?limit=20 ; omet anciennes/nouvelles valeurs, secrets, e-mails, identifiants et user-agents).",
      ownerOptionsEndpointDesc:
        "Liste des responsables sans PII (UserId, DisplayName, Initials ; exige webhooks.view plus webhooks.create ou webhooks.update).",
    },
  },
};
