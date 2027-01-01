/**
 * Documentation for module export
 */
export const es = {
  modules: {
    webhooks: {
      title: "Webhooks",
      description:
        "Un webhook envía un evento a un destinatario registrado. Consulte el registro de entregas para investigar un intento. El servicio que generó el evento sigue siendo responsable del resultado de la operación de negocio.",
      intro:
        "La entrega confirma que el destinatario acusó recibo del mensaje. Espere a que el servicio responsable confirme el resultado de la operación de negocio.",
      engineTitle: "Motor de Envío de Webhooks",
      engineContent:
        "Utilice X-Webhook-Delivery para identificar las entregas repetidas y X-Webhook-Attempt para distinguir los intentos. X-Webhook-Id identifica la suscripción. Registre el resultado sin guardar secretos ni datos sensibles del evento.",
      payloadTitle: "Estructura y Formato del Payload",
      payloadContent:
        "Interprete X-Webhook-Timestamp como una marca de tiempo Unix en segundos. Concatene el texto de ese encabezado, un punto y el cuerpo JSON tal como lo recibió. Con el secreto de firma, calcule el HMAC-SHA256 de los bytes UTF-8 resultantes. Compruebe que X-Webhook-Signature coincide con el prefijo sha256= seguido del valor calculado en hexadecimal en minúsculas (durante el período de gracia de 24 horas tras rotar, X-Webhook-Signature enumera firmas sha256= separadas por coma para el secreto actual y el anterior). No analice ni reformatee el cuerpo antes de verificar la firma.",
      retryTitle: "Reintento Automático, Política y Alertas",
      retryContent:
        "El límite excluye el intento inicial: con MaxRetries = 3 por defecto (hasta 10), usa timeoutSeconds (1–60, defecto 30), retryBackoffStrategy (Exponential, Linear o Fixed), initialRetryDelaySeconds (1–300, defecto 10) y maxRetryDelaySeconds (10–86400, defecto 1800) con hasta 20% de jitter, más alertas (alertFailureRatePercent 1–100 defecto 5, alertWindowMinutes 5–1440). Las respuestas 4xx no reintentables terminan de inmediato en DeadLettered (o Failed terminal si deadLetterEnabled = false, sin replay), 429 respeta Retry-After acotado y suscripciones inactivas rechazan la repetición (409).",
      securityTitle: "Seguridad de Firma HMAC-SHA256",
      securityContent:
        "Muestre solo metadatos con un centinela fijo enmascarado en las páginas de detalle. El secreto de firma usa el prefijo sc_whsec_ + 64 caracteres hexadecimales (73 caracteres, retrocompatible con secretos hex de 64 caracteres), se cifra en reposo con AES-256-GCM y solo se devuelve una vez al crear o rotar la suscripción. Nunca lo exponga mediante GET ni lo guarde en URLs, registros, cachés, portapapeles o almacenamiento del navegador.",
      signatureWarning:
        "Las vistas GET Detail/Edit muestran permanentemente Not exposed con centinela fijo enmascarado sin botones Eye ni Copy, y owner-options/audit omiten correos PII. Los modales de creación y rotación ocultan el secreto único por defecto con botón Eye y Copy; combínalos con el kit de 9 lenguajes (Node.js (TS), C# (.NET), Python, Go, Rust, Java, PHP, Ruby, cURL + Other (AI Prompt), Copy snippet + Copy AI prompt).",
      registeringTitle: "APIs de Gestión y Observabilidad de Webhooks",
      eventsEndpointDesc: "Lista el catálogo curado de eventos con ejemplos samplePayloadJson.",
      summaryEndpointDesc:
        "Resumen del centro de mando (?days=30, máx. 90; añade p95LatencyMs, totalEventSubscriptions y deltas; alias /dashboard-summary).",
      recentDeliveriesEndpointDesc:
        "Entregas recientes entre endpoints (?status=all|failed|retrying&limit=20, solo host, sin cabeceras ni payloads).",
      auditEndpointDesc:
        "Línea temporal de auditoría redactada (?limit=20; omite valores previos/nuevos, secretos, correos, IDs de usuario y User-Agent).",
      ownerOptionsEndpointDesc:
        "Opciones de responsable sin PII (UserId, DisplayName, Initials; requiere webhooks.view más webhooks.create o webhooks.update).",
    },
  },
};
