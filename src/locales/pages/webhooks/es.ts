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
        "Interprete X-Webhook-Timestamp como una marca de tiempo Unix en segundos. Concatene el texto de ese encabezado, un punto y el cuerpo JSON tal como lo recibió. Con el secreto de firma, calcule el HMAC-SHA256 de los bytes UTF-8 resultantes. Compruebe que X-Webhook-Signature coincide con el prefijo sha256= seguido del valor calculado en hexadecimal con letras minúsculas. No analice ni reformatee el cuerpo antes de verificar la firma.",
      retryTitle: "Reintento Automático y Retroceso",
      retryContent:
        "El límite de reintentos excluye el intento inicial. Con el valor predeterminado de 3 para MaxRetries, puede haber hasta cuatro intentos. Los tiempos de espera antes de cada reintento son de 10 segundos, 60 segundos y 5 minutos, respectivamente. Cada reintento adicional tiene una espera de 30 minutos. Consulte el registro de entregas antes de reenviar un evento cuya entrega haya fallado.",
      securityTitle: "Seguridad de Firma HMAC-SHA256",
      securityContent:
        "Muestre solo los metadatos en las páginas de detalle de las claves de API y los webhooks. El secreto de un webhook solo puede mostrarse una vez, en la respuesta a una solicitud autorizada de creación o rotación. Nunca lo revele mediante una consulta de detalle. No incluya secretos en las URL, los registros de actividad, las cachés compartidas, el portapapeles ni el almacenamiento del navegador.",
      signatureWarning:
        "Trate la respuesta de la consulta de detalles como información sensible hasta que se verifique que el contrato solo devuelve metadatos. No registre, almacene en caché ni copie la respuesta. Obtenga el secreto de firma únicamente mediante una operación autorizada de creación o rotación.",
      registeringTitle: "APIs de Gestión de Webhooks",
    },
  },
};
