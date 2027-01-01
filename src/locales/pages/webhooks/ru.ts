/**
 * Documentation for module export
 */
export const ru = {
  modules: {
    webhooks: {
      title: "Вебхуки",
      description:
        "Вебхук передаёт событие зарегистрированному получателю. Сведения о конкретной попытке ищите в журнале доставки. За результат операции по-прежнему отвечает сервис, создавший событие.",
      intro:
        "Статус доставки означает, что адресат подтвердил получение сообщения. Дождитесь подтверждения результата самой операции от ответственного сервиса.",
      engineTitle: "Движок Отправки Вебхуков",
      engineContent:
        "По значению X-Webhook-Delivery распознавайте повторные доставки, а по X-Webhook-Attempt различайте отдельные попытки. X-Webhook-Id идентифицирует подписку. Фиксируйте результат, не сохраняя секреты и конфиденциальные данные сообщения.",
      payloadTitle: "Структура и Формат Данных",
      payloadContent:
        "Значение X-Webhook-Timestamp задаёт время Unix в секундах. Соедините текстовое значение этой метки, точку и исходное тело сообщения в формате JSON без изменений. С помощью секрета для подписи вычислите HMAC-SHA256 для байтов полученной строки в кодировке UTF-8. Сравните X-Webhook-Signature со строкой из префикса sha256= и шестнадцатеричного значения результата в нижнем регистре (в течение 24-часового переходного периода после ротации X-Webhook-Signature перечисляет через запятую значения sha256= для текущего и предыдущего секретов). До проверки не разбирайте и не переформатируйте тело сообщения.",
      retryTitle: "Автоматический повтор, политика и оповещения",
      retryContent:
        "Первая попытка не входит в лимит: при MaxRetries = 3 по умолчанию (до 10) применяются timeoutSeconds (1–60, по умолчанию 30), retryBackoffStrategy (Exponential, Linear, Fixed), initialRetryDelaySeconds (1–300, по умолчанию 10) и maxRetryDelaySeconds (10–86400, по умолчанию 1800) с джиттером до 20%, а также оповещения (alertFailureRatePercent 1–100 по умолчанию 5, alertWindowMinutes 5–1440). Неповторяемые 4xx сразу завершаются (DeadLettered или терминальный Failed при deadLetterEnabled=false без реплея), 429 учитывает ограниченный Retry-After, а неактивные подписки отклоняют повтор (409).",
      securityTitle: "Безопасность Подписи HMAC-SHA256",
      securityContent:
        "На страницах сведений показывайте только метаданные с фиксированным маскированным маркером. Секрет шифруется в покое с помощью AES-256-GCM и выдаётся однократно при создании или ротации. Никогда не раскрывайте его через GET-запросы и не допускайте попадания в URL, журналы, кеши, буфер обмена и хранилище браузера.",
      signatureWarning:
        "Карточки GET Detail/Edit всегда показывают Not exposed с фиксированной маской без кнопок Eye и Copy, а owner-options и audit скрывают email PII. Модальные окна создания и ротации скрывают одноразовый секрет по умолчанию с переключателем Eye и кнопкой Copy; используйте их с набором для 9 языков (Node.js (TS), C# (.NET), Python, Go, Rust, Java, PHP, Ruby, cURL + Other (AI Prompt), Copy snippet + Copy AI prompt).",
      registeringTitle: "API Управления и Наблюдаемости Вебхуками",
      eventsEndpointDesc:
        "Курируемый каталог поддерживаемых событий с шаблонами samplePayloadJson.",
      summaryEndpointDesc:
        "Сводка командного центра (?days=30, макс. 90; p95LatencyMs, totalEventSubscriptions и дельты; алиас /dashboard-summary).",
      recentDeliveriesEndpointDesc:
        "Недавние доставки по всем эндпоинтам (?status=all|failed|retrying&limit=20, только хост, без заголовков и тела).",
      auditEndpointDesc:
        "Редактированная история аудита (?limit=20; скрывает старые/новые значения, секреты, email, userId и User-Agent).",
      ownerOptionsEndpointDesc:
        "Варианты владельцев без PII (UserId, DisplayName, Initials; требует webhooks.view и webhooks.create или webhooks.update).",
    },
  },
};
