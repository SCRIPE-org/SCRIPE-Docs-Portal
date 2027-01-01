// FILE-EXCEPTION: file length
/**
 * Docs page locale — RU
 * Auto-generated from monolithic doc locale. Do not edit the generation source.
 */
export const ru = {
  apiReference: {
    overview: {
      title: "Справочник API",
      description:
        "Полная документация по REST API: эндпоинты, примеры запросов/ответов, авторизация и лимиты.",
      intro:
        "SCRIPE API — это RESTful JSON API. Все эндпоинты требуют авторизации через JWT (Bearer-token), за исключением публичных.",
      baseInfoTitle: "Базовая информация",
      authEndpointsTitle: "Эндпоинты аутентификации",
      adminEndpointsTitle: "Эндпоинты управления администраторами",
      userEndpointsTitle: "Управление учётными записями клиентов",
      roleEndpointsTitle: "Эндпоинты ролей и прав (RBAC)",
      tenantEndpointsTitle: "Эндпоинты управления тенантами",
      otherEndpointsTitle: "Прочие эндпоинты",
      responseFormatTitle: "Формат ответа (Response Envelope)",
      swaggerTip:
        "Интерактивное тестирование всех API-эндпоинтов доступно во встроенном UI Swagger по адресу /swagger.",
    },
    authApi: {
      title: "API аутентификации (Админ)",
      description:
        "Вход, обновление (refresh), выход, 2FA, управление профилем и журналы безопасности для администраторов.",
      intro:
        "Обрабатывает авторизацию для панели управления. Все запросы выполняются по базовому пути /api/v1/auth.",
      configTitle: "Базовая конфигурация",
      loginTitle: "Вход (Login)",
      loginDesc: "Возвращает Access и Refresh токены (JWT) после проверки учетных данных.",
      refreshTitle: "Обновление токена (Refresh Token)",
      refreshDesc:
        "Обменивает действительный refresh-токен на новую пару токенов. Ротация (single-use rotation) обязательна.",
      logoutTitle: "Выход (Logout)",
      logoutDesc:
        "[AllowAnonymous] Отзывает текущий refresh-токен и очищает cookie BrandingSettings; поддерживает logoutScope ('app' сохраняет scr.oidc.session, 'central' очищает её) (204 No Content).",
      tfaTitle: "Двухфакторная аутентификация (2FA)",
      tfaIntro: "Поддержка TOTP (Google Authenticator) для дополнительной безопасности входа.",
      tfaEnableDesc: "Генерация секрета и URI QR-кода.",
      tfaConfirmDesc: "Подтверждение настройки 2FA и выдача резервных кодов.",
      tfaVerifyDesc:
        "Завершение входа по паролю + коду или одноразовому тикету twoFactorPendingToken.",
      tfaDisableDesc:
        "Отключение 2FA по паролю + twoFactorCode (блокируется при Require2FA без резервного passkey).",
      tfaBackupDesc: "Генерация нового набора резервных кодов. Старые коды аннулируются.",
      profileTitle: "Управление профилем",
      meDesc: "Получение полного профиля администратора, включая его роль, права и тенант.",
      updateProfileDesc: "Обновление имени и номера телефона.",
      changePasswordDesc:
        "Смена пароля с ротацией сессии и возвратом обновлённого TokenResponse (200 OK).",
      uploadAvatarDesc: "Загрузка аватара (до 2 МБ).",
      removeAvatarDesc: "Удаление аватара.",
      securityTitle: "Эндпоинты безопасности",
      securityLogDesc: "Просмотр недавних событий безопасности (входы, смены паролей).",
      sessionsDesc: "Просмотр активных сессий (устройства, IP-адреса).",
      revokeSessionDesc:
        "Отзыв (уничтожение) конкретной сессии по ID, принудительный выход на устройстве.",
      securityTip: "Журналы безопасности хранятся по умолчанию 90 дней.",
      discoverWorkspacesDesc:
        "Поиск всех доступных рабочих областей и организаций, связанных с учетными данными.",
      revokeAllSessionsDesc:
        "Отзыв всех остальных активных сеансов по чёрному списку соседних JTI при сохранении текущей активной сессии.",
      federationEndpointsTitle: "Центральная федерация и Session Micro-Relay для доменов",
      centralOidcCallbackDesc:
        "[AllowAnonymous] Центральный callback OIDC на api.scripe.org для погашения ExternalAuthStateTicket и выдачи 120s ExternalAuthHandoffTicket.",
      centralSamlAcsDesc:
        "[AllowAnonymous] Центральный SAML 2.0 ACS-обработчик, выпускающий 120s SHA-256 ExternalAuthHandoffTicket на auth.scripe.org или проверенный домен.",
      ssoHandoffDesc:
        "[AllowAnonymous] Атомарное однократное погашение ExternalAuthHandoffTicket (auth:ext-handoff-used:{sha256}) в токены или 2FA/выбор области.",
      relayEstablishDesc:
        "First-party Node.js BFF HMAC micro-relay (X-Scripe-Session-Relay-*) для создания сессии и записи __Host-scripe_refresh_token.",
      relayRefreshDesc:
        "First-party Node.js BFF HMAC micro-relay для ротации __Host-scripe_refresh_token на кастомных доменах.",
      relayLogoutDesc:
        "First-party Node.js BFF micro-relay для передачи logoutScope ('app' или 'central') и очистки __Host-scripe_refresh_token.",
      getExternalLoginsDesc:
        "Список внешних провайдеров SSO и сервисов аутентификации, привязанных к учетной записи.",
      linkExternalLoginDesc:
        "Запуск Sudo-защищённой федеративной привязки OIDC/SAML (/external-logins/link возвращает 410 Gone).",
      unlinkExternalLoginDesc:
        "Отвязка внешнего сервиса аутентификации от учетной записи администратора.",
      requestPasswordResetDesc:
        "Запуск восстановления пароля администратора с одноразовым проверочным кодом.",
      verifyResetOtpDesc:
        "Проверка одноразового пароля (OTP) для подтверждения восстановления доступа.",
      resetPasswordDesc:
        "Завершение сброса пароля по ResetGrantToken; возвращает 204 No Content без автовхода.",
      passwordPolicyDesc:
        "Анонимное получение политики сложности паролей тенанта для настройки и сброса.",
      forceChangePasswordDesc:
        "Выполнение принудительной смены пароля (mcp=true) с перевыпуском TokenResponse.",
    },
    userAuthApi: {
      title: "API аутентификации клиентов",
      description:
        "Самостоятельная регистрация, подтверждение почты/телефона, OAuth, сброс пароля и 2FA для конечных пользователей.",
      intro:
        "Пайплайн авторизации для конечных пользователей (клиентов тенанта), полностью изолированный от администраторов.",
      configTitle: "Базовая конфигурация",
      registerTitle: "Регистрация",
      registerDesc:
        "Создание новой учетной записи клиента. Инициирует отправку письма с подтверждением.",
      loginTitle: "Вход",
      loginDesc: "Возвращает JWT токены с правами пользователя.",
      externalTitle: "Внешняя аутентификация (OAuth)",
      externalIntro: "Вход через Google, Facebook, Apple или Microsoft (Social Login).",
      externalLoginDesc: "Связывает внешний социальный профиль с учетной записью в системе.",
      verificationTitle: "Верификация Email и телефона",
      verifyEmailDesc: "Подтверждение почты через 6-значный OTP-код.",
      verifyPhoneDesc: "Подтверждение номера телефона через OTP (SMS).",
      sendVerificationDesc: "Отправка кода подтверждения (защищено Rate Limiting).",
      passwordResetTitle: "Сброс пароля",
      forgotPasswordDesc:
        "Запрос кода сброса пароля. Всегда возвращает 200 OK (предотвращение перебора email-ов).",
      resetPasswordDesc: "Установка нового пароля на основе OTP-кода.",
      tokenTitle: "Управление токенами",
      refreshDesc: "Бесшовное обновление access-токенов (Refresh).",
      logoutDesc:
        "[AllowAnonymous] Отзыв текущего refresh-токена и очистка cookie; logoutScope ('app' сохраняет scr.oidc.session, 'central' очищает её) (204 No Content).",
      tfaTitle: "2FA для пользователей",
      tfaEnableDesc: "Генерация TOTP-секрета.",
      tfaConfirmDesc: "Подтверждение 2FA и выдача резервных кодов.",
      tfaVerifyDesc: "Завершение входа по паролю + коду или тикету twoFactorPendingToken.",
      tfaDisableDesc:
        "Отключение 2FA по паролю + twoFactorCode (блокируется при Require2FA без passkey).",
      tfaBackupDesc: "Генерация новых резервных кодов.",
      profileTitle: "Профиль пользователя",
      meDesc: "Получение данных пользователя.",
      updateProfileDesc: "Обновление телефона и имени.",
      changePasswordDesc:
        "Смена пароля с ротацией активной сессии и возвратом TokenResponse (200 OK).",
      passwordPolicyDesc: "Анонимное получение требований сложности пароля тенанта.",
      forceChangePasswordDesc:
        "Обязательная смена пароля (mcp=true) для пользователя с перевыпуском TokenResponse.",
      summaryTitle: "Резюме по эндпоинтам",
      diffNote:
        "Для клиентов используется /api/v1/auth/customer-account/*, для администраторов — /api/v1/auth/user/*. Токены клиентов должны содержать principal_type=customer_account. Если атрибут отсутствует, войдите снова.",
      loginProviderDesc: "Инициация процесса входа через внешний SSO или OAuth2 провайдер.",
      sendEmailVerificationDesc:
        "Отправка проверочного токена на основной подтвержденный email пользователя.",
      sendPhoneVerificationDesc:
        "Отправка одноразового SMS-кода подтверждения на номер мобильного телефона пользователя.",
      getExternalLoginsDesc:
        "Список всех внешних учетных записей, привязанных к данному пользователю.",
      linkExternalLoginDesc:
        "Прямой endpoint /external-logins/link удалён (410 Gone); привязка выполняется через вход провайдера.",
      unlinkExternalLoginDesc: "Отвязка внешней службы авторизации от учетной записи пользователя.",
    },
    adminApi: {
      title: "API управления администраторами",
      description:
        "Полный CRUD-цикл, операции с аккаунтами, массовые (bulk) действия и имперсонация (Impersonation).",
      intro: "Управление жизненным циклом администраторов внутри тенанта.",
      crudTitle: "CRUD эндпоинты администраторов",
      listDesc: "Вывод списка администраторов с пагинацией, фильтрацией и сортировкой.",
      getByIdDesc: "Получение полной карточки администратора.",
      createDesc: "Создание нового администратора и привязка к роли/тенанту.",
      updateDesc: "Обновление данных профиля администратора.",
      deleteDesc: "Мягкое удаление (soft-delete) администратора.",
      actionsTitle: "Действия над аккаунтами",
      activateDesc: "Активация отключенного аккаунта.",
      deactivateDesc: "Деактивация аккаунта (запрет на вход).",
      blockDesc: "Блокировка аккаунта (немедленное закрытие доступа).",
      unblockDesc: "Разблокировка аккаунта.",
      unlockDesc: "Снятие временной 15-минутной блокировки (после брутфорса паролей).",
      resetPasswordDesc:
        "Принудительный сброс пароля (отправка нового временного пароля на email).",
      bulkTitle: "Массовые операции (Bulk)",
      bulkIntro: "Выполнение действий над массивом ID в рамках одной транзакции SQL.",
      bulkActivateDesc: "Массовая активация аккаунтов.",
      bulkDeactivateDesc: "Массовая деактивация аккаунтов.",
      bulkDeleteDesc: "Массовое мягкое удаление.",
      bulkDeleteAllDesc:
        "Массовое удаление всех аккаунтов, соответствующих текущему фильтру (с поддержкой исключений ExcludeIds).",
      impersonationTitle: "Имперсонация (Impersonation)",
      impersonateDesc:
        "Войти в систему под именем другого администратора (с полным ведением двойного аудита).",
      stopImpersonateDesc: "Вернуться в свою учетную запись SuperAdmin.",
      transferDesc: "Передача прав владельца (Owner) другому администратору.",
      protectDesc: "Включить флаг защиты от удаления (IsProtected).",
      impersonationWarning:
        "Требуется SuperAdmin + X-Sudo-Token. Действия аудируются под обоими идентификаторами, прерываются при отзыве любого из аккаунтов и ограничены нерасширяемым лимитом в 8 часов.",
      queryParamsTitle: "Параметры запроса (Query Params)",
    },
    tenantApi: {
      title: "API управления тенантами (Мультитенантность)",
      description: "CRUD тенантов, иерархия, настройки ограничений (квот) и брендирование.",
      intro:
        "Оркестрация мультитенантной архитектуры. Родительские тенанты могут управлять дочерними филиалами.",
      crudTitle: "CRUD тенанта",
      listDesc: "Вывод списка дочерних тенантов.",
      getByIdDesc: "Получение данных тенанта, включая его квоты и статистику.",
      createDesc: "Создание нового дочернего тенанта.",
      updateDesc: "Обновление слага (slug) и базовой информации.",
      deleteDesc: "Мягкое удаление тенанта (все дочерние элементы и пользователи деактивируются).",
      hierarchyTitle: "Иерархия и статистика",
      hierarchyIntro: "Вывод древовидной структуры тенантов (дерева филиалов).",
      hierarchyDesc: "Получение полного дерева тенантов (в формате JSON).",
      childrenDesc: "Список прямых дочерних филиалов конкретного тенанта.",
      myChildrenDesc: "Список прямых дочерних филиалов текущего тенанта администратора.",
      statsDesc: "Статистика тенанта (счетчики пользователей, потребление хранилища).",
      adminsDesc: "Список администраторов, принадлежащих тенанту.",
      rolesDesc: "Список доступных ролей тенанта.",
      permissionsDesc: "Список доступных разрешений.",
      settingsTitle: "Настройки тенанта",
      getSettingsDesc: "Получение полных настроек (TenantSettings).",
      updateSettingsDesc: "Обновление политик, квот и языка.",
      mySettingsDesc: "Быстрое обновление настроек своего (текущего) тенанта.",
      uploadLogoDesc: "Загрузка логотипа для white-label интерфейсов.",
      settingsNote:
        "Дочерние тенанты наследуют настройки родителя по умолчанию, если не переопределено иное.",
      myTenantAndChildrenDesc:
        "Получение текущего арендатора и всех прямых дочерних арендаторов со структурой подчинения.",
      descendantCountDesc:
        "Получение суммарного количества всех вложенных рабочих областей арендаторов в поддереве.",
      creationPermissionsDesc:
        "Проверка административных прав на создание дочерних арендаторов и распределение квот.",
      permissionsGroupedDesc:
        "Получение всех разрешений, сгруппированных по функциональным модулям для назначения ролей.",
      updatePermissionsDesc:
        "Обновление делегированных прав и назначенных политик функционала для арендатора.",
      getDomainsDesc:
        "Список всех зарегистрированных пользовательских доменов и токенов верификации арендатора.",
      addDomainDesc:
        "Регистрация нового пользовательского домена для white-label маршрутизации с проверкой DNS.",
      removeDomainDesc:
        "Удаление привязки пользовательского домена из конфигурации маршрутизации арендатора.",
      setPrimaryDomainDesc:
        "Назначение подтвержденного домена в качестве основного для коммуникаций арендатора.",
      verifyDomainDesc:
        "Запуск асинхронной проверки записей DNS TXT/CNAME для подтверждения владения доменом.",
    },
    rolePermissionApi: {
      title: "API ролей и прав (RBAC)",
      description:
        "Управление профилями должностей (Ролями), распределение прав и переопределение видимости полей.",
      intro: "Система управления доступом на основе ролей (RBAC). Роли ограничены рамками тенанта.",
      rolesCrudTitle: "CRUD операций с ролями",
      listRolesDesc: "Вывод списка ролей тенанта со статистикой.",
      getRoleDesc: "Получение роли вместе со связанными правами и видимостью меню.",
      createRoleDesc: "Создание новой кастомной роли.",
      updateRoleDesc: "Обновление описания роли.",
      deleteRoleDesc: "Удаление роли (невозможно, если к роли привязаны активные администраторы).",
      cloneRoleDesc: "Быстрое создание копии роли (клонирование).",
      assignTitle: "Назначение прав (Permissions)",
      assignPermDesc:
        "Замена всех прав роли в формате Nuke & Pave (включая ограничения на уровне полей).",
      getPermDesc: "Получение назначенных прав.",
      syncScopesDesc: "Синхронизация ограничений от родительского тенанта.",
      tenantScopedTitle: "Роли тенантов",
      tenantScopedIntro:
        "Тенант не может использовать права, которые не предоставлены ему родительской компанией.",
      myTenantRolesDesc: "Список ролей текущего тенанта.",
      availablePermDesc: "Доступные для выдачи права (Pool).",
      permissionsTitle: "Права в коде (Только чтение)",
      permissionsIntro:
        "Права (Actions) создаются разработчиками в коде бэкенда (C# Attributes). Их нельзя создать через API.",
      listPermissionsDesc: "Список всех прав, зарегистрированных в системе.",
      myPermissionsDesc: "Получение всех эффективных прав текущего администратора.",
      getPermByIdDesc: "Детали конкретного права.",
      categoriesDesc: "Группировка прав по категориям (для UI чекбоксов).",
      availableForTenantDesc: "Доступные права при создании нового тенанта.",
      seededNote: "Права инициализируются в БД автоматически при запуске приложения (Seeding).",
    },
    userGroupsApi: {
      title: "API групп пользователей (User Groups)",
      description:
        "Массовое назначение ролей и ограничений (Restrictions) множеству администраторов.",
      intro: "Управление большими командами администраторов (флотом) через единые группы политик.",
      crudTitle: "CRUD групп",
      listGroupsDesc: "Список групп с пагинацией.",
      myTenantGroupsDesc: "Облегченный запрос для выпадающих списков (Dropdowns).",
      getGroupDesc: "Глубокая загрузка группы (включая роли, ограничения полей и членов группы).",
      groupsByTenantDesc: "Фильтрация групп по ID тенанта (только для SuperAdmin).",
      createGroupDesc: "Создание новой группы.",
      createGroupMyTenantDesc: "Создание группы в текущем тенанте.",
      updateGroupDesc: "Обновление метаданных и синхронизация ролей группы (Nuke & Pave).",
      deleteGroupDesc: "Мягкое удаление группы (администраторы автоматически отвязываются).",
      groupMembersTitle: "Участники группы (Members)",
      groupMembersIntro: "Управление связями (Junction table) администраторов с группой.",
      addMembersDesc: "Добавление участников (идемпотентная операция).",
      removeMemberDesc: "Удаление участника из группы.",
      groupRolesRestrictionsTitle: "Роли и ограничения группы",
      groupRolesRestrictionsIntro: "Управление матрицей прав, передаваемых всем членам группы.",
      setGroupRolesDesc: "Полная синхронизация массива ролей группы (Nuke & Pave).",
      setGroupRestrictionsDesc: "Синхронизация ограничений полей (JSON) для группы.",
      bulkCascadeTitle: "Массовые и каскадные операции",
      bulkCascadeIntro:
        "Операции с несколькими группами одновременно, с возможностью затронуть (каскадно) всех их членов.",
      bulkActivateDesc: "Массовая активация групп.",
      bulkDeactivateDesc: "Массовая деактивация групп.",
      bulkDeleteDesc: "Массовое удаление (soft-delete) групп с каскадным удалением участников.",
      bulkActivateAllDesc:
        "Массовая активация всех групп пользователей, соответствующих указанным критериям фильтрации (поддерживает cascadeUsers).",
      bulkDeactivateAllDesc:
        "Массовая деактивация всех групп пользователей, соответствующих указанным критериям фильтрации (поддерживает cascadeUsers).",
      bulkDeleteAllDesc:
        "Массовое мягкое удаление (soft-delete) всех групп пользователей, соответствующих указанным критериям фильтрации (поддерживает cascadeUsers).",
      cascadeWarningNode:
        "Каскадные операции безопасно пропускают администраторов с флагом Protected (владельцев тенанта).",
    },
    webhookEmailApi: {
      title: "API Webhook, Email и Уведомлений",
      description:
        "Подписки на Webhook (HMAC), почтовые рассылки (Bulk emails) и In-App уведомления (SignalR).",
      intro: "Асинхронные коммуникации с внешним миром через фоновые задачи (Hangfire).",
      webhooksTitle: "Событийные Webhooks",
      webhooksIntro:
        "SCRIPE отправляет подписанные HTTP POST-запросы на HTTPS-адреса, прошедшие SSRF-валидацию, с подписью HMAC-SHA256 от «{X-Webhook-Timestamp}.{rawBody}» в X-Webhook-Signature. Используйте ключи из каталога: customer_account.created, customer_account.updated, customer_account.deleted, customer_account.blocked, customer_account.unblocked и customer_account.invited или subscribeAllEvents (без wildcard «*») и до 10 ASCII tags.",
      listWebhooksDesc:
        "Список webhook-подписок текущей области (поддерживает ?environment; только метаданные с фиксированным маскированным маркером).",
      getWebhookDesc:
        "Получает карточку подписки, включая timeoutSeconds (1–60), retryBackoffStrategy (Exponential|Linear|Fixed), initialRetryDelaySeconds (1–300), maxRetryDelaySeconds (10–86400), deadLetterEnabled, tags и параметры оповещений (секрет замаскирован).",
      createWebhookDesc:
        "Создаёт webhook-подписку (неизменяемое environment Production|Staging|Development, subscribeAllEvents, tags, политику повторов и оповещения; сервер генерирует секрет HMAC-SHA256 с префиксом sc_whsec_ + 64 hex-символа, обратно совместимый со старым 64-символьным форматом, и возвращает его один раз в ответе 201 Created).",
      updateWebhookDesc:
        "Обновляет HTTPS URL, выбранные события или subscribeAllEvents, retryBackoffStrategy, timeoutSeconds, deadLetterEnabled, tags и оповещения (environment неизменяемо; недопустимые значения отклоняются).",
      deleteWebhookDesc: "Удаление подписки.",
      testWebhookDesc:
        "Отправка ping-события webhook.test по умолчанию или примера { eventType } из IWebhookEventRegistry (422 Webhook.InvalidEventType при неизвестном типе).",
      rotateSecretDesc:
        "Ротация секрета HMAC-SHA256 с 24-часовым периодом двойной подписи (новый секрет возвращается однократно).",
      webhookEventsDesc: "Возвращает курируемый каталог событий с шаблонами samplePayloadJson.",
      webhookSummaryDesc:
        "Возвращает расширенную сводку командного центра (?days=30, макс. 90; включает p95LatencyMs, totalEventSubscriptions и дельты; алиас /dashboard-summary).",
      recentDeliveriesDesc:
        "Список недавних доставок по всем эндпоинтам (?status=all|failed|retrying&limit=20, макс. 100; только хост без заголовков и тела, включает Failed при deadLetterEnabled=false).",
      webhookAuditDesc:
        "Редактированная лента аудита жизненного цикла подписки (?limit=20, макс. 100; скрывает старые/новые значения, секреты, email, userId и User-Agent).",
      webhookLogsDesc: "Постраничные логи доставки подписки (поддерживает фильтр ?isSuccess).",
      ownerOptionsDesc:
        "Список доступных владельцев без PII (UserId, DisplayName, Initials без email; требует webhooks.view и webhooks.create или webhooks.update).",
      emailTitle: "Система E-mail",
      emailIntro:
        "Встроенный почтовый движок с поддержкой массовых рассылок (Bulk), отложенной отправкой и очередями (Queue).",
      listEmailsDesc:
        "Просмотр логов отправленных, в очереди и ошибочных (Failed) писем. Требуется разрешение emails.view.",
      sendEmailDesc:
        "Отправьте одно письмо. В поле recipientType укажите User, CustomerAccount или Custom. Требуется разрешение emails.create.",
      sendBulkDesc:
        "Отправьте письмо с одной темой и текстом на все адреса из recipientEmails. Требуется разрешение emails.create.",
      cancelEmailDesc:
        "Отмена письма, ожидающего в очереди (до отправки). Требуется разрешение emails.create.",
      resendEmailDesc:
        "Принудительная повторная отправка (Retry) неудачного письма. Требуется разрешение emails.create.",
      emailStatsDesc: "Статистика (успех, ошибки, bounce rate). Требуется разрешение emails.view.",
      searchRecipientsDesc:
        "Поиск администраторов по логину. Введите не менее двух символов. Возвращается до десяти результатов. Требуется разрешение emails.view.",
      templatesTitle: "Шаблоны сообщений (Scriban)",
      templatesIntro: "Создание шаблонов с подстановкой переменных (Liquid-совместимый синтаксис).",
      listTemplatesDesc: "Каталог шаблонов.",
      getTemplateDesc: "Просмотр кода шаблона.",
      createTemplateDesc: "Создание нового HTML/Text шаблона.",
      updateTemplateDesc: "Обновление кода или темы шаблона.",
      deleteTemplateDesc: "Удаление шаблона.",
      previewTemplateDesc: "Предварительный рендеринг шаблона с тестовыми данными перед отправкой.",
      renderTemplateDesc: "Финальный рендеринг HTML + Fallback text.",
      notificationsTitle: "Внутренние уведомления (In-App Push)",
      listNotificationsDesc: "Список уведомлений пользователя.",
      unreadCountDesc: "Получение количества (Int32) непрочитанных уведомлений (для бейджей UI).",
      markReadDesc: "Отметить одно уведомление как прочитанное.",
      markAllReadDesc: "Отметить все уведомления как прочитанные.",
      deleteNotifDesc: "Удаление уведомления.",
      searchTargetsDesc: "Поиск целевых пользователей для отправки уведомления.",
      signalrTip:
        "Уведомления передаются через WebSocket-соединение SignalR, мгновенно появляясь в интерфейсе пользователя без перезагрузки страницы (polling).",
    },
    systemApi: {
      title: "Системное API (Global & Dashboard)",
      description:
        "Аналитика дашборда, динамические меню, корзина, загрузка файлов и метрики работоспособности (Health Checks).",
      intro: "Платформенные операции центрального ядра системы SCRIPE.",
      dashboardTitle: "Аналитика Дашборда (KPIs)",
      dashboardIntro:
        "Предоставляет метрики и графики в реальном времени с автоматической фильтрацией по тенанту администратора.",
      summaryDesc: "KPI-сводка (счетчики администраторов, пользователей, логинов и хранилища).",
      loginActivityDesc: "График активности входов во времени (успешные vs неудачные).",
      recentChangesDesc: "Последние изменения в системе (события аудита).",
      eventDistDesc: "Распределение типов событий аудита (для круговых диаграмм/Pie chart).",
      securityEventsDesc: "Оповещения о безопасности (брутфорс атаки, заблокированные аккаунты).",
      blockedIpsDesc: "Рейтинг наиболее часто блокируемых IP-адресов.",
      dashboardExportTitle: "Экспорт дашборда",
      exportOverviewDesc: "Экспорт KPI-сводки в форматы CSV/Excel/PDF.",
      exportAnalyticsDesc: "Экспорт аналитики (включает графики в формате PDF).",
      exportSecurityDesc: "Экспорт инцидентов безопасности для compliance-отчетов.",
      menuTitle: "Управление меню (Sidebar Navigation)",
      listMenusDesc: "Вывод всей структуры меню (дерево).",
      myMenuDesc:
        "Вывод персонализированного меню текущего администратора (с учетом прав и видимости роли).",
      roleVisibilityDesc: "Настройка видимости пункта меню для определенных ролей.",
      recycleBinTitle: "Корзина (Мягкое удаление)",
      listDeletedDesc: "Список удаленных записей с датой и возможностью восстановления.",
      restoreDesc: "Восстановление мягко удаленной сущности (возврат в активное состояние).",
      purgeDesc: "Перманентное уничтожение сущности (необратимая очистка БД / hard delete).",
      filesTitle: "Управление файлами (File Management)",
      uploadDesc: "Загрузка файла. Возвращает URL доступа и метаданные.",
      downloadDesc: "Скачивание или потоковая передача (Stream) файла по ID.",
      deleteFileDesc: "Удаление загруженного файла из хранилища (S3 / Local / Azure).",
      settingsTitle: "Глобальные системные настройки",
      getSettingsDesc:
        "Получение глобальных настроек платформы (Email SMTP конфигурация, глобальная безопасность).",
      updateSettingsDesc: "Обновление настроек платформы (применяются мгновенно без перезапуска).",
      resetSettingsDesc: "Сброс всех настроек до заводских значений по умолчанию.",
      readinessDesc:
        "Эндпоинт проверки работоспособности (Health Check / Readiness probe). Проверяет доступность базы данных, кэша Redis, Blob-хранилища и Hangfire.",
      healthTitle: "Диагностические Пробы и Проверка Здоровья Системы",
      healthCheckDesc:
        "Проверка работоспособности сервиса, возвращающая текущий статус системы и метку времени.",
    },
  },
};
