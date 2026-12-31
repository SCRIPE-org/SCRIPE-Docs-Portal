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
      retryTitle: "Tentative Automatique et Backoff",
      retryContent:
        "La limite de nouvelles tentatives exclut la tentative initiale. Avec la valeur par défaut de 3 pour MaxRetries, le service effectue jusqu’à quatre tentatives avec des délais de 10 secondes, 60 secondes et 5 minutes (30 minutes pour les suivantes). Les réponses 4xx non réessayables passent immédiatement en DeadLettered, 429 respecte Retry-After borné et un abonnement inactif rejette le rejeu (409) tant qu’il n’est pas réactivé.",
      securityTitle: "Sécurité de Signature HMAC-SHA256",
      securityContent:
        "N’affichez que les métadonnées avec une sentinelle fixe masquée sur les pages de détail. Le secret de signature est chiffré au repos via AES-256-GCM et renvoyé une seule fois lors d’une création ou rotation autorisée. Ne l’exposez jamais via GET et excluez tout secret des URL, journaux, caches partagés, presse-papiers et stockage du navigateur.",
      signatureWarning:
        "Les réponses GET de liste et de détail ne renvoient que des métadonnées et une sentinelle fixe masquée (ni texte clair, ni suffixe). Récupérez le secret uniquement lors de la réponse unique de création ou rotation et ne le journalisez, ne le mettez en cache ni ne le copiez jamais.",
      registeringTitle: "APIs de Gestion de Webhooks",
    },
  },
};
