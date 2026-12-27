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
        "Interprétez X-Webhook-Timestamp comme un horodatage Unix en secondes. Concaténez la valeur textuelle de cet en-tête, un point et le corps JSON tel que vous l’avez reçu. À l’aide du secret de signature, calculez le HMAC-SHA256 des octets UTF-8 obtenus. Vérifiez que X-Webhook-Signature correspond au préfixe sha256= suivi de la valeur calculée en hexadécimal avec des lettres minuscules. N’analysez pas le corps et ne le reformatez pas avant de vérifier la signature.",
      retryTitle: "Tentative Automatique et Backoff",
      retryContent:
        "La limite de nouvelles tentatives exclut la tentative initiale. Avec la valeur par défaut de 3 pour MaxRetries, le service peut effectuer jusqu’à quatre tentatives. Les délais avant chaque nouvelle tentative sont respectivement de 10 secondes, 60 secondes et 5 minutes. Le délai est de 30 minutes pour chaque tentative supplémentaire. Consultez le journal des livraisons avant de renvoyer un événement dont la livraison a échoué.",
      securityTitle: "Sécurité de Signature HMAC-SHA256",
      securityContent:
        "N’affichez que les métadonnées sur les pages de détail des clés API et des webhooks. Le secret d’un webhook ne peut être communiqué qu’une fois, dans la réponse à une demande autorisée de création ou de rotation. Ne le révélez jamais lors d’une consultation. Excluez les secrets des URL, des journaux, des caches partagés, du presse-papiers et du stockage du navigateur.",
      signatureWarning:
        "Traitez la réponse de la requête de détail comme une donnée sensible tant que vous n’avez pas vérifié que le contrat limite la réponse aux métadonnées. Ne consignez pas la réponse, ne la mettez pas en cache et ne la copiez pas. Obtenez le secret de signature uniquement lors d’une opération autorisée de création ou de rotation.",
      registeringTitle: "APIs de Gestion de Webhooks",
    },
  },
};
