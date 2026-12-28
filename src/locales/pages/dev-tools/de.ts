/**
 * Docs page locale — DE
 * Developer Tools & Studio Documentation
 */
export const de = {
  devTools: {
    cli: {
      astraflow: {
        ciIntro:
          "Zwei gängige Gates: die Pipeline fehlschlagen lassen, wenn sich die Handler-Oberfläche unerwartet ändert, und SARIF veröffentlichen, damit Findings im Code-Scanning erscheinen.",
        ciNote:
          "Die Baseline-Datei liegt in .scripe/astraflow/baselines/. Committen Sie sie (oder stellen Sie sie als CI-Artefakt wieder her), damit compare etwas zum Vergleichen hat.",
        dBaseline:
          "Erzeugt einen JSON-Report und speichert ihn als benannte Baseline in .scripe/astraflow/baselines/<name>.json.",
        dBaselines: "Listet die gespeicherten Baselines auf.",
        dCompare:
          "Erzeugt einen frischen Report und vergleicht ihn mit einer gespeicherten Baseline. Mit --fail-on-change wird daraus ein CI-Gate, das bei jeder Ergänzung oder Entfernung mit 1 endet.",
        dDiff:
          "Vergleicht zwei JSON-Reports anhand ihrer section:id-Mengen und listet Hinzugefügtes und Entferntes auf.",
        dDoctor:
          "Prüft das .NET SDK, ob die CLI installiert und synchron ist, den Gleichlauf der Paketfamilie, zentrale Paketverwaltung ohne hartcodierte Versionen, Generator-Isolation (PrivateAssets=all) und Alt-Referenzen auf MediatR/AutoMapper.",
        dExport:
          "Schreibt alle Report-Formate (json, md, sarif, txt), beide Graph-Formate (mmd, dot), scan.json und validate.json in einen Ordner, standardmäßig reports/astraflow/<timestamp>.",
        dGraph: "Exportiert den Handler- und Mapping-Graphen als Mermaid (Standard) oder DOT.",
        dInspect:
          "Untersucht Handler, Benachrichtigungen, Mappings oder Projektionen. Übergeben Sie eine der vier Arten und/oder einen Pfad; ohne Art werden alle Abschnitte ausgegeben.",
        dInstall:
          "Stellt die lokalen Tools aus dem Manifest im Stammverzeichnis wieder her. Bei abweichenden Paket- und CLI-Versionen bricht der Befehl ohne Rückgriff auf das globale Tool ab.",
        dReport:
          "Erzeugt den vollständigen AstraFlow-Report: Handler, Benachrichtigungen, Mappings, Projektionen und Findings.",
        dRun: "Führt einen beliebigen rohen AstraFlow-CLI-Befehl aus. Alles nach -- wird unverändert an astraflow weitergereicht.",
        dScan:
          "Durchsucht .cs- und .csproj-Dateien nach MediatR- und AutoMapper-Verwendung, die zu AstraFlow migriert werden kann.",
        dStatus: "Zeigt die installierte AstraFlow-CLI-Version neben der festgelegten Version.",
        dUninstall:
          "Entfernt das globale Tool nur im Einzelbetrieb. Das Entfernen eines Projekttools erfordert eine geprüfte Manifeständerung.",
        dUpdate:
          "Nach der Änderung beider Manifeste stellen Sie die Projekttools wieder her und prüfen scripe astraflow status. Im Einzelbetrieb werden Downgrades und das Ersetzen unbekannter Versionen abgelehnt.",
        dValidate:
          "Validiert AstraFlow-Registrierungen und Mapping-Pläne. Der Exit-Code ist nur dann 1, wenn der Pfad fehlt oder ein .json-Ziel kein gültiges JSON ist.",
        dVersions: "Listet die festgelegten Versionen der AstraFlow-Paketfamilie auf.",
        description:
          "AstraFlow.Cli über scripe astraflow installieren, aufrufen und automatisieren: inspect, validate, report, diff, graph, scan, Baselines, CI-Vergleichs-Gate, Export-Bundle und Doctor.",
        eAstra:
          "Jeder Passthrough-Befehl: der Exit-Code von astraflow wird unverändert weitergegeben.",
        eBaseline:
          "baseline / compare: ungültiger Baseline-Name oder der zugrunde liegende Report ist fehlgeschlagen.",
        eBaselineChange: "Snapshot gespeichert",
        eChangeCompare: "Hinzugefügt / entfernt",
        eCompare:
          "compare --fail-on-change: der Report weicht von der Baseline ab. Auch bei ungültigem Baseline-Namen oder fehlender Baseline-Datei.",
        eCompareExport: "Evidenz-Bundle",
        eDoctor:
          "doctor: mindestens eine Prüfung hat den Status fail. Warnungen ändern den Exit-Code nicht.",
        eExport: "export: mindestens ein Export-Eintrag ist fehlgeschlagen.",
        eInstallBaseline: "Festgelegte Version",
        eOk: "Erfolg.",
        eValidate: "validate: nur wenn der Pfad nicht existiert oder ein .json-Ziel ungültig ist.",
        fAfter: "Späterer JSON-Report (erforderlich).",
        fBefore: "Früherer JSON-Report (erforderlich).",
        fCluster: "Gruppiert Graph-Knoten nach Modul in Cluster.",
        fDetail: "Nimmt Detailzeilen in die Inspektionsausgabe auf.",
        fDirection: "Layout-Richtung: TB (oben nach unten) oder LR (links nach rechts).",
        fDry: "Gibt den zugrunde liegenden Befehl aus, statt ihn auszuführen.",
        fFail:
          "Beendet mit 1, wenn gegenüber der Baseline etwas hinzukam oder entfernt wurde (CI-Gate).",
        fFormat: "Graph-Format: mermaid oder dot. AstraFlow-Standard: mermaid.",
        fJson: "Gibt maschinenlesbares JSON aus.",
        fKind:
          "handlers, notifications, mappings oder projections, optional gefolgt von einem Pfad.",
        fName:
          "Baseline-Name. Buchstaben, Ziffern, Punkt, Bindestrich oder Unterstrich (max. 64). Standard: baseline.",
        fNone: "Dieser Befehl hat keine Parameter.",
        fOut: "Speichert die Ausgabe in dieser Datei.",
        fOutDir: "Ausgabeordner. Standard: reports/astraflow/<timestamp>.",
        fOutputAll: "Ausgabeformat: json, markdown, sarif oder text. AstraFlow-Standard: json.",
        fOutputCompare:
          "Ausgabeformat: json, markdown oder text. Ohne Angabe wird eine Zusammenfassung ausgegeben.",
        fOutputNoSarif: "Ausgabeformat: json, markdown oder text. AstraFlow-Standard: json.",
        fPath: "Zu analysierender Ordner oder Datei. Standard: SCRIPE-Backend.",
        fRawArgs: "Rohe Argumente, die an astraflow weitergereicht werden (erforderlich, nach --).",
        fToolVer:
          "Im Projekt lassen Sie diese Option weg oder geben die festgelegte Version an. Im Einzelbetrieb erfordern Installation und Update eine explizite stabile Version (X.Y.Z).",
        flowIntro:
          "Einmal installieren, vor einem Refactoring eine Baseline speichern, Code ändern, vergleichen, um genau zu sehen, welche Handler, Benachrichtigungen, Mappings oder Projektionen hinzukamen oder entfernt wurden, und das vollständige Evidenz-Bundle exportieren.",
        groupTitle: "AstraFlow",
        hCi: "CI-Rezepte",
        hExit: "Exit-Codes",
        hFlow: "Empfohlener Workflow",
        hJson: "Struktur des JSON-Reports",
        hLifecycle: "Lebenszyklus-Befehle",
        hMap: "Befehlsübersicht",
        hPassthrough: "Analysebefehle (Passthrough)",
        hTerm: "Ausprobieren",
        hTrouble: "Hinweise und Fehlerbehebung",
        hWorkflows: "SCRIPE-Workflow-Befehle",
        h_baseline: "scripe astraflow baseline",
        h_baselines: "scripe astraflow baselines",
        h_compare: "scripe astraflow compare",
        h_diff: "scripe astraflow diff",
        h_doctor: "scripe astraflow doctor",
        h_export: "scripe astraflow export",
        h_graph: "scripe astraflow graph",
        h_inspect: "scripe astraflow inspect",
        h_install: "scripe astraflow install",
        h_report: "scripe astraflow report",
        h_run: "scripe astraflow run",
        h_scan: "scripe astraflow scan",
        h_status: "scripe astraflow status",
        h_uninstall: "scripe astraflow uninstall",
        h_update: "scripe astraflow update",
        h_validate: "scripe astraflow validate",
        h_versions: "scripe astraflow versions",
        intro:
          "Mit scripe astraflow prüfen Sie Handler, Benachrichtigungen, Zuordnungen und Projektionen in SCRIPE-Backend. Legen Sie bei jedem Upgrade für alle AstraFlow-Pakete in SCRIPE-Backend/Directory.Packages.props und für AstraFlow.Cli in .config/dotnet-tools.json im Stammverzeichnis des Repositorys dieselbe neueste kompatible stabile Version fest. Führen Sie dort dotnet tool restore aus, um das lokale Tool wiederherzustellen.",
        intro2:
          "Es gibt drei Befehlsfamilien: Lebenszyklus (install, update, uninstall, status, versions), Passthrough (inspect, validate, report, diff, graph, scan, run) und SCRIPE-Workflows (baseline, baselines, compare, export, doctor). Alles ist zusätzlich visuell in SCRIPE Studio auf der Seite AstraFlow verfügbar.",
        jsonIntro:
          "Jeder JSON-Report der AstraFlow-CLI hat dieselbe Struktur; darauf bauen baseline, compare und die Studio-Ergebnisansicht auf. diff vergleicht die Element-IDs als <section>:<id>-Mengen.",
        kLifecycle: "Lebenszyklus",
        kPassthrough: "Passthrough",
        kWorkflow: "Workflow",
        nBaseline: "baseline",
        nChange: "Code ändern",
        nCompare: "compare",
        nExport: "export",
        nInstall: "install",
        tDry: "Mit --dry-run sehen Sie den Befehl nach der Prüfung. scripe astraflow versions zeigt die Paketversionen des Projekts.",
        tDryTitle: "Vorab prüfen",
        tIds: "IDs sehen aus wie File.cs:42:request-handler. Das Einfügen oder Löschen einer Zeile über einem Handler ändert seine ID, daher melden diff und compare ihn als entfernt plus hinzugefügt, obwohl sich der Handler nicht geändert hat. Kleine gepaarte Hinzufügen/Entfernen-Einträge in derselben Datei sind Rauschen; aktualisieren Sie die Baseline nach größeren Änderungen.",
        tIdsTitle: "Element-IDs enthalten Zeilennummern",
        tPath:
          "scripe-astraflow-Befehle verwenden standardmäßig SCRIPE-Backend, das rohe astraflow-Tool (und scripe astraflow run) dagegen das aktuelle Verzeichnis. Übergeben Sie einen expliziten Pfad, wenn Sie run aus einem anderen Arbeitsverzeichnis aufrufen.",
        tPathTitle: "Standardpfade unterscheiden sich",
        tScan:
          "Die AstraFlow-CLI sucht nach den Tokens IRequestHandler<, IStreamRequestHandler<, INotificationHandler<, IObjectMappingRule und IProjection<. Es findet keine semantische Analyse statt: dynamisch registrierte Handler, generierter Code oder Tokens in Kommentaren und Strings werden nicht als solche erkannt.",
        tScanTitle: "Die Inspektion ist ein Text-Scan, kein Roslyn",
        tTime:
          "Auf SCRIPE-Backend/src dauert ein Report ca. 6 Sekunden, graph ca. 4 Sekunden (972 Zeilen) und scan ca. 25 Sekunden. Beschränken Sie den Pfad beim Iterieren auf einen Modulordner und bevorzugen Sie in CI export oder report gegenüber wiederholten scan-Läufen.",
        tTimeTitle: "Lange Scans auf dem gesamten Backend",
        tVal: "validate endet nur dann mit 1, wenn der Zielpfad fehlt oder ein .json-Ziel kein gültiges JSON ist. Findings im Report ändern den Exit-Code nicht; werten Sie daher das findings-Array aus (oder nutzen Sie SARIF), statt sich für ein Qualitäts-Gate auf den Exit-Status zu verlassen.",
        tValTitle: "Semantik des validate-Exit-Codes",
        termCompare:
          "# 1) Erzeugt jetzt einen Report. 2) Vergleicht mit .scripe/astraflow/baselines/before-refactor.json.\n# Mit --fail-on-change ist der Exit-Code 1, wenn etwas hinzukam oder entfernt wurde.\n# Element-IDs enthalten Zeilennummern: Eine eingefügte Zeile über einem Handler erscheint als entfernt + hinzugefügt.",
        termDoctor:
          "# In diesem Repository bestehen alle Prüfungen bis auf eine Warnung:\n#   WARN  1 file(s) still reference MediatR or AutoMapper\n# Prüfungen: .NET SDK, CLI installiert und synchron, Gleichlauf der Paketfamilie,\n# zentrale Paketverwaltung, Generator-Isolation, Alt-Referenzen auf MediatR/AutoMapper.",
        termReport:
          "# Gemessen auf SCRIPE-Backend/src (ca. 6 Sekunden):\n#   952 Handler, 5 Benachrichtigungen, 6 Mappings, 3 Projektionen\n# Die Ausgabe ist JSON, sofern kein -o angegeben ist; --out speichert sie in eine Datei.",
        termScan:
          "# Findet MediatR-/AutoMapper-Verwendung in .cs- und .csproj-Dateien.\n# Gemessen auf SCRIPE-Backend/src: ca. 25 Sekunden, 1 Migrationskandidat.",
        termStatus:
          "# Vergleicht das installierte Tool mit der in SCRIPE-Backend/Directory.Packages.props festgelegten Version.\n# --json gibt dieselben Daten für Skripte aus.",
        termTitle: "AstraFlow-CLI-Sitzung",
        thCode: "Exit-Code",
        thCommand: "Befehl",
        thDefault: "Standard",
        thDesc: "Beschreibung",
        thFlag: "Parameter / Flag",
        thKind: "Art",
        thPurpose: "Zweck",
        thType: "Typ",
        thWhen: "Wann",
        title: "AstraFlow CLI",
      },
      archIntel: {
        cmdArchCheck: "ArchCheck-Befehl",
        cmdArchCheckDesc:
          "Überprüft das Monorepo auf Clean Architecture-Grenz-Invarianten und verifiziert, dass keine unzulässigen Inward-Abhängigkeiten von Domain zu äußeren Schichten bestehen.",
        cmdBenchmark: "Benchmark-Befehl",
        cmdBenchmarkDesc:
          "Führt Mikro-Benchmarks auf kritischen Hot Paths aus, um Speicher-Regressionen zu erkennen.",
        cmdDocsSync: "DocsSync-Befehl",
        cmdDocsSyncDesc:
          "Synchronisiert Markdown-Dokumentation und OpenAPI-Verträge mit TypeScript-Client-Modellen und Zod-Validierungsschemata.",
        cmdGraph: "Graph-Befehl",
        cmdGraphDesc:
          "Generiert einen interaktiven visuellen Abhängigkeitsgraphen aller C#-Assemblys und React + Vite-Frontend-Submodule im Mermaid-, Text- oder JSON-Format.",
        cmdSearch: "Search-Befehl",
        cmdSearchDesc:
          "Führt eine AST-bewusste semantische Suche über alle Entitäten, CQRS-Handler und Endpunkte ohne Rauschen aus generierten Dateien durch.",
        cmdUnused: "Unused-Befehl",
        cmdUnusedDesc:
          "Scannt das Monorepo nach totem Code, unbenutzten Exporten, verwaisten DTOs und unreferenzierten Datenbank-Repositories.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für archIntel im SCRIPE-Ökosystem.",
        edgeEnforce: "Enforce-Übergang",
        edgeEvaluate: "Evaluate-Übergang",
        edgeParse: "Parse-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für archIntel mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeAst: "Ast-Knoten",
        nodeGate: "Gate-Knoten",
        nodeMatrix: "Matrix-Knoten",
        nodeRules: "Rules-Knoten",
        termOutputArch:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Arch]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputBench:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Bench]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputGraph:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Graph]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputUnused:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Unused]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Arch Intel Dokumentation",
      },
      buildDevGroup: {
        title: "Build- & Entwicklungsserver",
      },
      buildServers: {
        cmdBuild: "Build-Befehl",
        cmdBuildDesc:
          "Kompiliert Monorepo-Ziele (Backend .NET 10, Frontend React + Vite oder Docs-Portal) mit aktivierter 'TreatWarningsAsErrors'-Option.",
        cmdDev: "Dev-Befehl",
        cmdDevDesc:
          "Startet gleichzeitige Entwicklungsserver mit Hot-Reload (dotnet watch für API auf :5001, Vite auf :3000, Docs auf :3002).",
        cmdStart: "Start-Befehl",
        cmdStartDesc:
          "Startet Release-Produktions-Builds von Backend-Diensten und Frontend-Anwendungen im Container-optimierten Standalone-Modus.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für buildServers im SCRIPE-Ökosystem.",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für buildServers mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        termOutputBuildBe:
          "SCRIPE Engine: Erfolgreich ausgeführt für [BuildBe]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputBuildFe:
          "SCRIPE Engine: Erfolgreich ausgeführt für [BuildFe]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputDevAll:
          "SCRIPE Engine: Erfolgreich ausgeführt für [DevAll]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputStart:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Start]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Build Servers Dokumentation",
      },
      cacheFeat: {
        cmdCacheFlush: "CacheFlush-Befehl",
        cmdCacheFlushDesc:
          "Löscht mandantenspezifische oder globale L2-Redis-Cache-Schlüssel, behält jedoch Authentifizierungs-Token und verteilte Sperren bei.",
        cmdCacheStats: "CacheStats-Befehl",
        cmdCacheStatsDesc:
          "Meldet Echtzeit-Redis-Speicherverbrauch, Hit/Miss-Raten, Schlüsselanzahl und Verbindungspool-Sättigungsmetriken.",
        cmdFeatList: "FeatList-Befehl",
        cmdFeatListDesc:
          "Listet alle Feature-Flags der Plattform und Module mit aktuellem Rollout-Status, Mandanten-Überschreibungen und Kontingenten auf.",
        cmdFeatToggle: "FeatToggle-Befehl",
        cmdFeatToggleDesc:
          "Schaltet Feature-Flags dynamisch ein oder aus, mit sofortiger Laufzeit-Verbreitung über Redis pub/sub ohne Neustarts.",
        cmdWebhookTest: "WebhookTest-Befehl",
        cmdWebhookTestDesc:
          "Sendet eine synthetische Webhook-Payload an registrierte Mandanten-Endpunkte, um HMAC-Signatur und Zustellung zu testen.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für cacheFeat im SCRIPE-Ökosystem.",
        edgeCheckL1: "CheckL1-Übergang",
        edgeCheckRedis: "CheckRedis-Übergang",
        edgeMissDb: "MissDb-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für cacheFeat mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeDb: "Db-Knoten",
        nodeL1: "L1-Knoten",
        nodeQuery: "Query-Knoten",
        nodeRedis: "Redis-Knoten",
        termOutputFlush:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Flush]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputStats:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Stats]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputToggle:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Toggle]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputWebhook:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Webhook]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Cache Feat Dokumentation",
      },
      codeApp: {
        cmdNewCtrl: "NewCtrl-Befehl",
        cmdNewCtrlDesc:
          "Erstellt einen ASP.NET Core API-Controller mit REST-CRUD-Verben, PBAC-Autorisierungsattributen und AstraFlow-Dispatch.",
        cmdNewDto: "NewDto-Befehl",
        cmdNewDtoDesc:
          "Generiert DTO-Records für Anfragen und Antworten mit System.Text.Json-Attributen und Unveränderlichkeitsgarantien.",
        cmdNewJob: "NewJob-Befehl",
        cmdNewJobDesc:
          "Emittiert einen wiederkehrenden IAutoRegisteredJob-Hintergrund-Worker mit konfigurierbarem Cron-Zeitplan und CancellationToken.",
        cmdNewMapper: "NewMapper-Befehl",
        cmdNewMapperDesc:
          "Generiert Zero-Allocation-Mapping-Funktionen, die Datenbank-DTOs in reichhaltige Domain-Entitäten konvertieren.",
        cmdNewMiddleware: "NewMiddleware-Befehl",
        cmdNewMiddlewareDesc:
          "Erstellt ASP.NET Core Pipeline-Middleware mit automatischer Dependency-Injection-Registrierung in Program.cs.",
        cmdNewRepo: "NewRepo-Befehl",
        cmdNewRepoDesc:
          "Implementiert ein Repository-Interface mit EF Core DbSet, kompiliertem Abfrage-Caching und Soft-Delete-Filtern.",
        cmdNewSeeder: "NewSeeder-Befehl",
        cmdNewSeederDesc:
          "Erstellt Datenbank-Seeder für Produktions-Referenzdaten, Entwicklungs-Beispieldaten oder Test-Fixtures.",
        cmdNewService: "NewService-Befehl",
        cmdNewServiceDesc:
          "Generiert einen Domain-Application-Service, der saubere Geschäfts-Orchestrierung zwischen Entitäten und Outbox implementiert.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für codeApp im SCRIPE-Ökosystem.",
        edgePersist: "Persist-Übergang",
        edgeQuery: "Query-Übergang",
        edgeSend: "Send-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für codeApp mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeCtrl: "Ctrl-Knoten",
        nodeDb: "Db-Knoten",
        nodeHandler: "Handler-Knoten",
        nodeRepo: "Repo-Knoten",
        termOutputCtrl:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Ctrl]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputDto:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Dto]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputJob:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Job]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputRepo:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Repo]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Code App Dokumentation",
      },
      codeDomain: {
        cmdEvolveEntity: "EvolveEntity-Befehl",
        cmdEvolveEntityDesc:
          "Wendet nicht-brechende Eigenschaftserweiterungen oder Typ-Transformationen auf bestehende Domain-Entitäten an.",
        cmdNewContract: "NewContract-Befehl",
        cmdNewContractDesc:
          "Definiert modulübergreifende Schnittstellenverträge in Core, ohne physische Projektabhängigkeiten einzuführen.",
        cmdNewEnum: "NewEnum-Befehl",
        cmdNewEnumDesc:
          "Generiert typsichere Domain-Enums mit expliziten Integer-Indizes und String-JSON-Serialisierungsattributen.",
        cmdNewEvent: "NewEvent-Befehl",
        cmdNewEventDesc:
          "Erstellt einen AstraFlow Domain-Event-Record mit transaktionaler Outbox-Erfassung und Event-Handler-Gerüst.",
        cmdNewSpec: "NewSpec-Befehl",
        cmdNewSpecDesc:
          "Erstellt wiederverwendbare Ardalis.Specification-Abfragefilter mit Suche, Mehrspalten-Sortierung und Paginierung.",
        cmdNewStateMachine: "NewStateMachine-Befehl",
        cmdNewStateMachineDesc:
          "Erstellt einen endlichen Zustandsautomaten zur Verwaltung von Entitäts-Lebenszyklusübergängen mit Guard-Bedingungen.",
        cmdNewValidator: "NewValidator-Befehl",
        cmdNewValidatorDesc:
          "Generiert FluentValidation-Regelklassen, die Geschäftsbeschränkungen, Zeichenfolgen-Limits und Kaskadierungsmodi erzwingen.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für codeDomain im SCRIPE-Ökosystem.",
        edgeCapture: "Capture-Übergang",
        edgeRaise: "Raise-Übergang",
        edgeTransition: "Transition-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für codeDomain mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeEntity: "Entity-Knoten",
        nodeEvent: "Event-Knoten",
        nodeOutbox: "Outbox-Knoten",
        nodeSm: "Sm-Knoten",
        termOutputContract:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Contract]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputEvent:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Event]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputSm:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Sm]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputSpec:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Spec]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Code Domain Dokumentation",
      },
      codeUi: {
        cmdNewComponent: "NewComponent-Befehl",
        cmdNewComponentDesc:
          "Erstellt eine React-UI-Komponente, die sich strikt an die Primitiven des gemeinsamen Designsystems unter @core/ui/* hält.",
        cmdNewE2e: "NewE2e-Befehl",
        cmdNewE2eDesc:
          "Generiert Playwright-End-to-End-Browsertests zur Überprüfung kritischer Benutzerabläufe über Chromium, Firefox und WebKit.",
        cmdMobileGen: "Flutter BLoC & Screen-Generatoren (new-bloc, new-screen)",
        cmdMobileGenDesc:
          "Erzeugt SafeBloc-Zustandstriaden und Flutter-Screens/-Widgets in SCRIPE-Coach-App.",
        cmdNewHook: "NewHook-Befehl",
        cmdNewHookDesc:
          "Erstellt einen TanStack React Query-Hook (useQuery / useMutation) mit automatischer Cache-Invalidierung und DI-Injektion.",
        cmdNewPage: "NewPage-Befehl",
        cmdNewPageDesc:
          "Erstellt eine React + Vite-Routenseite mit PBAC-Berechtigungsprüfungen, Breadcrumbs und responsivem Dashboard-Layout.",
        cmdNewStorybook: "NewStorybook-Befehl",
        cmdNewStorybookDesc:
          "Führt den Enterprise-Befehl NewStorybook mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdNewZod: "NewZod-Befehl",
        cmdNewZodDesc:
          "Führt den Enterprise-Befehl NewZod mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdNewZustand: "NewZustand-Befehl",
        cmdNewZustandDesc:
          "Führt den Enterprise-Befehl NewZustand mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdSyncApi: "SyncApi-Befehl",
        cmdSyncApiDesc:
          "Regeneriert TypeScript-Typen, API-Client-Dienste und Zod-Schemata direkt vom Backend-OpenAPI-Endpunkt.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für codeUi im SCRIPE-Ökosystem.",
        edgeGenerate: "Generate-Übergang",
        edgeRender: "Render-Übergang",
        edgeValidate: "Validate-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für codeUi mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeHook: "Hook-Knoten",
        nodeSwagger: "Swagger-Knoten",
        nodeView: "View-Knoten",
        nodeZod: "Zod-Knoten",
        termOutputComp:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Comp]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputHook:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Hook]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputPage:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Page]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputSync:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Sync]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Code Ui Dokumentation",
      },
      codegenGroup: {
        title: "Codegenerierung & Slices",
      },
      cryptoEnvelope: {
        cmdCryptoAll: "CryptoAll-Befehl",
        cmdCryptoAllDesc:
          "Führt den Enterprise-Befehl CryptoAll mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdCryptoRevoke: "CryptoRevoke-Befehl",
        cmdCryptoRevokeDesc:
          "Führt den Enterprise-Befehl CryptoRevoke mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdCryptoRewrap: "CryptoRewrap-Befehl",
        cmdCryptoRewrapDesc:
          "Führt den Enterprise-Befehl CryptoRewrap mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdCryptoRotate: "CryptoRotate-Befehl",
        cmdCryptoRotateDesc:
          "Führt den Enterprise-Befehl CryptoRotate mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdCryptoStatus: "CryptoStatus-Befehl",
        cmdCryptoStatusDesc:
          "Führt den Enterprise-Befehl CryptoStatus mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdCryptoVerify: "CryptoVerify-Befehl",
        cmdCryptoVerifyDesc:
          "Führt den Enterprise-Befehl CryptoVerify mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für cryptoEnvelope im SCRIPE-Ökosystem.",
        edgeEncrypt: "Encrypt-Übergang",
        edgePersist: "Persist-Übergang",
        edgeWrap: "Wrap-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für cryptoEnvelope mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeCipher: "Cipher-Knoten",
        nodeData: "Data-Knoten",
        nodeDek: "Dek-Knoten",
        nodeKek: "Kek-Knoten",
        termOutputRewrap:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Rewrap]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputRotate:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Rotate]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputStatus:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Status]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputVerify:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Verify]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Crypto Envelope Dokumentation",
      },
      dbGroup: {
        title: "Datenbank-Lebenszyklus & Multi-DB",
      },
      dbMigrations: {
        cmdAddMigration: "AddMigration-Befehl",
        cmdAddMigrationDesc:
          "Führt den Enterprise-Befehl AddMigration mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdDiff: "Diff-Befehl",
        cmdDiffDesc:
          "Führt den Enterprise-Befehl Diff mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdRls: "scripe db rls",
        cmdRlsDesc:
          "Multi-DB Row-Level Security-Richtlinien und Least-Privilege-Laufzeitrollen (scripe_app / scripe_migrator) für SQL Server, PostgreSQL und Oracle prüfen, anwenden und verifizieren.",
        cmdRemoveMigration: "RemoveMigration-Befehl",
        cmdRemoveMigrationDesc:
          "Führt den Enterprise-Befehl RemoveMigration mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdReset: "Reset-Befehl",
        cmdResetDesc:
          "Führt den Enterprise-Befehl Reset mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdStatus: "Status-Befehl",
        cmdStatusDesc:
          "Führt den Enterprise-Befehl Status mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdUpdate: "Update-Befehl",
        cmdUpdateDesc:
          "Führt den Enterprise-Befehl Update mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für dbMigrations im SCRIPE-Ökosystem.",
        edgeOra: "Ora-Übergang",
        edgePg: "Pg-Übergang",
        edgeSql: "Sql-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für dbMigrations mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeModel: "Model-Knoten",
        nodeOra: "Ora-Knoten",
        nodePg: "Pg-Knoten",
        nodeSql: "Sql-Knoten",
        termOutputAdd:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Add]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputDiff:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Diff]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputStatus:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Status]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputUpd:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Upd]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Db Migrations Dokumentation",
      },
      dbOps: {
        cmdAudit: "Audit-Befehl",
        cmdAuditDesc:
          "Führt den Enterprise-Befehl Audit mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdBackup: "Backup-Befehl",
        cmdBackupDesc:
          "Führt den Enterprise-Befehl Backup mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdManageBackups: "ManageBackups-Befehl",
        cmdManageBackupsDesc:
          "Führt den Enterprise-Befehl ManageBackups mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdOutbox: "Outbox-Befehl",
        cmdOutboxDesc:
          "Führt den Enterprise-Befehl Outbox mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdSeed: "Seed-Befehl",
        cmdSeedDesc:
          "Führt den Enterprise-Befehl Seed mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für dbOps im SCRIPE-Ökosystem.",
        edgeAtomic: "Atomic-Übergang",
        edgePoll: "Poll-Übergang",
        edgePublish: "Publish-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für dbOps mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeBus: "Bus-Knoten",
        nodeDispatcher: "Dispatcher-Knoten",
        nodeMutation: "Mutation-Knoten",
        nodeOutbox: "Outbox-Knoten",
        termOutputBackup:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Backup]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputOutbox:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Outbox]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputRestore:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Restore]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputSeed:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Seed]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Db Ops Dokumentation",
      },
      diagGroup: {
        title: "Plattformdiagnose & Architektur-Intel",
      },
      dockerCompose: {
        cmdDockerBuild: "DockerBuild-Befehl",
        cmdDockerBuildDesc:
          "Führt den Enterprise-Befehl DockerBuild mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdDockerDown: "DockerDown-Befehl",
        cmdDockerDownDesc:
          "Führt den Enterprise-Befehl DockerDown mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdDockerLogs: "DockerLogs-Befehl",
        cmdDockerLogsDesc:
          "Führt den Enterprise-Befehl DockerLogs mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdDockerStatus: "DockerStatus-Befehl",
        cmdDockerStatusDesc:
          "Führt den Enterprise-Befehl DockerStatus mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdDockerUp: "DockerUp-Befehl",
        cmdDockerUpDesc:
          "Führt den Enterprise-Befehl DockerUp mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdPublish: "Publish-Befehl",
        cmdPublishDesc:
          "Führt den Enterprise-Befehl Publish mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für dockerCompose im SCRIPE-Ökosystem.",
        edgeDeps: "Deps-Übergang",
        edgeOrch: "Orch-Übergang",
        edgeUpstream: "Upstream-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für dockerCompose mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeApi: "Api-Knoten",
        nodeCompose: "Compose-Knoten",
        nodeInfra: "Infra-Knoten",
        nodeWeb: "Web-Knoten",
        termOutputBuild:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Build]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputPublish:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Publish]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputStatus:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Status]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputUp:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Up]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Docker Compose Dokumentation",
      },
      dockerGroup: {
        title: "Docker & Container-Betrieb",
      },
      envConfig: {
        cmdConfigGet: "ConfigGet-Befehl",
        cmdConfigGetDesc:
          "Führt den Enterprise-Befehl ConfigGet mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdConfigReset: "ConfigReset-Befehl",
        cmdConfigResetDesc:
          "Führt den Enterprise-Befehl ConfigReset mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdConfigSet: "ConfigSet-Befehl",
        cmdConfigSetDesc:
          "Führt den Enterprise-Befehl ConfigSet mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdConfigShow: "ConfigShow-Befehl",
        cmdConfigShowDesc:
          "Führt den Enterprise-Befehl ConfigShow mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdEnvGen: "EnvGen-Befehl",
        cmdEnvGenDesc:
          "Führt den Enterprise-Befehl EnvGen mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdEnvInit: "EnvInit-Befehl",
        cmdEnvInitDesc:
          "Führt den Enterprise-Befehl EnvInit mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdEnvValidate: "EnvValidate-Befehl",
        cmdEnvValidateDesc:
          "Führt den Enterprise-Befehl EnvValidate mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für envConfig im SCRIPE-Ökosystem.",
        edgeInject: "Inject-Übergang",
        edgeMerge: "Merge-Übergang",
        edgeSchema: "Schema-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für envConfig mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeAppSettings: "AppSettings-Knoten",
        nodeEnv: "Env-Knoten",
        nodeRuntime: "Runtime-Knoten",
        nodeValidator: "Validator-Knoten",
        termOutputInit:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Init]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputSet:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Set]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputShow:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Show]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputValidate:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Validate]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Env Config Dokumentation",
      },
      envGroup: {
        title: "Umgebung & Konfiguration",
      },
      locEngine: {
        cmdLocaleAdd: "LocaleAdd-Befehl",
        cmdLocaleAddDesc:
          "Führt den Enterprise-Befehl LocaleAdd mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdLocaleExport: "LocaleExport-Befehl",
        cmdLocaleExportDesc:
          "Führt den Enterprise-Befehl LocaleExport mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdLocaleFixUndef: "LocaleFixUndef-Befehl",
        cmdLocaleFixUndefDesc:
          "Führt den Enterprise-Befehl LocaleFixUndef mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdLocaleStats: "LocaleStats-Befehl",
        cmdLocaleStatsDesc:
          "Führt den Enterprise-Befehl LocaleStats mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdLocaleSync: "LocaleSync-Befehl",
        cmdLocaleSyncDesc:
          "Führt den Enterprise-Befehl LocaleSync mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdValidateLocales: "ValidateLocales-Befehl",
        cmdValidateLocalesDesc:
          "Führt den Enterprise-Befehl ValidateLocales mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für locEngine im SCRIPE-Ökosystem.",
        edgeBackfill: "Backfill-Übergang",
        edgeCompare: "Compare-Übergang",
        edgeExtract: "Extract-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für locEngine mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeAst: "Ast-Knoten",
        nodeEn: "En-Knoten",
        nodeMatrix: "Matrix-Knoten",
        nodeSync: "Sync-Knoten",
        termOutputFix:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Fix]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputStats:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Stats]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputSync:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Sync]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputValidate:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Validate]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Loc Engine Dokumentation",
      },
      localesGroup: {
        title: "Lokalisierungs-Engine",
      },
      packagesEnv: {
        cmdAddPkg: "AddPkg-Befehl",
        cmdAddPkgDesc:
          "Führt den Enterprise-Befehl AddPkg mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdClean: "Clean-Befehl",
        cmdCleanDesc:
          "Führt den Enterprise-Befehl Clean mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdOutdated: "Outdated-Befehl",
        cmdOutdatedDesc:
          "Führt den Enterprise-Befehl Outdated mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdRestore: "Restore-Befehl",
        cmdRestoreDesc:
          "Führt den Enterprise-Befehl Restore mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für packagesEnv im SCRIPE-Ökosystem.",
        edgeCache: "Cache-Übergang",
        edgeRestoreBe: "RestoreBe-Übergang",
        edgeRestoreFe: "RestoreFe-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für packagesEnv mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeCache: "Cache-Knoten",
        nodeNuget: "Nuget-Knoten",
        nodePnpm: "Pnpm-Knoten",
        nodeRoot: "Root-Knoten",
        termOutputAdd:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Add]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputClean:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Clean]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputOutdated:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Outdated]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputRestore:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Restore]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Packages Env Dokumentation",
      },
      platDiag: {
        cmdDoctor: "Doctor-Befehl",
        cmdDoctorDesc:
          "Führt den Enterprise-Befehl Doctor mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdHealth: "Health-Befehl",
        cmdHealthDesc:
          "Führt den Enterprise-Befehl Health mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdInfo: "Info-Befehl",
        cmdInfoDesc:
          "Führt den Enterprise-Befehl Info mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdList: "List-Befehl",
        cmdListDesc:
          "Führt den Enterprise-Befehl List mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdLogs: "Logs-Befehl",
        cmdLogsDesc:
          "Führt den Enterprise-Befehl Logs mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdTheme: "Theme-Befehl",
        cmdThemeDesc:
          "Führt den Enterprise-Befehl Theme mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdTrace: "Trace-Befehl",
        cmdTraceDesc:
          "Führt den Enterprise-Befehl Trace mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdUndo: "Undo-Befehl",
        cmdUndoDesc:
          "Führt den Enterprise-Befehl Undo mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für platDiag im SCRIPE-Ökosystem.",
        edgeCheckDb: "CheckDb-Übergang",
        edgeCheckTools: "CheckTools-Übergang",
        edgeVerify: "Verify-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für platDiag mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeDb: "Db-Knoten",
        nodeProbe: "Probe-Knoten",
        nodeReady: "Ready-Knoten",
        nodeToolchain: "Toolchain-Knoten",
        termOutputDoctor:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Doctor]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputHealth:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Health]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputInfo:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Info]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputUndo:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Undo]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Plat Diag Dokumentation",
      },
      qualityCheck: {
        cmdAnalyze: "Analyze-Befehl",
        cmdAnalyzeDesc:
          "Führt Webpack- und Vite-Bundle-Analyzer aus, um JavaScript-Chunk-Größen und Split-Points zu visualisieren.",
        cmdCheck: "Check-Befehl",
        cmdCheckDesc:
          "Das universelle Qualitätstor: Führt Linting, Formatierung, Backend-Build, Frontend-Build, Tests und Locale-Audit aus.",
        cmdFormat: "Format-Befehl",
        cmdFormatDesc:
          "Formatiert den gesamten Quellcode (.cs, .ts, .tsx, .json, .md) gemäß den Repository-Styling-Regeln.",
        cmdLint: "Lint-Befehl",
        cmdLintDesc:
          "Führt Oxlint (TypeScript) und Roslynator (C#) über Frontend-TypeScript-Code aus, um Barrierefreiheit und moderne React-Muster durchzusetzen.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für qualityCheck im SCRIPE-Ökosystem.",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für qualityCheck mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        termOutputAnalyze:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Analyze]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputCheck:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Check]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputFormat:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Format]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputLint:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Lint]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Quality Check Dokumentation",
      },
      qualityGroup: {
        title: "Qualitäts-Gates & Tests",
      },
      qualityTests: {
        cmdE2e: "E2e-Befehl",
        cmdE2eDesc:
          "Führt den Enterprise-Befehl E2e mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdStorybook: "Storybook-Befehl",
        cmdStorybookDesc:
          "Führt den Enterprise-Befehl Storybook mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdTest: "Test-Befehl",
        cmdTestDesc:
          "Führt den Enterprise-Befehl Test mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für qualityTests im SCRIPE-Ökosystem.",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für qualityTests mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        termOutputE2e:
          "SCRIPE Engine: Erfolgreich ausgeführt für [E2e]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputSb:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Sb]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputTestAll:
          "SCRIPE Engine: Erfolgreich ausgeführt für [TestAll]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputTestBe:
          "SCRIPE Engine: Erfolgreich ausgeführt für [TestBe]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Quality Tests Dokumentation",
      },
      scaffBlueprint: {
        cmdInit: "Init-Befehl",
        cmdInitDesc:
          "Führt den Enterprise-Befehl Init mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdRebrand: "Rebrand-Befehl",
        cmdRebrandDesc:
          "Führt den Enterprise-Befehl Rebrand mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdValidate: "Validate-Befehl",
        cmdValidateDesc:
          "Führt den Enterprise-Befehl Validate mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdVerify: "Verify-Befehl",
        cmdVerifyDesc:
          "Führt den Enterprise-Befehl Verify mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für scaffBlueprint im SCRIPE-Ökosystem.",
        edgeCompile: "Compile-Übergang",
        edgeEmit: "Emit-Übergang",
        edgeValidate: "Validate-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für scaffBlueprint mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeAst: "Ast-Knoten",
        nodeBp: "Bp-Knoten",
        nodeDisk: "Disk-Knoten",
        nodeSchema: "Schema-Knoten",
        termOutputInit:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Init]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputRebrand:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Rebrand]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputVal:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Val]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputVerify:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Verify]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Scaff Blueprint Dokumentation",
      },
      scaffModule: {
        cmdAddBgService: "AddBgService-Befehl",
        cmdAddBgServiceDesc:
          "Fügt einen IAutoRegisteredJob Soft-Delete-Bereinigungshintergrunddienst zu einem Modul hinzu.",
        cmdNewFeature: "NewFeature-Befehl",
        cmdNewFeatureDesc:
          "Erstellt einen vollständigen vertikalen CRUD-Slice: Entity, Repository, AstraFlow CQRS-Handler, Controller und React + Vite-View.",
        cmdNewModule: "NewModule-Befehl",
        cmdNewModuleDesc:
          "Generiert ein vollständiges Clean Architecture-Modul: Domain, Application, Infrastructure, WebAPI und React + Vite-Submodul.",
        cmdRemoveBgService: "RemoveBgService-Befehl",
        cmdRemoveBgServiceDesc:
          "Entfernt den Hintergrunddienst sicher und deregistriert seine DI-Bindungen aus dem Modul.",
        cmdRemoveFeature: "RemoveFeature-Befehl",
        cmdRemoveFeatureDesc:
          "Löscht eine Entität und ihre zugehörigen Handler, Repositories, Controller und Frontend-Views sicher.",
        cmdRemoveModule: "RemoveModule-Befehl",
        cmdRemoveModuleDesc:
          "Löscht Modulverzeichnisse und entfernt Projektreferenzen sicher aus .slnx, API und DI-Container.",
        cmdScaffoldFull: "ScaffoldFull-Befehl",
        cmdScaffoldFullDesc:
          "Erstellt ein umfassendes Unternehmensmodul mit Entitäten, Seedern, Hintergrundjobs, Webhooks und Tests.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für scaffModule im SCRIPE-Ökosystem.",
        edgeDdd: "Ddd-Übergang",
        edgeMvvm: "Mvvm-Übergang",
        edgeWire: "Wire-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für scaffModule mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeBackend: "Backend-Knoten",
        nodeCli: "Cli-Knoten",
        nodeDi: "Di-Knoten",
        nodeFrontend: "Frontend-Knoten",
        termOutputDry:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Dry]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputFeat:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Feat]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputFull:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Full]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputRemove:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Remove]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Scaff Module Dokumentation",
      },
      scaffoldingGroup: {
        title: "Gerüstbau & Architektur",
      },
      secAudit: {
        cmdAudit: "Audit-Befehl",
        cmdAuditDesc:
          "Führt den Enterprise-Befehl Audit mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdCors: "Cors-Befehl",
        cmdCorsDesc:
          "Führt den Enterprise-Befehl Cors mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdLicense: "License-Befehl",
        cmdLicenseDesc:
          "Führt den Enterprise-Befehl License mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdPermAudit: "PermAudit-Befehl",
        cmdPermAuditDesc:
          "Führt den Enterprise-Befehl PermAudit mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdSecretScan: "SecretScan-Befehl",
        cmdSecretScanDesc:
          "Führt den Enterprise-Befehl SecretScan mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdSecretsGen: "SecretsGen-Befehl",
        cmdSecretsGenDesc:
          "Führt den Enterprise-Befehl SecretsGen mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für secAudit im SCRIPE-Ökosystem.",
        edgeDepScan: "DepScan-Übergang",
        edgeScan: "Scan-Übergang",
        edgeValidate: "Validate-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für secAudit mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeAst: "Ast-Knoten",
        nodeGate: "Gate-Knoten",
        nodeSource: "Source-Knoten",
        nodeTrivy: "Trivy-Knoten",
        termOutputAudit:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Audit]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputPerm:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Perm]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputScan:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Scan]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputSecrets:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Secrets]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Sec Audit Dokumentation",
      },
      secGroup: {
        title: "Enterprise-Krypto & Sicherheit",
      },
      tenantMgmt: {
        cmdTenantClone: "TenantClone-Befehl",
        cmdTenantCloneDesc:
          "Führt den Enterprise-Befehl TenantClone mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdTenantExport: "TenantExport-Befehl",
        cmdTenantExportDesc:
          "Führt den Enterprise-Befehl TenantExport mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdTenantList: "TenantList-Befehl",
        cmdTenantListDesc:
          "Führt den Enterprise-Befehl TenantList mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        cmdTenantVerify: "TenantVerify-Befehl",
        cmdTenantVerifyDesc:
          "Führt den Enterprise-Befehl TenantVerify mit typsicheren Parametern, Sicherheits-Gates und Dry-Run-Vorschau aus.",
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für tenantMgmt im SCRIPE-Ökosystem.",
        edgeIsolate: "Isolate-Übergang",
        edgeResolve: "Resolve-Übergang",
        edgeScope: "Scope-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für tenantMgmt mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeDb: "Db-Knoten",
        nodeFilter: "Filter-Knoten",
        nodeGate: "Gate-Knoten",
        nodeReq: "Req-Knoten",
        termOutputClone:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Clone]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputExport:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Export]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputList:
          "SCRIPE Engine: Erfolgreich ausgeführt für [List]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputVerify:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Verify]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Tenant Mgmt Dokumentation",
      },
      tenantsGroup: {
        title: "Multi-Tenancy & Performance",
      },
      title: "CLI-Tools",
    },
    studio: {
      catalog: {
        title: "Catalog Sync",
        description:
          "Visuelle Basislinien-Abstimmung (/catalog) für Berechtigungen, Rollen, Features, Editionen, Workspaces und Menüs.",
        intro:
          "Die Catalog-Sync-Seite (/catalog) bietet eine visuelle Oberfläche für `scripe catalog discover`, `diff` und `sync` zur Erkennung von Abweichungen zwischen Code und Datenbank.",
        nDiscover: "Code-Erkennung",
        nDiff: "DB-Diff",
        nReview: "Domänenfilter",
        nSync: "Catalog Sync",
        eCompare: "Prüfen",
        eFilter: "Filtern",
        eApply: "Abgleichen",
        hControls: "Steuerelemente",
        thControl: "Element",
        thBehavior: "Verhalten",
        cEnv: "Umgebungsauswahl",
        cEnvD: "Wechselt zwischen development, local und production.",
        cDomains: "Domänen-Tabs",
        cDomainsD:
          "Prüft Permissions, Roles, Features, Editions, Workspaces, Menus und Internal-Tenant-Status.",
        cFilter: "Drift-Filter",
        cFilterD: "Filtert nach all, missing, modified, renamed oder orphaned.",
        cPrune: "Orphan-Prune-Schutz",
        cPruneD: "In Produktion durch einen kritischen Bestätigungsdialog geschützt.",
        cDryRun: "Dry-Run & Sync",
        cDryRunD: "Vorschau der Änderungen vor dem Schreiben in die Datenbank.",
        hApi: "Engine-API",
        thMethod: "Methode",
        thPath: "Endpunkt",
        aDiscover: "Code-definierte Kataloge ermitteln.",
        aDiff: "Abweichungen zwischen Code und DB berechnen.",
        aSync: "`scripe catalog sync` mit optionalem `--prune-orphans` und `--dry-run` ausführen.",
        warnTitle: "Produktionssicherheit",
        warnBody:
          "Das Entfernen verwaister Einträge in Produktion erfordert explizite Bestätigung und `--confirm`.",
      },
      crypto: {
        title: "Kryptografie-Studio",
        description:
          "Keyring-Status, Magic Frame v2, Schlüsselrotation und Zero-Downtime-Rewrap (/crypto).",
        intro:
          "Die Kryptografie-Seite (/crypto) zeigt den Live-Status des Plattform-Keyrings (`AES-256-GCM + HKDF-SHA256`), aktive Schlüsselversionen und Rewrap-Steuerung.",
        nKeyring: "Keyring",
        nRotate: "Rotation",
        nRewrap: "Batch-Rewrap",
        nVerify: "Prüfung",
        eRotate: "Rotieren",
        eRewrap: "Neu verschlüsseln",
        eVerify: "Verifizieren",
        hSurface: "Oberfläche",
        thControl: "Komponente",
        thBehavior: "Funktion",
        sMetrics: "Statuskarten",
        sMetricsD: "Zeigt aktive Key-ID, `Magic Frame v2`, Datensatzanzahl und DB-Provider.",
        sKeyring: "KeyringTable",
        sKeyringD:
          "Listet alle Schlüsselversionen, Status, Algorithmus und maskierten Fingerprint.",
        sRotate: "Plattformschlüssel rotieren",
        sRotateD: "Führt `scripe crypto rotate --platform` aus.",
        sRewrap: "RewrapJobMonitor",
        sRewrapD: "Führt `scripe crypto rewrap --batch 500` für Zero-Downtime-Migrationen aus.",
        noteTitle: "Kein Klartext-Export",
        noteBody: "Schlüsselmaterial wird in API-Antworten stets maskiert (`materialMasked`).",
      },
      documentation: {
        title: "Dokumentations-Hub",
        description:
          "SCRIPE-Dokumentation in allen 7 Sprachen direkt in Studio (/documentation) durchsuchen, bewerten und exportieren.",
        intro:
          "Der Dokumentations-Hub (/documentation) integriert `scripe docs` in Studio mit Health-Scores (0–100), Stale-Erkennung, Dateibaum, Volltextsuche und Sprachabgleich.",
        nPortal: "Portal-TS-Quelle",
        nSync: "Docs Sync",
        nHealth: "Health-Score",
        nExport: "Buch / PDF / DOCX",
        eCompile: "Rendern",
        eScore: "Prüfen",
        eBundle: "Exportieren",
        hTabs: "Tabs & Workflows",
        thControl: "Funktion",
        thBehavior: "Verhalten",
        tOverview: "Übersicht-Tab",
        tOverviewD: "Zeigt Seitenzahl, Wörter, durchschnittlichen Health-Score und Sprachstatus.",
        tHealth: "Health- & Stale-Tab",
        tHealthD:
          "Bewertet Seiten von 0–100 mit Verbesserungsvorschlägen und meldet veraltete Seiten.",
        tBrowser: "Dateibaum & Markdown-Reader",
        tBrowserD: "Interaktiver Baum mit Syntax-Highlighting für GFM-Markdown.",
        tSearch: "Volltextsuche",
        tSearchD: "Durchsucht generierte Markdown-Dateien mit Zeilennummer und Kontext.",
        tActions: "Docs-Engine-Aktionen",
        tActionsD: "Startet `docs sync`, `validate`, `coverage`, `diff`, `export` und `ci`.",
        hApi: "Engine-API",
        thMethod: "Methode",
        thPath: "Endpunkt",
        aRead: "Dokumentationsbaum, Dateien, Statistiken und Suche abrufen.",
        aAudit: "Abdeckung, veraltete Seiten, Health-Scores und 7-Sprachen-Parität prüfen.",
        aSync: "Portal-Metadaten in Studio-SQLite (`docs_pages`) synchronisieren.",
        aActions: "CLI-Dokumentationsaktionen mit Terminal-Streaming ausführen.",
        tipTitle: "Single Source of Truth",
        tipBody:
          "Quellen in `SCRIPE-Docs-Portal` bearbeiten und mit `scripe docs sync --lang all` exportieren.",
      },
      themes: {
        title: "Theme Lab (20)",
        description:
          "Interaktive Vorschau und Umschaltung für alle 20 visuellen SCRIPE-Themes (/themes).",
        intro:
          "Theme Lab (/themes) präsentiert alle 20 SCRIPE-Designs inklusive ASCII-Banner, Glyphen und Farbpaletten und speichert die Auswahl über `scripe theme set`.",
        nCatalog: "20 Themes",
        nPreview: "Live-Vorschau",
        nPersist: "scripe.config.json",
        eSelect: "Auswählen",
        eApply: "Speichern",
        hCategories: "Theme-Kategorien",
        thCategory: "Kategorie",
        thDetails: "Enthaltene Richtungen",
        cFlagship: "Flagship",
        cFlagshipD:
          "Enthält `tri-material` basierend auf Signal Lime (#C6FF00) und Graphite Slate.",
        cEnterprise: "Enterprise",
        cEnterpriseD: "Kontrastreiche Datacenter-Paletten wie `titanium-cyber`.",
        cCyber: "Cyber",
        cCyberD: "Neon-Paletten wie `hyper-neon` für markante Terminal-Akzente.",
        cSports: "Sports",
        cSportsD: "Telemetrie-Themes für das Football-Academy-OS.",
        cMinimal: "Minimal",
        cMinimalD: "Ruhige, blendfreie Paletten für lange Debugging-Sessions.",
        noteTitle: "Gemeinsame Konfiguration",
        noteBody: "Die Auswahl aktualisiert `scripe.config.json` für CLI und Studio gleichermaßen.",
      },
      astraflow: {
        aBaseline: "Eine Baseline speichern.",
        aBaselineGet: "Eine Baseline per Name abrufen (JSON).",
        aBaselines: "Gespeicherte Baselines auflisten.",
        aCommands: "Katalog der verfügbaren Befehle, aus dem die Formulare gebaut werden.",
        aCompare: "Den aktuellen Code mit einer Baseline vergleichen.",
        aDoctor: "Die Doctor-Prüfungen ausführen.",
        aExport: "Das Export-Bundle schreiben.",
        aInstall: "Tools aus dem Projektmanifest wiederherstellen.",
        aPreview: "Die exakte CLI-Zeile ansehen, ohne sie auszuführen.",
        aRun: "Befehl ausführen; die Ausgabe wird ins Studio-Terminal gestreamt.",
        aStatus: "Installierte vs. festgelegte AstraFlow-CLI-Version.",
        aUninstall:
          "Entfernt das globale Tool nur im Einzelbetrieb. Das Entfernen eines Projekttools erfordert eine geprüfte Manifeständerung.",
        aUpdate: "Projekttools nach Änderung beider Manifeste wiederherstellen.",
        apiIntro:
          "Die Studio-Seite spricht mit der Studio-Engine über authentifizierte Endpunkte unter /api. Sie kapseln dieselbe CLI-Funktionalität und lassen sich daher auch skripten.",
        bCompare: "Jetzt vergleichen",
        bCompareD:
          "Erzeugt einen Report des aktuellen Codes und vergleicht ihn mit der gewählten Baseline; aufgelistet wird, was hinzukam und was entfernt wurde.",
        bDownload: "JSON herunterladen",
        bDownloadD: "Lädt den gespeicherten Baseline-Report als JSON-Datei herunter.",
        bIntro:
          "Der Tab Baselines ist die visuelle Oberfläche für baseline, baselines und compare. Baselines liegen in .scripe/astraflow/baselines.",
        bList: "Liste",
        bListD: "Zeigt jede gespeicherte Baseline.",
        bNote:
          "Da Element-IDs Zeilennummern enthalten, kann eine einzelne eingefügte Zeile als ein entfernter und ein hinzugefügter Eintrag erscheinen. Speichern Sie nach größeren Änderungen eine neue Baseline.",
        bSave: "Speichern",
        bSaveD:
          "Speichert eine neue Baseline aus dem aktuellen Code unter einem gewählten Namen (Buchstaben, Ziffern, Punkt, Bindestrich, Unterstrich; max. 64).",
        dChecks: "Durchgeführte Prüfungen",
        dChecksD:
          ".NET SDK; CLI installiert und synchron; Gleichlauf der Paketfamilie; zentrale Paketverwaltung ohne hartcodierte Versionen; Generator-Isolation (PrivateAssets=all); Alt-Referenzen auf MediatR/AutoMapper.",
        dIntro:
          "Der Tab Doctor führt dieselben Prüfungen wie scripe astraflow doctor aus und listet jede als pass, warn oder fail. Wo eine automatische Reparatur existiert, bietet die Prüfung Run fix an.",
        dReal:
          "In diesem Repository bestehen alle Prüfungen bis auf eine Warnung: 1 file(s) still reference MediatR or AutoMapper.",
        description:
          "Rundgang durch die Seite AstraFlow in SCRIPE Studio: die Tabs Workbench, Graph-Viewer, Baselines und Doctor sowie die dahinterliegende Engine-API.",
        eTab: "Tab",
        flowTitle: "Seitenstruktur",
        gCap: "Elementlimit pro Abschnitt",
        gCapD:
          "Wählen Sie 100, 250, 500 oder 1000 Elemente pro Abschnitt, damit große Graphen flüssig bleiben.",
        gDownloads: "Downloads",
        gDownloadsD:
          "SVG, PNG, Mermaid (auf das Angezeigte gefiltert), die vollständige .mmd, DOT und eine Kopieren-Schaltfläche.",
        gGen: "Generieren",
        gGenD:
          "Eingaben: Pfad, Richtung (TB oder LR) und Cluster. Führt den Befehl graph aus und lädt das Ergebnis in den Viewer.",
        gIntro:
          "Der Tab Graph erzeugt den Handler- und Mapping-Graphen und zeigt ihn in einem interaktiven Viewer, der dem aktiven Studio-Theme folgt. Auf SCRIPE-Backend/src umfasst der Graph etwa 972 Zeilen, daher kann der Viewer die Zahl der gezeichneten Elemente pro Abschnitt begrenzen.",
        gNav: "Zoom, Verschieben, Einpassen, Vollbild",
        gNavD:
          "Navigieren Sie große Graphen mit Zoom, Verschieben, Einpassen-Schaltfläche und Vollbildmodus.",
        gTheme: "Themenbewusster Viewer",
        gThemeD:
          "Die Farben folgen dem aktiven Studio-Theme, sodass Hell und Dunkel lesbar bleiben.",
        gToggles: "Abschnittsschalter",
        gTogglesD: "Blendet jeden Abschnitt des Graphen unabhängig ein oder aus.",
        groupTitle: "AstraFlow",
        hApi: "Engine-API",
        hBaselines: "Tab Baselines",
        hDoctor: "Tab Doctor",
        hGraph: "Tab Graph",
        hResult: "Strukturierte Ergebnisansicht",
        hSteps: "Kurztour",
        hWorkbench: "Tab Workbench",
        intro:
          "Öffnen Sie in SCRIPE Studio unter Infrastruktur > AstraFlow die Seite /astraflow mit den vier Registerkarten Workbench, Graph, Baselines und Doctor.",
        introVersions:
          "Die Workbench zeigt die Backend-Paketversionen. Prüfen Sie das Projekttool im Stammverzeichnis des Repositorys mit scripe astraflow status.",
        nBaselines: "Baselines",
        nDoctor: "Doctor",
        nGraph: "Graph",
        nPage: "/astraflow",
        nWarn:
          "Studio fügt keine eigene Analyse hinzu. Einschränkungen wie Zeilennummern in IDs, der Text-Token-Scan und der etwa 25 Sekunden dauernde Scan auf SCRIPE-Backend/src gelten hier genau wie auf der Seite AstraFlow CLI beschrieben.",
        nWarnTitle: "Gleiche Ergebnisse wie im Terminal",
        nWorkbench: "Workbench",
        rCards: "Abschnittskarten",
        rCardsD:
          "Eine Karte pro Report-Abschnitt (Handler, Benachrichtigungen, Mappings, Projektionen) mit Elementanzahl.",
        rCsv: "CSV-Download",
        rCsvD: "Exportiert die aktuell gefilterten Elemente als CSV-Datei.",
        rFilters: "Typ- und Modulfilter",
        rFiltersD: "Schränkt die Liste auf einen Elementtyp oder ein Modul ein.",
        rFindings: "Findings nach Schweregrad",
        rFindingsD:
          "Findings (Code, Schweregrad, Subjekt, Meldung) werden nach Schweregrad gruppiert.",
        rIntro:
          "Ergebnisse in Report-Form (Abschnitte mit Elementen plus Findings) werden als Karten statt als rohes JSON dargestellt; die Rohausgabe ist immer einen Klick entfernt.",
        rPaging: "Paginierung",
        rPagingD: "Große Ergebnismengen (das Backend hat Hunderte Handler) werden paginiert.",
        rRaw: "Rohansicht und Download",
        rRawD: "Wechselt zur unverarbeiteten Ausgabe und lädt sie als Datei herunter.",
        rSearch: "Suche",
        rSearchD: "Freitextsuche über Element-IDs, Quellen und Details.",
        s1c: "Wählen Sie in der Studio-Seitenleiste Infrastruktur > AstraFlow (Route /astraflow). Fehlt die CLI, installieren Sie sie über die Workbench.",
        s1t: "Seite öffnen",
        s2c: "Wählen Sie in der Workbench report, belassen Sie den Standardpfad, klicken Sie auf Run und filtern Sie die Abschnittskarten.",
        s2t: "Report ausführen",
        s3c: "Öffnen Sie Baselines, nennen Sie sie before-refactor und speichern Sie. Ändern Sie Code und klicken Sie dann auf Compare now.",
        s3t: "Baseline speichern",
        s4c: "Öffnen Sie Graph, wählen Sie Richtung und Cluster, generieren Sie und senken Sie das Abschnittslimit, wenn die Ansicht überladen ist.",
        s4t: "Graph ansehen",
        thBehavior: "Verhalten",
        thControl: "Steuerelement",
        thMethod: "Methode",
        thPath: "Pfad",
        thPurpose: "Zweck",
        title: "AstraFlow",
        wExport: "Export-Bundle-Karte",
        wExportD:
          "Führt export aus und schreibt alle Report-, Graph-, Scan- und Validate-Dateien in einen Ordner (standardmäßig reports/astraflow/<timestamp>).",
        wForm: "Befehlsformular",
        wFormD:
          "Ein Formular pro Befehl mit denselben Parametern wie die CLI (Pfad, Ausgabeformat, Detail, --out usw.).",
        wIntro:
          "Die Workbench führt jeden scripe-astraflow-Befehl über ein Formular aus. Jeder Befehl hat sein eigenes Formular, und eine Live-Zeile zeigt den exakten CLI-Befehl, den Sie in Terminal oder Skript kopieren können.",
        wLive: "Live-CLI-Zeile",
        wLiveD:
          "Zeigt den Befehl genau so, wie er ausgeführt wird, und lässt sich mit einem Klick kopieren.",
        wPinned: "Festgelegte Paketfamilie",
        wPinnedD:
          "Listet die in Directory.Packages.props festgelegten AstraFlow-Paketversionen auf, dieselben Daten wie scripe astraflow versions.",
        wRun: "Run",
        wRunD:
          "Führt den Befehl aus und zeigt darunter die strukturierte Ergebnisansicht. Die Ausgabe wird zusätzlich ins Studio-Terminal gestreamt.",
        wTerm: "Im Terminal öffnen",
        wTermD:
          "Öffnet das Studio-Terminal mit dem Befehl, damit Sie ihn dort ausführen oder bearbeiten.",
      },
      codegenGroup: {
        title: "Generatoren & Artefakt-Katalog",
      },
      configGroup: {
        title: "Umgebungs- & Paket-Explorer",
      },
      coreGroup: {
        title: "Studio-Kern & Architektur",
      },
      dashboard: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für dashboard im SCRIPE-Ökosystem.",
        edgePoll: "Poll-Übergang",
        edgeProbe: "Probe-Übergang",
        edgeStream: "Stream-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für dashboard mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeHealth: "Health-Knoten",
        nodeHub: "Hub-Knoten",
        nodeMetrics: "Metrics-Knoten",
        nodeWorkers: "Workers-Knoten",
        termOutputHealth:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Health]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputTelemetry:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Telemetry]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Dashboard Dokumentation",
      },
      database: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für database im SCRIPE-Ökosystem.",
        edgeMigrate: "Migrate-Übergang",
        edgePlan: "Plan-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für database mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeEf: "Ef-Knoten",
        nodePg: "Pg-Knoten",
        nodeSqlServer: "SqlServer-Knoten",
        nodeUi: "Ui-Knoten",
        termOutputMig:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Mig]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputSeed:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Seed]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Database Dokumentation",
      },
      designGroup: {
        title: "Visuelles Domänen- & Schemadesign",
      },
      docker: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für docker im SCRIPE-Ökosystem.",
        edgeApi: "Api-Übergang",
        edgeDeploy: "Deploy-Übergang",
        edgeOrch: "Orch-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für docker mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeCompose: "Compose-Knoten",
        nodeSocket: "Socket-Knoten",
        nodeStudio: "Studio-Knoten",
        nodeSwarm: "Swarm-Knoten",
        termOutputTopology:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Topology]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputVolumes:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Volumes]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Docker Dokumentation",
      },
      engineApi: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für engineApi im SCRIPE-Ökosystem.",
        edgeBidirectional: "Bidirectional-Übergang",
        edgeHandle: "Handle-Übergang",
        edgeHttp: "Http-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für engineApi mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeClient: "Client-Knoten",
        nodeDispatcher: "Dispatcher-Knoten",
        nodeRest: "Rest-Knoten",
        nodeWs: "Ws-Knoten",
        termOutputRest:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Rest]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputWs:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Ws]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Engine Api Dokumentation",
      },
      enterpriseCrypto: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für enterpriseCrypto im SCRIPE-Ökosystem.",
        edgeEncrypt: "Encrypt-Übergang",
        edgeWrapDek: "WrapDek-Übergang",
        edgeWrapKek: "WrapKek-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für enterpriseCrypto mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeDek: "Dek-Knoten",
        nodeFields: "Fields-Knoten",
        nodeKek: "Kek-Knoten",
        nodeMaster: "Master-Knoten",
        termOutputKeystore:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Keystore]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputRotate:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Rotate]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Enterprise Crypto Dokumentation",
      },
      environment: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für environment im SCRIPE-Ökosystem.",
        edgeDecrypt: "Decrypt-Übergang",
        edgeMerge: "Merge-Übergang",
        edgeValidate: "Validate-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für environment mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeAppSettings: "AppSettings-Knoten",
        nodeEnv: "Env-Knoten",
        nodeSchema: "Schema-Knoten",
        nodeVault: "Vault-Knoten",
        termOutputMask:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Mask]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputMatrix:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Matrix]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Environment Dokumentation",
      },
      generators: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für generators im SCRIPE-Ökosystem.",
        edgeCompile: "Compile-Übergang",
        edgeEmit: "Emit-Übergang",
        edgeSelect: "Select-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für generators mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeArtifacts: "Artifacts-Knoten",
        nodeGenerator: "Generator-Knoten",
        nodeTemplates: "Templates-Knoten",
        nodeWizard: "Wizard-Knoten",
        termOutputCatalog:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Catalog]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputEvolve:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Evolve]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Generators Dokumentation",
      },
      internalsGroup: {
        title: "Engine-Interna & API-Protokoll",
      },
      liveIde: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für liveIde im SCRIPE-Ökosystem.",
        edgePersist: "Persist-Übergang",
        edgeStream: "Stream-Übergang",
        edgeTransform: "Transform-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für liveIde mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeAst: "Ast-Knoten",
        nodeCanvas: "Canvas-Knoten",
        nodeDisk: "Disk-Knoten",
        nodeMonaco: "Monaco-Knoten",
        termOutputDiff:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Diff]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputPreview:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Preview]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Live Ide Dokumentation",
      },
      localization: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für localization im SCRIPE-Ökosystem.",
        edgeSeed: "Seed-Übergang",
        edgeSync: "Sync-Übergang",
        edgeValidate: "Validate-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für localization mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeEditor: "Editor-Knoten",
        nodeEn: "En-Knoten",
        nodeLocales: "Locales-Knoten",
        nodeParity: "Parity-Knoten",
        termOutputEditor:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Editor]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputMatrix:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Matrix]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Localization Dokumentation",
      },
      modules: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für modules im SCRIPE-Ökosystem.",
        edgeDdd: "Ddd-Übergang",
        edgeDispatch: "Dispatch-Übergang",
        edgeImpl: "Impl-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für modules mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeApp: "App-Knoten",
        nodeDomain: "Domain-Knoten",
        nodeInfra: "Infra-Knoten",
        nodeWeb: "Web-Knoten",
        termOutputGraph:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Graph]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputScaff:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Scaff]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Modules Dokumentation",
      },
      monitoring: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für monitoring im SCRIPE-Ökosystem.",
        edgeEmit: "Emit-Übergang",
        edgeExport: "Export-Übergang",
        edgeRender: "Render-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für monitoring mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeCollector: "Collector-Knoten",
        nodeDashboard: "Dashboard-Knoten",
        nodeOtel: "Otel-Knoten",
        nodeService: "Service-Knoten",
        termOutputMetrics:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Metrics]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputTrace:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Trace]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Monitoring Dokumentation",
      },
      opsGroup: {
        title: "Server- & Container-Betrieb",
      },
      overview: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für overview im SCRIPE-Ökosystem.",
        edgeFs: "Fs-Übergang",
        edgeRpc: "Rpc-Übergang",
        edgeWs: "Ws-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für overview mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeEngine: "Engine-Knoten",
        nodeIpc: "Ipc-Knoten",
        nodeMonorepo: "Monorepo-Knoten",
        nodeUi: "Ui-Knoten",
        termOutputBuild:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Build]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputDaemon:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Daemon]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputStart:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Start]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Overview Dokumentation",
      },
      packages: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für packages im SCRIPE-Ökosystem.",
        edgeAudit: "Audit-Übergang",
        edgeResolveDotnet: "ResolveDotnet-Übergang",
        edgeResolveNode: "ResolveNode-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für packages mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeManifest: "Manifest-Knoten",
        nodeNuget: "Nuget-Knoten",
        nodePnpm: "Pnpm-Knoten",
        nodeSbom: "Sbom-Knoten",
        termOutputCve:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Cve]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputDeps:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Deps]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Packages Dokumentation",
      },
      persistGroup: {
        title: "Datenbank- & Multi-DB-Management",
      },
      propBuilder: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für propBuilder im SCRIPE-Ökosystem.",
        edgeEmit: "Emit-Übergang",
        edgeInfer: "Infer-Übergang",
        edgeParse: "Parse-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für propBuilder mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeDsl: "Dsl-Knoten",
        nodeEntity: "Entity-Knoten",
        nodeInput: "Input-Knoten",
        nodeValidators: "Validators-Knoten",
        termOutputBitwise:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Bitwise]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputDsl:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Dsl]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Prop Builder Dokumentation",
      },
      qualityArch: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für qualityArch im SCRIPE-Ökosystem.",
        edgeEnforce: "Enforce-Übergang",
        edgeLint: "Lint-Übergang",
        edgeMap: "Map-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für qualityArch mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeGate: "Gate-Knoten",
        nodeParser: "Parser-Knoten",
        nodeReport: "Report-Knoten",
        nodeRules: "Rules-Knoten",
        termOutputAst:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Ast]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputHeat:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Heat]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Quality Arch Dokumentation",
      },
      qualityGroup: {
        title: "Architektur- & Test-Governance",
      },
      schemaDesigner: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für schemaDesigner im SCRIPE-Ökosystem.",
        edgeAst: "Ast-Übergang",
        edgeCard: "Card-Übergang",
        edgeSync: "Sync-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für schemaDesigner mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeCanvas: "Canvas-Knoten",
        nodeCodegen: "Codegen-Knoten",
        nodeEfCore: "EfCore-Knoten",
        nodeRelations: "Relations-Knoten",
        termOutputDiff:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Diff]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputErd:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Erd]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Schema Designer Dokumentation",
      },
      secGroup: {
        title: "Sicherheit, Mandanten & Sprachen",
      },
      secTenants: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für secTenants im SCRIPE-Ökosystem.",
        edgeAuthorize: "Authorize-Übergang",
        edgeBind: "Bind-Übergang",
        edgeEnforce: "Enforce-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für secTenants mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodePerms: "Perms-Knoten",
        nodeQueryFilter: "QueryFilter-Knoten",
        nodeRoles: "Roles-Knoten",
        nodeTenant: "Tenant-Knoten",
        termOutputIsolation:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Isolation]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputPbac:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Pbac]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Sec Tenants Dokumentation",
      },
      servers: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für servers im SCRIPE-Ökosystem.",
        edgeWatch: "Watch-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für servers mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeApi: "Api-Knoten",
        nodeDocs: "Docs-Knoten",
        nodeSuper: "Super-Knoten",
        nodeWeb: "Web-Knoten",
        termOutputRestart:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Restart]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputSuper:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Super]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Servers Dokumentation",
      },
      termPalette: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für termPalette im SCRIPE-Ökosystem.",
        edgeDispatch: "Dispatch-Übergang",
        edgeSearch: "Search-Übergang",
        edgeTrigger: "Trigger-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für termPalette mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeExec: "Exec-Knoten",
        nodeFuzzy: "Fuzzy-Knoten",
        nodeHotkey: "Hotkey-Knoten",
        nodePalette: "Palette-Knoten",
        termOutputMacro:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Macro]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputPalette:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Palette]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Term Palette Dokumentation",
      },
      terminalGroup: {
        title: "Befehlspalette & Überwachung",
      },
      testing: {
        description:
          "Umfassende Architekturreferenz und Betriebsanleitung für testing im SCRIPE-Ökosystem.",
        edgeE2e: "E2e-Übergang",
        edgeReport: "Report-Übergang",
        edgeUnit: "Unit-Übergang",
        intro:
          "Tiefe Architektureinblicke und Entwicklerhandbuch für testing mit detaillierten Arbeitsabläufen, Parametern und Prüf-Gates.",
        nodeCoverage: "Coverage-Knoten",
        nodePlaywright: "Playwright-Knoten",
        nodeRunner: "Runner-Knoten",
        nodeVitest: "Vitest-Knoten",
        termOutputE2e:
          "SCRIPE Engine: Erfolgreich ausgeführt für [E2e]. Generierte Artefakte ohne Warnungen verifiziert.",
        termOutputRun:
          "SCRIPE Engine: Erfolgreich ausgeführt für [Run]. Generierte Artefakte ohne Warnungen verifiziert.",
        termTitle: "Interaktive CLI- & Terminal-Simulation",
        title: "Testing Dokumentation",
      },
      title: "SCRIPE Studio",
    },
  },
};
