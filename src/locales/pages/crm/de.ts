/**
 * SCRIPE CRM Product & Architecture Documentation Locales — DE
 * Deutsche Übersetzungen für das SCRIPE CRM-System.
 */
export const de = {
  modules: {
    crm: {
      overview: {
        title: "Kommerzielles CRM & Revenue Engine",
        description:
          "Mandantenfähige Plattform für kommerzielle Abläufe, die Accounts 360, Kontaktkontext, Lead-Qualifizierung, Opportunity-Entwicklung mit Kanban, 2D-Workflow-Studio, Governance-Einstellungen & Multi-Währungs-FX-Engine vereint.",
        intro:
          "Das SCRIPE CRM-Modul ist die zentrale kommerzielle Betriebsengine für Sportorganisationen, Sportstättenbetreiber und Proficlubs. Es steuert den gesamten Vertriebszyklus von der mehrkanaligen Lead-Erfassung über die dynamische 1..N-Phasen-Progression, WCAG-konformes Kanban, 2D-Workflow-Modellierung bis hin zur revisionssicheren Aktivitätschronik.",
        archTitle: "Architekturfundamente & Systemgrenzen",
        archIntro:
          "Basiert auf Clean Architecture .NET 10, AstraFlow CQRS und React + Vite MVVM mit Multi-DB-Isolation (PostgreSQL 18, SQL Server, Oracle). Gemäß Invariante D5/B existieren keine physischen Fremdschlüssel zwischen Modulen; die Kopplung erfolgt über logische GUIDs mit PartyKernel, Identity und WorkManagement.",
        featureAccounts: "Kommerzielle Accounts 360",
        featureAccountsDesc:
          "Ganzheitliche Kundenprofile mit Anbindung an PartyKernel-Organisationen, aggregiertem Pipeline-Wert und Kontakthierarchien.",
        featureContacts: "Kontaktkontext & Stakeholder",
        featureContactsDesc:
          "Rollenbasierte Kontakte, verknüpft mit PartyKernel-Personen, inklusive primärer Ansprechpartner und Entscheidungsbefugnissen.",
        featureLeads: "Lead-Erfassung & Duale Konvertierung",
        featureLeadsDesc:
          "Mehrkanaliger Eingang mit ABM-Verknüpfung, Tageslimits und zwei Konvertierungspfaden inklusive Rückstufungssperre.",
        featureOpportunities: "Vertriebs-Opportunities-Lebenszyklus",
        featureOpportunitiesDesc:
          "Strikter Verkaufszyklus unter Einhaltung der Invarianten PD-1 bis PD-5, gerichteten Transitionen und Dreifachwert-FX-Engine.",
        featureKanban: "Interaktives & Barrierefreies Kanban-Board",
        featureKanbanDesc:
          "Hochperformantes Deal-Board mit voller WCAG 2.1 AA-Tastaturnavigation, Multi-Währungs-Gesamtwerten und optimistischem Rollback.",
        featurePipeline: "Standard-Pipeline-Administration",
        featurePipelineDesc:
          "Vertriebs-Governance für dynamische 1..N konfigurierbare Phasen, Gewinnwahrscheinlichkeiten und Ausgangsvalidatoren.",
        featureWorkflowStudio: "Souveränes 2D-Workflow-Studio",
        featureWorkflowStudioDesc:
          "Visueller 2D-Grapheditor mit 8-Port-Knoten, orthogonalen SVG-Kanten, Prüfgates und entkoppelter Spaltenzuordnung.",
        featureSettings: "Zweistufige Governance & Multi-Währungs-Engine",
        featureSettingsDesc:
          "Mandantenweite Organisationsregeln kombiniert mit Benutzerpräferenzen, Echtzeit-Wechselkursen und standardisierter Basisbewertung.",
        featureActivities: "Vertriebs-Execution-Desk & Timeline",
        featureActivitiesDesc:
          "Chronologische, unveränderliche Protokollierung aller Interaktionen mit nahtloser Aufgabendelegation an WorkManagement.",
        modelTitle: "Domain-Aggregate-Roots & Kernmodelle",
        modelIntro:
          "Das Domänenmodell erzwingt strikte Geschäftsregeln, UTC-Präzision und Base64-RowVersion-Tokens.",
        securityTitle: "5-Stufen-Sicherheit, FLS-Maskierung & PBAC",
        securityIntro:
          "Gesteuert durch 32 PBAC-Berechtigungen, D4/B-Zeilensicherheit und serverseitige FLS-Maskierung von Finanzdaten.",
        apiTitle: "CRM REST API Controller-Katalog",
        apiIntro:
          "ASP.NET Core Controller mit einheitlichen Result<T>-Rückgabewerten gemäß RFC-7807.",
        providersSeedersTitle: "Modul-Provider, Seeder, Entitlements & Workspaces",
        providersSeedersIntro:
          "Integration in die Plattform-Grundlagen über spezialisierte Provider und Seeder für Isolation und Quoten.",
        endpointsNote:
          "Alle schreibenden Endpunkte erfordern gültige Bearer-JWTs und RowVersion-Tokens.",
      },
      accounts: {
        title: "Kommerzielle Accounts 360",
        description:
          "Einheitliche 360-Grad-Kundenansicht, PartyKernel-Organisationsanbindung und Finanzkennzahlen.",
        intro:
          "Accounts repräsentieren juristische Geschäftspartner, Sponsoren und Vereine ohne redundante Datenhaltung.",
        conceptTitle: "PartyKernel-Integration & Universelle Parteiarchitektur",
        conceptIntro:
          "PartyKernel fungiert als führendes System für Identitäten, während CRM die kommerzielle Beziehungsebene verwaltet.",
        modelTitle: "CrmAccountPartyRef-Entität & 360-Projektionen",
        modelIntro:
          "Verknüpft logische Parteireferenzen mit Metadaten, Lifetime-Value-Berechnungen und Besitzrechten.",
        securityTitle: "D4/B-Zeilensicherheit & FLS-Finanzmaskierung",
        securityIntro:
          "Vertriebsmitarbeiter sehen nur zugewiesene Accounts; Finanzwerte werden ohne Berechtigung maskiert.",
        apiTitle: "Accounts REST-Endpunkte & Verträge",
        apiIntro:
          "Ermöglicht paginierte Suche, 360-Grad-Details, Accounterstellung und Eigentümerverwaltung.",
      },
      contacts: {
        title: "Kontaktkontext & Stakeholder",
        description:
          "Stakeholder-Management zur Zuordnung von PartyKernel-Personen zu kommerziellen Accounts.",
        intro:
          "Ermöglicht Vertriebsteams die Abbildung von Entscheidungsträgern und Ansprechpartnern auf Unternehmensebene.",
        conceptTitle: "Kanonische Personenreferenzen & Kommunikation",
        conceptIntro:
          "Trennung der universellen Personenidentität in PartyKernel vom mandantenspezifischen geschäftlichen Kontext.",
        modelTitle: "CrmContactPartyRef-Entität & Zuordnungsregeln",
        modelIntro:
          "Erzwingt genau einen primären Kontakt pro Account und validiert Identitäten vor der Verknüpfung.",
        apiTitle: "Kontakte REST-Endpunkte & Abfragefläche",
        apiIntro:
          "Vollständige CRUD-Schnittstelle für Kontakterstellung, Kontoverknüpfung und Kommunikationskanäle.",
      },
      leads: {
        title: "Lead-Erfassung, Qualifizierung & Duale Konvertierung",
        description:
          "Mehrkanalige Interessentenerfassung, Duplikatsprüfung und flexible Konvertierungspfade.",
        intro:
          "Leads repräsentieren potenzielle Kunden aus Registrierungsformularen oder Direktansprache.",
        intakeTitle: "Eingangsvalidierung, Deduplizierung & Tageslimits",
        intakeIntro:
          "Automatische Prüfung auf Namenskollisionen, Adressduplikate und Einhaltung von 1.000 Leads pro Tag.",
        lifecycleTitle: "Lead-Lebenszyklus & Zustandsautomat",
        lifecycleIntro:
          "Deterministische Zustände: Neu, In Bearbeitung, Qualifiziert, Konvertiert oder Disqualifiziert.",
        conversionTitle: "Duale Konvertierungspfade & Konfigurierbare Deal-Erstellung",
        conversionIntro:
          "Qualifizierte Leads können zu Mandanten oder Deals konvertiert werden, wahlweise automatisiert oder manuell mit Rückstufungsschutz.",
        apiTitle: "Leads REST-Endpunkte & Formularerfassung",
        apiIntro: "Umfasst öffentliche Kontaktrouten sowie geschützte administrative Endpunkte.",
      },
      opportunities: {
        title: "Opportunity-Lebenszyklus & Kanban-Geschwindigkeit",
        description:
          "Vollständige Deal-Engine mit 5 verbindlichen Invarianten (PD-1 bis PD-5) und barrierefreiem Kanban.",
        intro:
          "Opportunities sind die Ertragstreiber von SCRIPE CRM, die strukturierte Verkaufsphasen durchlaufen.",
        invariantsTitle: "Die 5 verbindlichen Pipeline-Invarianten (PD-1 bis PD-5)",
        invariantsIntro:
          "PD-1 Parteiverifizierung; PD-2 Gerichtete Graphtransitionen; PD-3 Zustandserhalt bei Wiedereröffnung; PD-4 Getrennte Abschlusszustände; PD-5 Dreifachwert-FX-Engine.",
        concurrencyTitle: "Base64-RowVersion-Parallelität & Serverseitige FLS-Maskierung",
        concurrencyIntro:
          "Verhindert Überschreibungsverluste und schützt vertrauliche Finanzdaten vor unbefugten Blicken.",
        kanbanTitle: "Interaktive Kanban-Board-Architektur",
        kanbanIntro:
          "Entwickelt mit React + Vite und @core/ui/* mit Tastaturnavigation nach WCAG 2.1 AA und Währungssummen.",
        apiTitle: "Opportunities REST-Endpunkte & Befehle",
        apiIntro: "Phasenwechsel, Abschlüsse, Wiedereröffnung und aggregierte Kanban-Abfragen.",
      },
      pipeline: {
        title: "Standard-Pipeline-Administrationsstudio",
        description:
          "Dynamische 1..N-Phasen-Governance, lückenlose Permutation und Reachability-Prüfungen.",
        intro:
          "Gibt Administratoren die Kontrolle über den Vertriebsprozess bei maximalem Schutz vor Datenkorruption.",
        governanceTitle: "Dynamische 1..N-Phasen-Governance & Architektur",
        governanceIntro:
          "Vollständig dynamische Pipelines: Mandanten können mit 2 einfachen Phasen starten oder komplexe Unternehmenspfade anlegen.",
        rulesTitle: "Permutationsreihenfolge & Vor-Angebots-Prüfung",
        rulesIntro:
          "Erfordert eine lückenlose 1..N-Sequenz und verlangt vor Angebotserstellung eine vorgeschaltete Qualifizierung.",
        apiTitle: "Pipeline-Konfiguration REST-Endpunkte",
        apiIntro:
          "Endpunkte zum Abrufen und atomaren zweiphasigen Aktualisieren von Pipelines in PostgreSQL.",
      },
      workflowStudio: {
        title: "Souveränes 2D-Workflow-Studio & Dynamische Engine",
        description:
          "Interaktives 2D-Workflow-Canvas, 8-Port-Knotengeometrie, orthogonale SVG-Kanten und entkoppelte Spaltenzuordnung.",
        intro:
          "Ermöglicht Vertriebsteams den Entwurf maßgeschneiderter Deal-Graphen mit beliebigen Phasen (1..N), flexiblen Vor- und Rückpfaden sowie Validierungsgates.",
        canvasTitle: "2D-Grapharchitektur & 8-Port-Verbindungsgeometrie",
        canvasIntro:
          "Vektorbasiertes Canvas mit 8 Verbindungspunkten pro Knoten zur überschneidungsfreien rechtwinkligen Linienführung.",
        validatorsTitle: "Phasenaustritts-Validatoren & Mandanten-Zusatzfelder",
        validatorsIntro:
          "Vor einem Phasenwechsel werden strikte Kriterien geprüft: positiver Wert, Zieldatum, Parteiverifizierung, Entscheider und Pflichtfelder.",
        boardMappingTitle: "Entkopplung von Workflow-Graph und Kanban-Spalten",
        boardMappingIntro:
          "Der zugrunde liegende gerichtete Graph ist vollständig von der visuellen Spaltenanordnung des Kanban-Boards entkoppelt.",
        apiTitle: "Workflow-Studio REST-Endpunkte",
        apiIntro:
          "Endpunkte zum Speichern von Koordinaten, Validieren von Kanten und Zuordnen von Board-Spalten.",
      },
      settings: {
        title: "CRM-Governance, Zweistufige Einstellungen & FX-Engine",
        description:
          "Zweistufige Konfigurationsarchitektur für Mandantengovernance und Benutzerpräferenzen mit Dreifachwert-FX-Engine.",
        intro:
          "Trennt mandantenweite Unternehmensrichtlinien von individuellen Darstellungspräferenzen der Vertriebsmitarbeiter.",
        archTitle: "Zweistufige Architektur: Mandanten- vs. Benutzerebene",
        archIntro:
          "Klare Trennung zwischen administrativer Kontrolle und persönlicher Arbeitsplatzkonfiguration.",
        fxEngineTitle: "Dreifachwert-Multi-Währungs-FX-Snapshot-Architektur",
        fxEngineIntro:
          "Erfasst für jede Transaktion den Ursprungsbetrag, den umgerechneten Basiswert und den exakten UTC-Wechselkurs-Snapshot.",
        apiTitle: "Einstellungen REST-Endpunkte & Verträge",
        apiIntro:
          "Zentralisierte Endpunkte für kombinierte Abfragen, Governance-Mutationen und persönliche Einstellungen.",
      },
      activities: {
        title: "Vertriebs-Execution-Desk & Aktivitätschronik",
        description:
          "Unveränderliches Interaktionsprotokoll und Aufgabendelegation an WorkManagement ohne Fremdschlüsselzwang.",
        intro:
          "Integrierte Arbeitsumgebung für Vertriebsmitarbeiter zur Erfassung von Anrufen, Meetings, Notizen und Aufgaben.",
        archTitle: "Chronik-Eigentümerschaft & Invariante D5/B",
        archIntro:
          "CRM besitzt die Chronik; Folgeaufgaben werden in WorkManagement über logische GUIDs angelegt.",
        deskTitle: "Execution-Desk-Layout & Geteilte Ansicht",
        deskIntro:
          "Zweigeteilte Benutzeroberfläche mit Kundenkontext auf der einen und Aktivitätenverlauf auf der anderen Seite.",
        tasksTitle: "WorkManagement-Aufgabendelegations-Workflow",
        tasksIntro:
          "Wandelt Vereinbarungen aus Terminen in nachverfolgbare Aufgaben mit Fälligkeiten und Zuständigkeiten um.",
        apiTitle: "Aktivitäten REST-Endpunkte",
        apiIntro:
          "Endpunkte zur Abfrage von Verläufen, Protokollierung von Kontakten und Planung von Nachfassaktionen.",
      },
    },
  },
};
