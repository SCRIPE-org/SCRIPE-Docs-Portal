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
      retryTitle: "Reintento Automático y Retroceso",
      retryContent:
        "El límite de reintentos excluye el intento inicial. Con el valor predeterminado de 3 para MaxRetries, puede haber hasta cuatro intentos con esperas de 10 segundos, 60 segundos y 5 minutos (30 minutos en adicionales). Las respuestas 4xx no reintentables pasan de inmediato a DeadLettered, 429 respeta Retry-After acotado y las suscripciones inactivas rechazan la repetición de fallos (409) hasta reactivarse.",
      securityTitle: "Seguridad de Firma HMAC-SHA256",
      securityContent:
        "Muestre solo metadatos con un centinela fijo enmascarado en las páginas de detalle. El secreto de firma se cifra en reposo con AES-256-GCM y solo se devuelve una vez al crear o rotar la suscripción. Nunca lo exponga mediante GET ni lo guarde en URLs, registros, cachés, portapapeles o almacenamiento del navegador.",
      signatureWarning:
        "Las consultas GET de listado y detalle devuelven solo metadatos con un centinela fijo enmascarado (sin texto plano ni sufijos). Obtenga el secreto únicamente en la respuesta única de creación o rotación y evite registrarlo, almacenarlo o copiarlo al portapapeles.",
      registeringTitle: "APIs de Gestión de Webhooks",
    },
  },
};
