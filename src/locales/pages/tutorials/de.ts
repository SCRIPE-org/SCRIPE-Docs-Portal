/**
 * Docs page locale — DE
 * Tutorials & Developer Master Class Documentation
 */
export const de = {
  tutorials: {
    crossModContracts: {
      title: "Meisterklasse: Modulübergreifende Verträge & AstraFlow-Events",
      description:
        "Autonome Microservice-Architektur: Entkopplung von Modulen mit logischen GUIDs, transaktionalen Outbox-Nachrichten und idempotenten Event-Consumern.",
      intro:
        "Physische Fremdschlüssel über Modulgrenzen hinweg zerstören die Autonomie. In dieser Meisterklasse lernen Sie, autonome Module über logische GUIDs und AstraFlow Outbox-Events zu verbinden.",
    },
    dbCryptoMig: {
      title: "Meisterklasse: Multi-DB-Migrationen & Umschlagverschlüsselung",
      description:
        "Architekturleitfaden: Verwaltung von Multi-Datenbank-Migrationen über PostgreSQL, SQL Server und Oracle mit Umschlagverschlüsselung auf Feldebene.",
      intro:
        "Unternehmenssportplattformen erfordern militärischen kryptografischen Schutz für Zahlungsdaten. In diesem Tutorial meistern Sie die Multi-Datenbank-Architektur von SCRIPE.",
    },
    foundationsGroup: {
      title: "Grundlegende Anleitungen",
    },
    masterClassGroup: {
      title: "Entwickler-Tools Master Class",
    },
    masterModuleGen: {
      title: "Meisterklasse: End-to-End Modul-Generierung",
      description:
        "Schritt-für-Schritt-Meisterklasse: Erstellung eines produktionsreifen Invoicing-Moduls mit CQRS-Handlern, Multi-DB-Migrationen und React + Vite-MVVM-Frontend.",
      intro:
        "In dieser umfassenden Meisterklasse erstellen Sie eine vollständige Invoicing-Funktion für die SCRIPE-Plattform unter Einhaltung strenger DDD- und Clean Architecture-Richtlinien.",
    },
    qualityGate: {
      title: "Meisterklasse: Universelles 5-Stufen-Verifikationstor",
      description:
        "Null-Fehler-Entwicklung: Durchsetzung der eisernen Verifikationsbatterie über Linting, Formatierung, Backend-, Frontend-Builds und 7-Sprachen-Parität.",
      intro:
        "Im Release-Lebenszyklus von SCRIPE darf kein Pull Request ohne Bestehen des Universal Verification Gate gemergt werden.",
    },
    studioSchemaCanvas: {
      title: "Meisterklasse: Visuelle relationale Modellierung auf dem Studio-Canvas",
      description:
        "Beherrschung komplexen Schema-Designs: Visualisierung von 1:1-, 1:N- und N:N-Beziehungen, Krähenfuß-Notation und Soft-Delete-Indizes.",
      intro:
        "Die Visualisierung von Entitätsbeziehungen eliminiert kognitive Überlastung und verhindert zyklische Abhängigkeitsfehler. In diesem Tutorial entwerfen Sie ein Turniersystem auf dem Studio-Canvas.",
    },
    userJourneysGroup: {
      title: "Benutzerreise-Szenarien",
    },
    addModule: {
      title: "Frontend-Modulslices & MVVM",
      description:
        "Schritt-für-Schritt-Masterclass zum Gerüsten, Strukturieren und Integrieren von Frontend-Submodulen mit Clean Architecture und MVVM-Mustern.",
      intro:
        "Umfassender Leitfaden für Entwickler zur Erstellung robuster, wartbarer Frontend-Submodule in SCRIPE unter Einhaltung strenger Schichtgrenzen und MVVM-Zustandsflüsse.",
      prerequisitesTitle: "Voraussetzungen",
      stepsTitle: "Schritt-für-Schritt-Implementierungsanleitung",
      structureTitle: "Schritt 1: Verzeichnisstruktur & Dateihierarchie",
      entityTitle: "Schritt 2: Domain-Entity & Schnittstellen",
      repoTitle: "Schritt 3: Datenservice-, Mapper- & Repository-Schicht",
      viewModelTitle: "Schritt 4: ViewModel-Hook & Zustandslogik",
      viewTitle: "Schritt 5: Präsentationsansicht & UI-Komponenten",
      diTitle: "Schritt 6: DI-Container-Registrierung",
      routeTitle: "Schritt 7: TanStack Router-Seitenbindung",
      checklist:
        "Stellen Sie sicher, dass alle Dateien typisiert sind, strenge Lints bestehen und keine zirkulären Abhängigkeiten vor dem Commit eingeführt werden.",
      step1Title: "Schritt 1: Gerüstbau der Verzeichnisstruktur",
      step1Desc:
        "Organisieren Sie Ihr Submodul in Domain-, Data- und Presentation-Ordnern unter src/modules/{module-name}/{sub-module}/.",
      step2Title: "Schritt 2: Definition der Domain-Entity & Verträge",
      step2Desc:
        "Erstellen Sie reichhaltige Domainmodelle mit unveränderlichen Aktualisierungen und Repository-Schnittstellen in der Domainschicht.",
      step3Title: "Schritt 3: Implementierung von Datenservice & Repository",
      step3Desc:
        "Implementieren Sie Datentransferobjekte, HTTP-Dienste mit IApiService, Mapper und Repository-Implementierungen.",
      step4Title: "Schritt 4: Erstellung des ViewModel-Hooks",
      step4Desc:
        "Nutzen Sie useCrudViewModel mit TanStack Query zur Verwaltung von Paginierung, Sortierung, Suche und Mutationen.",
      step5Title: "Schritt 5: Aufbau von UI-Präsentationskomponenten",
      step5Desc:
        "Erstellen Sie Views mit @core/ui-Designsystemkomponenten und vermeiden Sie strikt native HTML-Formularelemente.",
      step6Title: "Schritt 6: Registrierung im DI-Container",
      step6Desc:
        "Verdrahten Sie den neuen Dienst und das Repository im di.ts-Container des Moduls mit Lazy Gettern.",
      step7Title: "Schritt 7: React + Vite Route-Seitenintegration",
      step7Desc:
        "Stellen Sie das Feature über den TanStack Router unter src/app/(modules)/{route}/page.tsx mit Metadaten bereit.",
    },
    addBackendModule: {
      title: "Backend Clean Architecture & CQRS",
      description:
        "Umfassendes Tutorial zum Erstellen von Backend-Modulen in .NET 10 mit AstraFlow CQRS, EF Core Mandantenfähigkeit und Outbox-Ereignisversand.",
      intro:
        "Tiefgehender Einblick in die Erstellung unternehmensgerechter Backend-Module nach SCRIPE DDD-Prinzipien, Result-Muster und isolierter Schemapersistenz.",
      prerequisitesTitle: "Voraussetzungen",
      stepsTitle: "Schritt-für-Schritt-Architekturleitfaden",
      structureTitle: "Schritt 1: Lösungsarchitektur & Projektstruktur",
      entityTitle: "Schritt 2: Domänenmodellierung & auditierbare Entitäten",
      commandTitle: "Schritt 3: AstraFlow-Befehle, Handler & Validatoren",
      diTitle: "Schritt 4: Infrastruktur & EF Core Persistenz",
      controllerTitle: "Schritt 5: ASP.NET Core Web API Controller",
      registerTitle: "Schritt 6: Modul-Bootstrapping & DI-Verdrahtung",
      migrationNote: "Schritt 7: Generierung & Ausführung von Datenbankmigrationen",
      step1Title: "Schritt 1: Modullösungsgerüst",
      step1Desc:
        "Erstellen Sie Domain-, Application- und Infrastructure-Projekte unter Einhaltung der Clean Architecture-Grenzregeln.",
      step2Title: "Schritt 2: Konstruktion der Domain-Entity",
      step2Desc:
        "Leiten Sie Entitäten von AuditableEntity mit Guid-Identität, optimistischen Parallelitätstoken und Domänenereignissen ab.",
      step3Title: "Schritt 3: CQRS-Befehle und -Abfragen",
      step3Desc:
        "Erstellen Sie AstraFlow-Request-Handler, die Result<T> zusammen mit FluentValidation-Eingabevalidierungsregeln zurückgeben.",
      step4Title: "Schritt 4: Persistenz & Entitätskonfigurationen",
      step4Desc:
        "Konfigurieren Sie isolierte PostgreSQL/SQL Server-Schemata, Entitätszuordnungen, Indizes und Outbox-Tabellen in EF Core.",
      step5Title: "Schritt 5: API-Controller-Bereitstellung",
      step5Desc:
        "Stellen Sie versionierte REST-Endpunkte bereit, die RFC 7807-konforme Fehlerumschläge und Result-Antworten liefern.",
      step6Title: "Schritt 6: Dependency Injection Assembly",
      step6Desc:
        "Registrieren Sie Dienste, AstraFlow-Handler und Hintergrund-Worker in der Modul-Service-Collection-Erweiterung.",
      step7Title: "Schritt 7: Multi-DB Migrationsgenerierung",
      step7Desc:
        "Generieren Sie anbieterspezifische EF Core-Migrationen mit dem scripe db CLI mit Schemaüberprüfung.",
      step8Title: "Schritt 8: Automatisiertes Testen & Verifikation",
      step8Desc:
        "Schreiben Sie Unit- und Integrationstests, um das Handler-Verhalten, Datenbanktransaktionen und Autorisierungsregeln zu überprüfen.",
    },
    ujGettingStarted: {
      title: "Erste-Schritte-Reise",
      description:
        "Vollständige Reise vom initialen Klonen des Repositorys bis zum Hochfahren der mandantenfähigen Infrastruktur und der Anmeldung im SCRIPE Studio.",
      intro:
        "Erleben Sie eine umfassende Anleitung zum Bootstrapping des gesamten SCRIPE-Ökosystems, zur Überprüfung von Health-Checks und zur Bereitstellung Ihres ersten Mandanten.",
      infoTitle: "Schnellstarthinweis",
      infoContent:
        "Stellen Sie sicher, dass Docker Desktop ausgeführt wird, bevor Sie Entwicklerinfrastruktur-Dienste starten.",
      step1Title: "Schritt 1: Entwickler-CLI & lokaler Plattform-Boot",
      step1Desc:
        "Klonen Sie das Repository, starten Sie PostgreSQL, Redis, MinIO, RabbitMQ und starten Sie Entwicklungsserver.",
      step2Title: "Schritt 2: Erkundung von Swagger, API-Playground & CLI-Tools",
      step2Desc:
        "Greifen Sie auf Swagger-Dokumentation zu, überprüfen Sie Cluster-Bereitschaftstests und interagieren Sie mit der CLI-Toolsuite.",
      toolCli: "SCRIPE CLI",
      toolCliDesc:
        "Leistungsstarke Befehlszeilentools für Modulgenerierung, Migrationen und Entwickler-Workflows.",
      toolSwagger: "Swagger & OpenAPI",
      toolSwaggerDesc:
        "Interaktiver REST-API-Explorer mit detaillierten Endpunkten, Authentifizierung und Anforderungsschemata.",
      toolHealth: "Bereitschaftsproben",
      toolHealthDesc:
        "Echtzeit-Zustandsüberwachung von PostgreSQL, Redis, RabbitMQ und MinIO-Verfügbarkeit.",
      step3Title: "Schritt 3: Super-Admin Erst-Login & Sicherheitseinrichtung",
      step3Desc:
        "Erstellen oder authentifizieren Sie das Root-Plattform-Super-Administrator-Konto mit obligatorischer Zwei-Faktor-Authentifizierung.",
      mfaNoticeTitle: "MFA-Sicherheitsanforderung",
      mfaNoticeContent:
        "Plattform-SuperAdmin-Rollen erfordern zwingend eine zeitbasierte Einmalkennwort-Verifizierung (TOTP) für alle Schreibaktionen.",
      stepEditionsTitle: "Voraussetzung: Definition von Editionen & Berechtigungen",
      stepEditionsDesc:
        "Legen Sie kommerzielle Editionen, Feature-Gates und Ressourcenkontingentbeschränkungen über das Entitlements-Modul fest.",
      step4Title: "Schritt 4: Multi-Tenant-Bereitstellung & Domänenbindung",
      step4Desc:
        "Stellen Sie Mandantenorganisationen bereit, weisen Sie kommerzielle Stufen zu, konfigurieren Sie Subdomains und isolieren Sie Datenschemata.",
      stepOrgCoreTitle: "Schritt 5: 5-stufige Organisationshierarchie",
      stepOrgCoreDesc:
        "Modellieren Sie Geschäftseinheiten, regionale Zweigstellen, Abteilungen, Kostenstellen und Teams im Organization Core.",
      step6Title: "Schritt 6: Visuelles Branding & Studio-Login-Anpassung",
      step6Desc:
        "Passen Sie Farbpaletten, Typografie, Organisationslogos und Split-Panel-Layouts für die Authentifizierung an.",
    },
    ujVenueBooking: {
      title: "Veranstaltungsort-Buchungsreise",
      description:
        "Umfassender Durchgang zur Einrichtung von Sportanlagen, Echtzeit-Verfügbarkeits-Slotsperren und Buchungslebenszyklus-Workflows.",
      intro:
        "Erkunden Sie den kompletten Betriebsworkflow von Sportanlagen von der Platzerstellung bis zum Reservierungs-Check-in und automatisierten Benachrichtigungen.",
      infoTitle: "Parallelitätsschutz",
      infoContent:
        "Verteiltes Redis-Locking verhindert Doppelbuchungen bei gleichzeitigen Kundenreservierungsversuchen.",
      step1Title: "Schritt 1: Campus- & Anlagenkonfiguration",
      step1Desc:
        "Definieren Sie Sportanlagen, Hallen, Außenplätze, Oberflächentypen und Betriebszeiten.",
      step2Title: "Schritt 2: Echtzeit-Verfügbarkeit & Slotsperre",
      step2Desc:
        "Fragen Sie dynamische Platzpläne ab und erwerben Sie vorübergehende verteilte Sperren für ausgewählte Reservierungsfenster.",
      step3Title: "Schritt 3: Kundenreservierung & Checkout-Ablauf",
      step3Desc:
        "Senden Sie Buchungsdetails, berechnen Sie dynamische Preise und ändern Sie den Status von Ausstehend auf Reserviert.",
      step4Title: "Schritt 4: Ausrüstungs- & Trainer-Zusatzpaketzuweisung",
      step4Desc:
        "Fügen Sie Mietausrüstung, Flutlichtpakete und zertifizierte Trainingseinheiten zu aktiven Platzreservierungen hinzu.",
      step5Title: "Schritt 5: QR-Code-Check-in & Zugangskontrolle",
      step5Desc:
        "Generieren Sie verschlüsselte, zeitlich begrenzte QR-Pässe für die Hardware-Verifikation am Drehkreuz und den Einlass.",
    },
    ujPricingFinance: {
      title: "Preisgestaltung & Finanzen Reise",
      description:
        "Masterclass zur Konfiguration dynamischer Preismatrizen, Zahlungsgateway-Verarbeitung und doppelter Buchführung.",
      intro:
        "Verfolgen Sie Finanzoperationen von nachfragebasierten Tarifberechnungen bis zum Abgleich über Mehrwährungs-Kontenrahmen.",
      infoTitle: "Garantie der doppelten Buchführung",
      infoContent:
        "Jede Hauptbuchtransaktion erzwingt strikt den Ausgleich von Soll und Haben ohne Rundungsfehler.",
      step1Title: "Schritt 1: Dynamische Tarifregeln & Spitzenzeiten-Konfiguration",
      step1Desc:
        "Legen Sie Spitzenzeiten-Multiplikatoren, Wochenendzuschlagstabellen und Mitgliederrabattstufen fest.",
      step2Title: "Schritt 2: Checkout & Erstellung von Zahlungsabsichten",
      step2Desc:
        "Initiieren Sie sichere Zahlungssitzungen über Stripe, Fawry oder HyperPay mit kryptografischer Signaturprüfung.",
      step3Title: "Schritt 3: Webhook-Erfassung & Transaktionsbestätigung",
      step3Desc:
        "Verarbeiten Sie asynchrone Zahlungsanbieter-Webhooks idempotent unter Verwendung des transaktionalen Outbox-Musters.",
      step4Title: "Schritt 4: Hauptbuchung im Doppelten Buchungssystem",
      step4Desc:
        "Buchen Sie ausgeglichene Soll- und Haben-Journaleinträge automatisch auf Erlös-, Steuer- und Forderungskonten.",
      step5Title: "Schritt 5: Automatisierte Rechnungsstellung & MwSt-Compliance",
      step5Desc:
        "Stellen Sie ZATCA-konforme elektronische Steuerrechnungen mit eingebetteten kryptografischen QR-Digests und Audit-Tracking aus.",
    },
    ujWorkforceCrm: {
      title: "Workforce-Management & CRM Reise",
      description:
        "Ausführlicher Leitfaden zu Mitarbeiter-Onboarding, Trainereinsatzplänen, Gehaltsabrechnung und Kundenbeziehungsdatensätzen.",
      intro:
        "Optimieren Sie die Verwaltung von Sportpersonal, die Nachverfolgung von Trainerzertifikaten, Schichtpläne und CRM-Kundeninteraktionen.",
      infoTitle: "Rollenbasierte Zugriffskontrolle",
      infoContent:
        "Mitarbeiterprofile und sensible Vergütungsdaten werden strikt durch granulare PBAC-Berechtigungen geschützt.",
      step1Title: "Schritt 1: Personal-Onboarding & Profileinrichtung",
      step1Desc:
        "Erstellen Sie Mitarbeiterdatensätze, weisen Sie Arbeitsverträge zu, erfassen Sie Ausweise und konfigurieren Sie Berechtigungsgruppen.",
      step2Title: "Schritt 2: Trainer-Kompetenz- & Zertifizierungsmatrix",
      step2Desc:
        "Verfolgen Sie Erste-Hilfe-Zertifikate, Trainerlizenzen, Ablaufdaten und automatisierte Verlängerungserinnerungen.",
      step3Title: "Schritt 3: Schichtplanung & Verfügbarkeitskalender",
      step3Desc:
        "Erstellen Sie wöchentliche Dienstpläne, bearbeiten Sie Tauschanträge und verwalten Sie die Anlagenabdeckungsanforderungen.",
      step4Title: "Schritt 4: 360-Grad-Kundenansicht & Treueprofile",
      step4Desc:
        "Führen Sie einheitliche Kundendatensätze mit Buchungshistorie, Mitgliedschaftsstufen, Präferenzen und Support-Tickets.",
      step5Title: "Schritt 5: Gehaltsabrechnung & Provisionsberechnung",
      step5Desc:
        "Berechnen Sie monatliche Mitarbeitervergütungen basierend auf erfassten Platzstunden, Einzelstunden und Verkaufsprovisionen.",
    },
    ujCustomFieldsPlugins: {
      title: "Benutzerdefinierte Felder & Plugins Reise",
      description:
        "Umfassendes Tutorial zur Erweiterung von Plattformentitäten mit dynamischen, verschlüsselten benutzerdefinierten Feldern und Registrierung von Sandbox-Plugins.",
      intro:
        "Erfahren Sie, wie Sie Datenmodelle zur Laufzeit ohne Datenbankausfallzeiten dynamisch ändern und modulare Plugin-Erweiterungen paketieren.",
      infoTitle: "Schemasicherheitsschutz",
      infoContent:
        "Dynamische Feldwerte werden in verschlüsselten JSON-Dokumenten mit JSON Schema-Validierung gespeichert.",
      step1Title: "Schritt 1: Definition von benutzerdefinierten Feldmetadaten",
      step1Desc:
        "Erstellen Sie benutzerdefinierte Felddefinitionen mit Datentypen, Validierungsregeln, Verschlüsselungs-Flags und Mandantensichtbarkeit.",
      step2Title: "Schritt 2: Entitätsschemaerweiterung & dynamisches Formular-Rendering",
      step2Desc:
        "Binden Sie benutzerdefinierte Attribute an Kernentitäten wie Spielort oder Buchung, mit automatischer UI-Generierung im Studio.",
      step3Title: "Schritt 3: Plugin-Architektur & Sandbox-Registrierung",
      step3Desc:
        "Erstellen Sie eigenständige Plugin-Pakete, die Erweiterungspunkte, UI-Widgets und AstraFlow-Ereignishooks bereitstellen.",
      step4Title: "Schritt 4: Lebenszyklus-Hooks & sichere WebAssembly-Ausführung",
      step4Desc:
        "Führen Sie Plugin-Geschäftslogik sicher in einer isolierten WebAssembly-Sandbox mit eingeschränkten Systemfunktionen aus.",
    },
    ujComplianceGovernance: {
      title: "Compliance & Governance Reise",
      description:
        "Operative Masterclass für Datenschutzbeauftragte zu DSGVO-Recht auf Löschung, Audit-Forensik und SOC2-Nachweisprotokollierung.",
      intro:
        "Gewährleisten Sie strenge Einhaltung internationaler Datenschutzvorschriften, unveränderliche Audit-Protokollierung und automatisierten forensischen Datenexport.",
      infoTitle: "Unveränderlicher Prüfbericht",
      infoContent:
        "Audit-Einträge sind kryptografisch verkettet und werden im Append-Only-Speicher abgelegt, um Nichtabstreitbarkeit zu garantieren.",
      step1Title: "Schritt 1: Echtzeit-Sicherheitsvorfallüberwachung",
      step1Desc:
        "Überwachen Sie Authentifizierungsfehler, Ratenlimit-Spitzen und unbefugte Berechtigungsausweitungsversuche in Echtzeit.",
      step2Title: "Schritt 2: System-Audit-Protokoll-Forensik",
      step2Desc:
        "Fragen Sie strukturierte Prüfpfade mit Mandantenfilterung, Akteurszuordnung, betroffenen Entitäts-IDs und Vorher-Nachher-Diffs ab.",
      step3Title: "Schritt 3: DSGVO-Betroffenenrechte (DSR) Löschungsanfrage",
      step3Desc:
        "Führen Sie automatisierte Löschanfragen mit kaskadierender Anonymisierung über alle modularen Schemata hinweg aus.",
      step4Title: "Schritt 4: Executive BI-Dashboards & Event-Streaming",
      step4Desc:
        "Streamen Sie Compliance- und Leistungstelemetrie an ClickHouse und visualisieren Sie Governance-KPIs auf Executive-Dashboards.",
    },
  },
};
