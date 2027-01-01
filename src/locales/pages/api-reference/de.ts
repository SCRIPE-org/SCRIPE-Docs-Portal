// FILE-EXCEPTION: file length
/**
 * Docs page locale — DE
 * Auto-generated from monolithic doc locale. Do not edit the generation source.
 */
export const de = {
  apiReference: {
    overview: {
      title: "API-Referenz",
      description: "Vollständige REST-API-Dokumentation mit Authentifizierung und Beispielen.",
      intro: "Die SCRIPE API ist eine RESTful JSON API, gesichert durch JWT Bearer-Tokens.",
      baseInfoTitle: "Basis-Informationen",
      authEndpointsTitle: "Authentifizierungs-Endpunkte",
      adminEndpointsTitle: "Admin-Verwaltungs-Endpunkte",
      userEndpointsTitle: "Kundenkonten verwalten",
      roleEndpointsTitle: "Rollen- & Berechtigungs-Endpunkte",
      tenantEndpointsTitle: "Mandanten-Verwaltungs-Endpunkte",
      otherEndpointsTitle: "Weitere Endpunkte",
      responseFormatTitle: "Antwort-Format",
      swaggerTip: "Interaktive API-Dokumentation ist unter /swagger verfügbar.",
    },
    authApi: {
      title: "Authentifizierungs-API (Admin)",
      description: "Admin-Login, Refresh, Logout, 2FA und Profilverwaltung.",
      intro: "Alle Endpunkte für das Admin-Dashboard nutzen den /api/v1/auth Pfad.",
      configTitle: "Basis-Konfiguration",
      loginTitle: "Login",
      loginDesc: "Gibt Access- und Refresh-Tokens zurück.",
      refreshTitle: "Refresh Token",
      refreshDesc: "Tauscht ein gültiges Refresh-Token gegen ein neues Token-Paar.",
      logoutTitle: "Logout",
      logoutDesc:
        "[AllowAnonymous] Widerruft das aktuelle Refresh-Token und löscht BrandingSettings-Sitzungscookies; unterstützt logoutScope ('app' erhält scr.oidc.session, 'central' löscht es) mit 204 No Content.",
      tfaTitle: "Zwei-Faktor-Authentifizierung",
      tfaIntro: "TOTP-basiertes 2FA für zusätzliche Sicherheit.",
      tfaEnableDesc: "Generiert einen QR-Code für Authenticator-Apps.",
      tfaConfirmDesc: "Bestätigt das Setup und liefert Backup-Codes.",
      tfaVerifyDesc:
        "Anmeldung über Passwort + Code oder einmaliges twoFactorPendingToken abschließen.",
      tfaDisableDesc:
        "2FA per Passwort + twoFactorCode deaktivieren (bei Require2FA ohne Passkey-Fallback blockiert).",
      tfaBackupDesc: "Generiert neue Backup-Codes (alte werden ungültig).",
      profileTitle: "Profilverwaltung",
      meDesc: "Holt das Profil des authentifizierten Admins.",
      updateProfileDesc: "Aktualisiert Name und Telefonnummer.",
      changePasswordDesc: "Passwort ändern und rotierte TokenResponse (200 OK) zurückgeben.",
      uploadAvatarDesc: "Lädt ein Profilbild hoch (max 2 MB).",
      removeAvatarDesc: "Entfernt das aktuelle Profilbild.",
      securityTitle: "Sicherheits-Endpunkte",
      securityLogDesc: "Zeigt kürzliche Sicherheitsereignisse (Logins etc.) an.",
      sessionsDesc: "Listet alle aktiven Sitzungen (Geräte/IPs).",
      revokeSessionDesc: "Widerruft eine spezifische Sitzung.",
      securityTip: "Sicherheitslogs werden standardmäßig für 90 Tage aufbewahrt.",
      discoverWorkspacesDesc:
        "Alle mit den Anmeldedaten zugänglichen Workspaces und Organisationen ermitteln.",
      revokeAllSessionsDesc:
        "Alle anderen aktiven Sitzungen durch Blacklisting von Geschwister-JTIs widerrufen und dabei die aktuelle Sitzung des Aufrufers erhalten.",
      federationEndpointsTitle: "Zentrale Federation & Custom-Domain Session-Relay",
      centralOidcCallbackDesc:
        "[AllowAnonymous] Zentraler OIDC-Callback auf api.scripe.org zum Einlösen von ExternalAuthStateTicket und Ausstellen eines 120s ExternalAuthHandoffTicket.",
      centralSamlAcsDesc:
        "[AllowAnonymous] Zentraler SAML 2.0 ACS-Handler zum Erzeugen eines 120s SHA-256 ExternalAuthHandoffTicket Richtung auth.scripe.org oder Custom-Domain.",
      ssoHandoffDesc:
        "[AllowAnonymous] Atomares einmaliges Einlösen eines ExternalAuthHandoffTicket (auth:ext-handoff-used:{sha256}) in Sitzungstokens oder 2FA-/Workspace-Status.",
      relayEstablishDesc:
        "First-Party Node.js BFF Micro-Relay mit HMAC-SHA256 X-Scripe-Session-Relay-* Headern zum Setzen von __Host-scripe_refresh_token.",
      relayRefreshDesc:
        "First-Party Node.js BFF Micro-Relay zur Rotation von __Host-scripe_refresh_token über HMAC-signierten API-Aufruf.",
      relayLogoutDesc:
        "First-Party Node.js BFF Micro-Relay zur Weiterleitung von logoutScope ('app' oder 'central') und Löschung von __Host-scripe_refresh_token.",
      getExternalLoginsDesc: "Verknüpfte externe SSO- und Identitätsanbieter des Kontos auflisten.",
      linkExternalLoginDesc:
        "Sudo-geschützte föderierte OIDC/SAML-Verknüpfung starten (/external-logins/link liefert 410 Gone).",
      unlinkExternalLoginDesc:
        "Externen Authentifizierungsanbieter vom Administratorkonto trennen.",
      requestPasswordResetDesc:
        "Kennwortzurücksetzung für Administratoren mit zeitlich begrenzter Challenge anfordern.",
      verifyResetOtpDesc: "Einmalpasswort-Challenge zur Kennwortwiederherstellung verifizieren.",
      resetPasswordDesc:
        "Admin-Kennwort per ResetGrantToken zurücksetzen; liefert 204 No Content ohne Auto-Login.",
      passwordPolicyDesc:
        "Anonyme mandantenspezifische Passwortrichtlinie für Setup und Wiederherstellung abrufen.",
      forceChangePasswordDesc:
        "Erzwungene Passwortrotation (mcp=true) abschließen und rotierte TokenResponse zurückgeben.",
    },
    userAuthApi: {
      title: "API für die Anmeldung mit Kundenkonto",
      description: "User-Registrierung, Verifizierung, OAuth und Passwort-Resets.",
      intro: "API für Endbenutzer (Self-Service) zur Anmeldung und Kontoverwaltung.",
      configTitle: "Basis-Konfiguration",
      registerTitle: "Registrierung",
      registerDesc: "Registriert ein neues Benutzerkonto.",
      loginTitle: "Login",
      loginDesc: "Gibt Access- und Refresh-Tokens zurück.",
      externalTitle: "Externe Authentifizierung",
      externalIntro: "Unterstützung für Google, Facebook, Apple und Microsoft OAuth.",
      externalLoginDesc: "Führt den OAuth-Login durch.",
      verificationTitle: "E-Mail- & Telefon-Verifizierung",
      verifyEmailDesc: "Verifiziert eine E-Mail per 6-stelligem OTP.",
      verifyPhoneDesc: "Verifiziert eine Telefonnummer per SMS-OTP.",
      sendVerificationDesc: "Sendet oder sendet einen Verifizierungscode erneut.",
      passwordResetTitle: "Passwort zurücksetzen",
      forgotPasswordDesc: "Fordert einen Reset-Code an.",
      resetPasswordDesc: "Setzt das Passwort per Code zurück.",
      tokenTitle: "Token-Management",
      refreshDesc: "Aktualisiert das Token-Paar.",
      logoutDesc:
        "[AllowAnonymous] Aktuelles Refresh-Token widerrufen und Sitzungscookies löschen; logoutScope ('app' schützt scr.oidc.session, 'central' löscht es) (204 No Content).",
      tfaTitle: "User Zwei-Faktor-Authentifizierung",
      tfaEnableDesc: "Generiert das TOTP-Secret.",
      tfaConfirmDesc: "Bestätigt 2FA.",
      tfaVerifyDesc: "Login mit Passwort + Code oder einmaligem twoFactorPendingToken abschließen.",
      tfaDisableDesc:
        "2FA mit aktuellem Passwort + twoFactorCode deaktivieren (bei Require2FA ohne Passkey-Fallback blockiert).",
      tfaBackupDesc: "Generiert Backup-Codes.",
      profileTitle: "User-Profil",
      meDesc: "Ruft das User-Profil ab.",
      updateProfileDesc: "Aktualisiert Profildaten.",
      changePasswordDesc:
        "Benutzerpasswort ändern und rotierte TokenResponse (200 OK) zurückgeben.",
      passwordPolicyDesc:
        "Anonyme mandantenspezifische Passwortregeln für Registrierung/Reset abrufen.",
      forceChangePasswordDesc:
        "Erzwungenen Passwortwechsel (mcp=true) abschließen und TokenResponse neu ausstellen.",
      summaryTitle: "Zusammenfassung der Endpunkte",
      diffNote:
        "Kundenkonten verwenden /api/v1/auth/customer-account/* und Administratoren /api/v1/auth/user/*. Zugriffstoken für Kunden erfordern principal_type=customer_account. Melden Sie sich erneut an, falls diese Angabe fehlt.",
      loginProviderDesc:
        "SSO- oder OAuth2-Anmeldevorgang über externen Identitätsanbieter starten.",
      sendEmailVerificationDesc:
        "Bestätigungscode an die registrierte Haupt-E-Mail-Adresse des Benutzers senden.",
      sendPhoneVerificationDesc: "SMS-Einmalkennwort an die hinterlegte Mobilfunknummer senden.",
      getExternalLoginsDesc:
        "Alle mit diesem Benutzerkonto verknüpften externen Anmeldedienste auflisten.",
      linkExternalLoginDesc:
        "Direktes /external-logins/link entfernt (410 Gone); Verknüpfung erfolgt über Provider-Anmeldung.",
      unlinkExternalLoginDesc:
        "Verknüpfung zu externem Identitätsanbieter aus Benutzerkonto aufheben.",
    },
    adminApi: {
      title: "Admin-Verwaltungs-API",
      description: "Admin-CRUD, Konto-Aktionen, Bulk-Operationen und Impersonation.",
      intro: "Lebenszyklusverwaltung für Admin-Konten innerhalb eines Mandanten.",
      crudTitle: "Admin CRUD Endpunkte",
      listDesc: "Listet Admins mit Paginierung und Filtern.",
      getByIdDesc: "Holt Details zu einem spezifischen Admin.",
      createDesc: "Erstellt ein neues Admin-Konto.",
      updateDesc: "Aktualisiert Admin-Daten.",
      deleteDesc: "Führt ein Soft-Delete für einen Admin durch.",
      actionsTitle: "Konto-Aktionen",
      activateDesc: "Aktiviert ein Admin-Konto.",
      deactivateDesc: "Deaktiviert ein Konto (verhindert Login).",
      blockDesc: "Blockiert ein Konto (sofortiger Ausschluss).",
      unblockDesc: "Hebt eine Blockierung auf.",
      unlockDesc: "Entsperrt ein durch Fehllogins gesperrtes Konto.",
      resetPasswordDesc: "Setzt das Passwort zwangsweise zurück.",
      bulkTitle: "Bulk-Operationen",
      bulkIntro: "Führt Aktionen für mehrere Admins gleichzeitig aus.",
      bulkActivateDesc: "Aktiviert mehrere Konten.",
      bulkDeactivateDesc: "Deaktiviert mehrere Konten.",
      bulkDeleteDesc: "Löscht (Soft-Delete) mehrere Konten.",
      bulkDeleteAllDesc: "Löscht alle Konten, die dem aktuellen Filter entsprechen.",
      impersonationTitle: "Impersonation",
      impersonateDesc: "Startet die Impersonation eines anderen Admins.",
      stopImpersonateDesc: "Beendet die Impersonation.",
      transferDesc: "Überträgt die SuperAdmin-Rolle.",
      protectDesc: "Schaltet den Schutz vor Löschung um.",
      impersonationWarning:
        "Erfordert SuperAdmin + X-Sudo-Token. Alle Aktionen werden doppelt protokolliert, bei Widerruf sofort gestoppt und nach maximal 8 Stunden beendet.",
      queryParamsTitle: "Query-Parameter",
    },
    tenantApi: {
      title: "Mandanten-Verwaltungs-API",
      description: "Mandanten-CRUD, Hierarchie-Verwaltung, Einstellungen und Logos.",
      intro: "Verwaltung von Mandanten im mehrstufigen Hierarchiebaum.",
      crudTitle: "Mandanten CRUD",
      listDesc: "Listet Mandanten mit Paginierung.",
      getByIdDesc: "Holt alle Mandanten-Details.",
      createDesc: "Erstellt einen neuen Kind-Mandanten.",
      updateDesc: "Aktualisiert Mandanten-Daten (Name, Slug).",
      deleteDesc: "Führt ein Soft-Delete für den Mandanten durch.",
      hierarchyTitle: "Hierarchie & Statistiken",
      hierarchyIntro: "Gibt die Baumstruktur und verknüpfte Ressourcen zurück.",
      hierarchyDesc: "Holt den Hierarchiebaum.",
      childrenDesc: "Listet direkte Kind-Mandanten eines bestimmten Mandanten.",
      myChildrenDesc: "Listet direkte Kind-Mandanten des aktuellen Mandanten.",
      statsDesc: "Gibt Statistiken wie Nutzeranzahl und Speicherverbrauch zurück.",
      adminsDesc: "Listet alle Admins des Mandanten.",
      rolesDesc: "Listet alle Rollen des Mandanten.",
      permissionsDesc: "Listet verfügbare Berechtigungen.",
      settingsTitle: "Mandanten-Einstellungen",
      getSettingsDesc: "Holt die Konfiguration des Mandanten.",
      updateSettingsDesc: "Aktualisiert Limits, Passwortrichtlinien etc.",
      mySettingsDesc: "Abkürzung zur Aktualisierung des eigenen Mandanten.",
      uploadLogoDesc: "Lädt ein Mandanten-Logo hoch.",
      settingsNote: "Kind-Mandanten erben standardmäßig die Einstellungen der Eltern.",
      myTenantAndChildrenDesc:
        "Aktuellen Mandanten und alle untergeordneten Mandanten mit Organisationshierarchie abrufen.",
      descendantCountDesc:
        "Gesamtzahl aller nachgelagerten Mandanten-Workspaces im Teilbaum ermitteln.",
      creationPermissionsDesc:
        "Prüfen der Berechtigung zur Erstellung untergeordneter Mandanten und Kontingentvergabe.",
      permissionsGroupedDesc:
        "Alle Berechtigungen gruppiert nach Funktionsmodul zur Rollenzuweisung abrufen.",
      updatePermissionsDesc:
        "Berechtigungsdelegationen und zugewiesene Funktionsrichtlinien des Mandanten anpassen.",
      getDomainsDesc:
        "Alle registrierten benutzerdefinierten Domänennamen und Prüftokens des Mandanten auflisten.",
      addDomainDesc: "Neue Domäne für White-Label-Routing mit DNS-Prüftoken registrieren.",
      removeDomainDesc: "Benutzerdefinierte Domänenzuordnung aus dem Mandanten-Routing entfernen.",
      setPrimaryDomainDesc: "Verifizierte Domäne als primären Host für den Mandanten festlegen.",
      verifyDomainDesc:
        "Asynchronen DNS-TXT/CNAME-Eintragsabgleich zur Inhaberschaftsprüfung starten.",
    },
    rolePermissionApi: {
      title: "Rollen- & Berechtigungs-API",
      description: "Rollen-CRUD, Berechtigungszuweisung und Rechte-Katalog.",
      intro: "Verwaltet das rollenbasierte Zugriffskontrollsystem (RBAC).",
      rolesCrudTitle: "Rollen CRUD",
      listRolesDesc: "Listet alle Rollen im aktuellen Mandanten.",
      getRoleDesc: "Holt Rolle inkl. Berechtigungen.",
      createRoleDesc: "Erstellt eine benutzerdefinierte Rolle.",
      updateRoleDesc: "Aktualisiert Rollen-Daten.",
      deleteRoleDesc: "Löscht eine Rolle.",
      cloneRoleDesc: "Klont eine bestehende Rolle.",
      assignTitle: "Berechtigungs-Zuweisung",
      assignPermDesc: "Überschreibt alle Berechtigungen für eine Rolle (Nuke & Pave).",
      getPermDesc: "Holt aktuelle Berechtigungen der Rolle.",
      syncScopesDesc: "Synchronisiert Berechtigungs-Scopes vom Eltern-Mandanten.",
      tenantScopedTitle: "Mandantenbezogene Rollen",
      tenantScopedIntro:
        "Rollen können nur Berechtigungen nutzen, die im Tenant-Scope verfügbar sind.",
      myTenantRolesDesc: "Listet verfügbare Rollen im eigenen Mandanten.",
      availablePermDesc: "Listet verfügbare Berechtigungen für Zuweisungen.",
      permissionsTitle: "Berechtigungen (Nur Lesen)",
      permissionsIntro: "Berechtigungen werden direkt aus dem Backend-Code generiert (Seeded).",
      listPermissionsDesc: "Listet alle Berechtigungen nach Kategorie.",
      myPermissionsDesc: "Holt effektive Berechtigungen des aktuellen Admins.",
      getPermByIdDesc: "Holt eine einzelne Berechtigung.",
      categoriesDesc: "Holt alle Berechtigungskategorien.",
      availableForTenantDesc: "Verfügbare Berechtigungen zur Vergabe an einen Mandanten.",
      seededNote:
        "Berechtigungen entstehen automatisch durch [RequirePermission]-Attribute in der API.",
    },
    userGroupsApi: {
      title: "User Groups API (Benutzergruppen)",
      description:
        "Verwaltung großer Admin-Flotten via Benutzergruppen. Massenoperationen und additive Rollenzuweisungen.",
      intro:
        "Steuert kollektive Berechtigungen. Änderungen an einer Gruppe wirken sich sofort auf alle Mitglieder aus.",
      crudTitle: "User Groups CRUD",
      listGroupsDesc: "Ruft eine paginierte Liste aller Gruppen ab.",
      myTenantGroupsDesc: "Schnellabfrage essentieller Gruppendaten (für Dropdowns).",
      getGroupDesc:
        "Holt detaillierte Gruppeninformationen inkl. Mitglieder, Rollen und Einschränkungen.",
      groupsByTenantDesc: "Filtert Gruppen direkt nach Mandanten-ID (Nur SuperAdmin).",
      createGroupDesc: "Erstellt eine neue Gruppe für einen bestimmten Mandanten.",
      createGroupMyTenantDesc: "Erstellt eine neue Gruppe für den aktiven Mandanten.",
      updateGroupDesc:
        "Aktualisiert Metadaten und führt eine vollständige Synchronisation (Nuke & Pave) der Rollen durch.",
      deleteGroupDesc: "Führt ein Soft-Delete für eine Gruppe durch.",
      groupMembersTitle: "Gruppenmitglieder",
      groupMembersIntro: "Verwaltung der Administratoren in einer Gruppe.",
      addMembersDesc: "Fügt Admins zur Gruppe hinzu (Idempotent).",
      removeMemberDesc: "Entfernt einen Admin aus der Gruppe.",
      groupRolesRestrictionsTitle: "Gruppen-Rollen & Einschränkungen",
      groupRolesRestrictionsIntro:
        "Steuert, welche Rollen und Feldeinschränkungen die Mitglieder vererbt bekommen.",
      setGroupRolesDesc: "Ersetzt alle Rollen-IDs der Gruppe (Nuke & Pave).",
      setGroupRestrictionsDesc: "Ersetzt alle Feldeinschränkungen (Nuke & Pave).",
      bulkCascadeTitle: "Massen- & Cascade-Operationen",
      bulkCascadeIntro:
        "Erlaubt das gleichzeitige Bearbeiten tausender Datensätze mit optionaler Auswirkung (Cascade) auf die Mitglieder.",
      bulkActivateDesc: "Massenaktivierung von Gruppen.",
      bulkDeactivateDesc: "Massendeaktivierung von Gruppen.",
      bulkDeleteDesc: "Massenlöschung von Gruppen.",
      bulkActivateAllDesc:
        "Aktiviert alle Benutzergruppen massenhaft, die den angegebenen Filterkriterien entsprechen (unterstützt cascadeUsers).",
      bulkDeactivateAllDesc:
        "Deaktiviert alle Benutzergruppen massenhaft, die den angegebenen Filterkriterien entsprechen (unterstützt cascadeUsers).",
      bulkDeleteAllDesc:
        "Löscht alle Benutzergruppen massenhaft soft (Soft-Delete), die den angegebenen Filterkriterien entsprechen (unterstützt cascadeUsers).",
      cascadeWarningNode:
        "Cascade-Operationen überspringen geschützte Admins (Tenant Owner) zur Sicherheit.",
    },
    webhookEmailApi: {
      title: "Webhook-, E-Mail- & Benachrichtigungs-API",
      description:
        "Webhook-Abonnements, E-Mail-Versand, Message-Templates und SignalR-Benachrichtigungen.",
      intro: "Schnittstellen für die Kommunikation nach außen und In-App-Benachrichtigungen.",
      webhooksTitle: "Webhooks",
      webhooksIntro:
        'SCRIPE sendet signierte HTTP-POST-Anfragen an SSRF-geprüfte HTTPS-Endpunkte mit HMAC-SHA256 über "{X-Webhook-Timestamp}.{rawBody}" in X-Webhook-Signature. Verwenden Sie kuratierte Ereignisnamen wie customer_account.created, customer_account.updated, customer_account.deleted, customer_account.blocked, customer_account.unblocked und customer_account.invited oder subscribeAllEvents (aufgelöste Katalogschlüssel ohne "*") sowie bis zu 10 ASCII-Tags.',
      listWebhooksDesc:
        "Listet Webhook-Abonnements des aktuellen Scopes auf (optionaler ?environment-Filter; nur Metadaten mit festem Masken-Sentinel).",
      getWebhookDesc:
        "Ruft Abonnementdetails ab inkl. timeoutSeconds (1–60), retryBackoffStrategy (Exponential|Linear|Fixed), initialRetryDelaySeconds (1–300), maxRetryDelaySeconds (10–86400), deadLetterEnabled, Tags und Alerting-Schwellenwerten (Secret maskiert).",
      createWebhookDesc:
        "Erstellt ein Webhook-Abonnement (unveränderliches environment Production|Staging|Development, subscribeAllEvents, Tags, Backoff-Richtlinie und Alerting; der Server generiert das HMAC-SHA256-Secret mit Präfix sc_whsec_ + 64 Hex-Zeichen, abwärtskompatibel zu 64-Hex-Altgeheimnissen, und gibt es einmalig in 201 Created zurück).",
      updateWebhookDesc:
        "Aktualisiert HTTPS-URL, kuratierte Ereignisse oder subscribeAllEvents, retryBackoffStrategy, timeoutSeconds, deadLetterEnabled, Tags oder Alerting (environment ist unveränderlich; ungültige Werte werden abgelehnt).",
      deleteWebhookDesc: "Löscht einen Webhook.",
      testWebhookDesc:
        "Sendet einen Standard-Ping webhook.test oder ein optionales { eventType } Sample-Ereignis aus IWebhookEventRegistry (422 Webhook.InvalidEventType bei unbekanntem Typ).",
      rotateSecretDesc:
        "Rotiert das HMAC-SHA256-Secret mit 24h-Übergangsfrist für Doppelsignaturen (neues Secret wird einmalig zurückgegeben).",
      webhookEventsDesc:
        "Listet den kuratierten Ereigniskatalog inklusive samplePayloadJson-Vorlagen auf.",
      webhookSummaryDesc:
        "Liefert erweiterte Command-Center-KPIs (?days=30, max. 90; mit p95LatencyMs, totalEventSubscriptions sowie Delta-Kennzahlen; Alias /dashboard-summary).",
      recentDeliveriesDesc:
        "Listet aktuelle Zustellungen endpunktübergreifend (?status=all|failed|retrying&limit=20, max. 100; nur Host ohne Header/Payload und mit Failed bei deadLetterEnabled=false).",
      webhookAuditDesc:
        "Listet bereinigte Lebenszyklus-Auditereignisse auf (?limit=20, max. 100; ohne Rohwerte, Secrets, E-Mails, User-IDs oder User-Agents).",
      webhookLogsDesc:
        "Paginierte Zustellprotokolle eines Abonnements (mit optionalem Filter ?isSuccess).",
      ownerOptionsDesc:
        "Liefert nicht-personenbezogene Owner-Optionen (UserId, DisplayName, Initials ohne E-Mail; erfordert webhooks.view sowie webhooks.create oder webhooks.update).",
      emailTitle: "E-Mail-System",
      emailIntro: "Verarbeitet Einzel- und Massen-E-Mails asynchron über Hangfire.",
      listEmailsDesc:
        "Listet E-Mails (gesendet, in Warteschlange, fehlgeschlagen). Erforderliche Berechtigung emails.view.",
      sendEmailDesc:
        "Eine E-Mail senden. Für recipientType sind User, CustomerAccount und Custom zulässig. Erforderliche Berechtigung emails.create.",
      sendBulkDesc:
        "Denselben Betreff und Text an alle Adressen in recipientEmails senden. Erforderliche Berechtigung emails.create.",
      cancelEmailDesc:
        "Bricht eine E-Mail in der Warteschlange ab. Erforderliche Berechtigung emails.create.",
      resendEmailDesc:
        "Sendet eine fehlgeschlagene E-Mail erneut. Erforderliche Berechtigung emails.create.",
      emailStatsDesc: "Holt E-Mail-Statistiken. Erforderliche Berechtigung emails.view.",
      searchRecipientsDesc:
        "Mit mindestens zwei Zeichen nach Benutzernamen von Administratoren suchen. Höchstens zehn Treffer. Erforderliche Berechtigung emails.view.",
      templatesTitle: "Nachrichtenvorlagen (Templates)",
      templatesIntro:
        "Scriban-Engine für Variableninterpolation in E-Mails und Benachrichtigungen.",
      listTemplatesDesc: "Listet Nachrichtenvorlagen auf.",
      getTemplateDesc: "Holt eine einzelne Vorlage.",
      createTemplateDesc: "Erstellt eine neue Vorlage.",
      updateTemplateDesc: "Aktualisiert eine Vorlage.",
      deleteTemplateDesc: "Löscht eine Vorlage.",
      previewTemplateDesc: "Rendert eine Vorschau mit Beispieldaten.",
      renderTemplateDesc: "Rendert die finale HTML/Text-Version.",
      notificationsTitle: "Benachrichtigungen",
      listNotificationsDesc: "Listet In-App-Benachrichtigungen für den aktuellen Nutzer.",
      unreadCountDesc: "Holt die Anzahl ungelesener Benachrichtigungen.",
      markReadDesc: "Markiert eine Benachrichtigung als gelesen.",
      markAllReadDesc: "Markiert alle als gelesen.",
      deleteNotifDesc: "Löscht eine Benachrichtigung.",
      searchTargetsDesc: "Sucht nach Zielen für manuelle Benachrichtigungen.",
      signalrTip: "Benachrichtigungen werden in Echtzeit via WebSockets gepusht.",
    },
    systemApi: {
      title: "System-API",
      description: "Dashboard-Analytics, Menüs, Papierkorb, Datei-Uploads und System-Health.",
      intro: "Plattformweite Operationen und Metriken.",
      dashboardTitle: "Dashboard-Analytics",
      dashboardIntro: "Echtzeit-KPIs und Trends, isoliert nach Mandant.",
      summaryDesc: "KPI-Zusammenfassung (Nutzer, Logins, Speicher).",
      loginActivityDesc: "Login-Aktivität im Zeitverlauf.",
      recentChangesDesc: "Kürzliche Entitäts-Änderungen im System.",
      eventDistDesc: "Verteilung der Audit-Ereignistypen.",
      securityEventsDesc: "Sicherheitsvorfälle (Brute-Force etc.).",
      blockedIpsDesc: "Am häufigsten blockierte IP-Adressen.",
      dashboardExportTitle: "Dashboard-Export",
      exportOverviewDesc: "Exportiert Dashboard-Übersicht (CSV/PDF/Excel).",
      exportAnalyticsDesc: "Exportiert detaillierte Analysedaten.",
      exportSecurityDesc: "Exportiert Sicherheitsvorfälle.",
      menuTitle: "Menüverwaltung",
      listMenusDesc: "Listet alle Menüpunkte auf.",
      myMenuDesc: "Holt das personalisierte Menü des aktuellen Admins.",
      roleVisibilityDesc: "Steuert, welche Rollen den Punkt sehen.",
      recycleBinTitle: "Papierkorb (Recycle Bin)",
      listDeletedDesc: "Listet weich-gelöschte (soft-deleted) Entitäten.",
      restoreDesc: "Stellt eine Entität wieder her.",
      purgeDesc: "Löscht eine Entität dauerhaft (Purge).",
      filesTitle: "Dateiverwaltung",
      uploadDesc: "Lädt eine Datei hoch.",
      downloadDesc: "Lädt eine Datei herunter.",
      deleteFileDesc: "Löscht eine hochgeladene Datei.",
      settingsTitle: "Systemeinstellungen",
      getSettingsDesc: "Holt globale Systemeinstellungen.",
      updateSettingsDesc: "Aktualisiert Systemeinstellungen.",
      resetSettingsDesc: "Setzt alles auf Werkseinstellungen zurück.",
      readinessDesc: "Health-Check für Datenbank, Cache und Storage.",
      healthTitle: "System-Integritätsprüfungen & Diagnose-Sonden",
      healthCheckDesc: "Liveness-Prüfung zur Rückgabe des Systembetriebsstatus und Zeitstempels.",
    },
  },
};
