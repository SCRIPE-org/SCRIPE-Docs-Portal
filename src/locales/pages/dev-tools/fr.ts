/**
 * Docs page locale — FR
 * Developer Tools & Studio Documentation
 */
export const fr = {
  devTools: {
    cli: {
      astraflow: {
        ciIntro:
          "Deux portes courantes : faire échouer le pipeline quand la surface des handlers change de façon inattendue, et publier du SARIF pour que les constats apparaissent dans l'analyse de code.",
        ciNote:
          "Le fichier de baseline se trouve dans .scripe/astraflow/baselines/. Commitez-le (ou restaurez-le comme artefact CI) pour que compare ait une référence.",
        dBaseline:
          "Produit un rapport JSON et l'enregistre comme baseline nommée dans .scripe/astraflow/baselines/<name>.json.",
        dBaselines: "Liste les baselines enregistrées.",
        dCompare:
          "Produit un rapport frais et le compare à une baseline enregistrée. Avec --fail-on-change, il devient une porte CI qui sort avec 1 dès qu'un élément est ajouté ou supprimé.",
        dDiff:
          "Compare deux rapports JSON via leurs ensembles section:id et liste ce qui a été ajouté et supprimé.",
        dDoctor:
          "Vérifie le SDK .NET, si la CLI est installée et synchronisée, l'alignement de la famille de paquets, la gestion centralisée des paquets sans versions codées en dur, l'isolation des générateurs (PrivateAssets=all) et les références héritées à MediatR/AutoMapper.",
        dExport:
          "Écrit tous les formats de rapport (json, md, sarif, txt), les deux formats de graphe (mmd, dot), scan.json et validate.json dans un dossier, par défaut reports/astraflow/<timestamp>.",
        dGraph: "Exporte le graphe des handlers et mappings en Mermaid (par défaut) ou DOT.",
        dInspect:
          "Inspecte les handlers, notifications, mappings ou projections. Passez l'un des quatre types et/ou un chemin ; sans type, toutes les sections sont rapportées.",
        dInstall:
          "Restaure les outils locaux à partir du manifeste racine. Si les versions des paquets et de la CLI diffèrent, la commande s’arrête sans recourir à l’outil global.",
        dReport:
          "Génère le rapport AstraFlow complet : handlers, notifications, mappings, projections et constats.",
        dRun: "Exécute n'importe quelle commande brute d'AstraFlow CLI. Tout ce qui suit -- est transmis tel quel à astraflow.",
        dScan:
          "Analyse les fichiers .cs et .csproj à la recherche d'usages de MediatR et AutoMapper migrables vers AstraFlow.",
        dStatus: "Affiche la version installée d'AstraFlow CLI à côté de la version épinglée.",
        dUninstall:
          "Supprime l’outil global en mode autonome uniquement. Le retrait d’un outil du projet nécessite une modification du manifeste soumise à révision.",
        dUpdate:
          "Après la mise à jour des deux manifestes, restaurez les outils du projet et vérifiez scripe astraflow status. Le mode autonome refuse les rétrogradations et le remplacement des versions inconnues.",
        dValidate:
          "Valide les enregistrements et plans de mapping AstraFlow. Le code de sortie vaut 1 uniquement si le chemin n'existe pas ou si une cible .json n'est pas un JSON valide.",
        dVersions: "Liste les versions épinglées de la famille de paquets AstraFlow.",
        description:
          "Installez, appelez et automatisez l'outil dotnet AstraFlow.Cli avec scripe astraflow : inspect, validate, report, diff, graph, scan, baselines, porte de comparaison CI, export groupé et doctor.",
        eAstra: "Toute commande passthrough : le code de sortie d'astraflow est propagé tel quel.",
        eBaseline: "baseline / compare : nom de baseline invalide ou échec du rapport sous-jacent.",
        eBaselineChange: "Instantané enregistré",
        eChangeCompare: "Ajouté / supprimé",
        eCompare:
          "compare --fail-on-change : le rapport diffère de la baseline. Aussi si le nom est invalide ou si le fichier de baseline n'existe pas.",
        eCompareExport: "Lot de preuves",
        eDoctor:
          "doctor : au moins un contrôle est en échec. Les avertissements ne modifient pas le code de sortie.",
        eExport: "export : au moins une entrée d'export a échoué.",
        eInstallBaseline: "Version épinglée",
        eOk: "Succès.",
        eValidate:
          "validate : uniquement si le chemin n'existe pas ou si une cible .json est invalide.",
        fAfter: "Rapport JSON postérieur (obligatoire).",
        fBefore: "Rapport JSON antérieur (obligatoire).",
        fCluster: "Regroupe les nœuds du graphe en clusters par module.",
        fDetail: "Inclut les lignes détaillées dans la sortie d'inspection.",
        fDirection: "Sens de la mise en page : TB (haut en bas) ou LR (gauche à droite).",
        fDry: "Affiche la commande sous-jacente au lieu de l'exécuter.",
        fFail:
          "Sort avec 1 si quelque chose a été ajouté ou supprimé par rapport à la baseline (porte CI).",
        fFormat: "Format du graphe : mermaid ou dot. Défaut d'AstraFlow : mermaid.",
        fJson: "Émet du JSON lisible par machine.",
        fKind:
          "handlers, notifications, mappings ou projections, éventuellement suivi d'un chemin.",
        fName:
          "Nom de la baseline. Lettres, chiffres, point, tiret ou tiret bas (64 max). Défaut : baseline.",
        fNone: "Cette commande n'a aucun paramètre.",
        fOut: "Enregistre la sortie dans ce fichier.",
        fOutDir: "Dossier de sortie. Défaut : reports/astraflow/<timestamp>.",
        fOutputAll: "Format de sortie : json, markdown, sarif ou text. Défaut d'AstraFlow : json.",
        fOutputCompare:
          "Format de sortie : json, markdown ou text. Sans lui, un résumé est affiché.",
        fOutputNoSarif: "Format de sortie : json, markdown ou text. Défaut d'AstraFlow : json.",
        fPath: "Dossier ou fichier à analyser. Défaut : SCRIPE-Backend.",
        fRawArgs: "Arguments bruts transmis à astraflow (obligatoires, après --).",
        fToolVer:
          "Dans le projet, omettez cette option ou indiquez la version fixée. En mode autonome, spécifiez une version stable (X.Y.Z) pour installer ou mettre à jour l’outil.",
        flowIntro:
          "Installez une fois, enregistrez une baseline avant un refactoring, modifiez le code, comparez pour voir exactement quels handlers, notifications, mappings ou projections ont été ajoutés ou supprimés, puis exportez le lot de preuves complet.",
        groupTitle: "AstraFlow",
        hCi: "Recettes CI",
        hExit: "Codes de sortie",
        hFlow: "Workflow recommandé",
        hJson: "Structure du rapport JSON",
        hLifecycle: "Commandes de cycle de vie",
        hMap: "Carte des commandes",
        hPassthrough: "Commandes d'analyse (passthrough)",
        hTerm: "À essayer",
        hTrouble: "Points d'attention et dépannage",
        hWorkflows: "Commandes de workflow SCRIPE",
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
          "Utilisez scripe astraflow pour examiner les gestionnaires, notifications, règles de correspondance et projections de SCRIPE-Backend. À chaque mise à niveau, fixez tous les paquets AstraFlow dans SCRIPE-Backend/Directory.Packages.props et AstraFlow.Cli dans le fichier .config/dotnet-tools.json à la racine du dépôt à la même version stable compatible la plus récente. Exécutez dotnet tool restore à la racine du dépôt pour restaurer l’outil local.",
        intro2:
          "Il existe trois familles de commandes : cycle de vie (install, update, uninstall, status, versions), passthrough (inspect, validate, report, diff, graph, scan, run) et workflows SCRIPE (baseline, baselines, compare, export, doctor). Tout est aussi disponible visuellement dans SCRIPE Studio, sur la page AstraFlow.",
        jsonIntro:
          "Tous les rapports JSON d'AstraFlow CLI ont la même forme, sur laquelle reposent baseline, compare et la vue de résultats de Studio. diff compare les identifiants d'éléments comme des ensembles <section>:<id>.",
        kLifecycle: "Cycle de vie",
        kPassthrough: "Passthrough",
        kWorkflow: "Workflow",
        nBaseline: "baseline",
        nChange: "Modifier le code",
        nCompare: "compare",
        nExport: "export",
        nInstall: "install",
        tDry: "Utilisez --dry-run pour afficher la commande après validation. Consultez les versions du projet avec scripe astraflow versions.",
        tDryTitle: "Prévisualisez avant d'exécuter",
        tIds: "Les identifiants ressemblent à File.cs:42:request-handler. Insérer ou supprimer une ligne au-dessus d'un handler change son identifiant ; diff et compare le signalent donc comme supprimé plus ajouté alors que le handler n'a pas changé. Considérez les petites paires ajout/suppression dans un même fichier comme du bruit et rafraîchissez la baseline après de grosses modifications.",
        tIdsTitle: "Les identifiants d'éléments incluent des numéros de ligne",
        tPath:
          "Les commandes scripe astraflow ciblent SCRIPE-Backend par défaut, alors que l'outil astraflow brut (et scripe astraflow run) cible le répertoire courant. Passez un chemin explicite quand vous appelez run depuis un autre répertoire de travail.",
        tPathTitle: "Les chemins par défaut diffèrent",
        tScan:
          "AstraFlow CLI recherche les jetons IRequestHandler<, IStreamRequestHandler<, INotificationHandler<, IObjectMappingRule et IProjection<. Il n'effectue aucune analyse sémantique : les handlers enregistrés dynamiquement, le code généré ou les jetons dans les commentaires et chaînes ne sont pas interprétés comme tels.",
        tScanTitle: "L'inspection est un scan de texte, pas Roslyn",
        tTime:
          "Sur SCRIPE-Backend/src, un rapport prend environ 6 secondes, graph environ 4 secondes (972 lignes) et scan environ 25 secondes. Restreignez le chemin à un dossier de module pendant l'itération et préférez export ou report en CI aux exécutions répétées de scan.",
        tTimeTitle: "Scans longs sur tout le backend",
        tVal: "validate sort avec 1 uniquement si le chemin cible est absent ou si une cible .json n'est pas un JSON valide. Les constats du rapport ne modifient pas le code de sortie : lisez le tableau findings (ou utilisez SARIF) plutôt que de vous fier au statut de sortie pour contrôler la qualité.",
        tValTitle: "Sémantique du code de sortie de validate",
        termCompare:
          "# 1) Produit un rapport maintenant. 2) Le compare à .scripe/astraflow/baselines/before-refactor.json.\n# Avec --fail-on-change, le code de sortie vaut 1 si quelque chose a été ajouté ou supprimé.\n# Les identifiants contiennent des numéros de ligne : insérer une ligne au-dessus d'un handler apparaît comme supprimé + ajouté.",
        termDoctor:
          "# Sur ce dépôt, tous les contrôles passent sauf un avertissement :\n#   WARN  1 file(s) still reference MediatR or AutoMapper\n# Contrôles : SDK .NET, CLI installée et synchronisée, alignement de la famille de paquets,\n# gestion centralisée des paquets, isolation des générateurs, références héritées à MediatR/AutoMapper.",
        termReport:
          "# Mesuré sur SCRIPE-Backend/src (environ 6 secondes) :\n#   952 handlers, 5 notifications, 6 mappings, 3 projections\n# La sortie est du JSON sauf si -o est donné ; --out l'enregistre dans un fichier.",
        termScan:
          "# Trouve l'usage de MediatR / AutoMapper dans les fichiers .cs et .csproj.\n# Mesuré sur SCRIPE-Backend/src : environ 25 secondes, 1 candidat à la migration.",
        termStatus:
          "# Compare l'outil installé avec la version épinglée dans SCRIPE-Backend/Directory.Packages.props.\n# --json affiche les mêmes données pour les scripts.",
        termTitle: "Session AstraFlow CLI",
        thCode: "Code de sortie",
        thCommand: "Commande",
        thDefault: "Défaut",
        thDesc: "Description",
        thFlag: "Paramètre / Option",
        thKind: "Type",
        thPurpose: "Rôle",
        thType: "Type",
        thWhen: "Quand",
        title: "AstraFlow CLI",
      },
      archIntel: {
        cmdArchCheck: "Commande ArchCheck",
        cmdArchCheckDesc:
          "Analyse le monorepo par rapport aux invariants de frontière de Clean Architecture, vérifiant zéro dépendance interne illégale du Domaine vers les couches externes.",
        cmdBenchmark: "Commande Benchmark",
        cmdBenchmarkDesc:
          "Exécute des micro-benchmarks sur les chemins critiques pour détecter les régressions de mémoire.",
        cmdDocsSync: "Commande DocsSync",
        cmdDocsSyncDesc:
          "Synchronise la documentation markdown et les contrats OpenAPI avec les modèles clients TypeScript et les schémas Zod.",
        cmdGraph: "Commande Graph",
        cmdGraphDesc:
          "Génère un graphe visuel interactif de dépendances de tous les assemblys C# et sous-modules frontend React + Vite.",
        cmdSearch: "Commande Search",
        cmdSearchDesc:
          "Effectue une recherche sémantique basée sur l'AST sur toutes les entités, gestionnaires CQRS et points de terminaison.",
        cmdUnused: "Commande Unused",
        cmdUnusedDesc:
          "Analyse le monorepo pour détecter le code mort, les exports inutilisés, les DTO orphelins et les dépôts de base de données non référencés.",
        description:
          "Référence architecturale et manuel opérationnel complet pour archIntel au sein de l'écosystème SCRIPE.",
        edgeEnforce: "Transition Enforce",
        edgeEvaluate: "Transition Evaluate",
        edgeParse: "Transition Parse",
        intro:
          "Plongée architecturale et guide développeur pour archIntel, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeAst: "Nœud Ast",
        nodeGate: "Nœud Gate",
        nodeMatrix: "Nœud Matrix",
        nodeRules: "Nœud Rules",
        termOutputArch:
          "Moteur SCRIPE : Exécution réussie pour [Arch]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputBench:
          "Moteur SCRIPE : Exécution réussie pour [Bench]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputGraph:
          "Moteur SCRIPE : Exécution réussie pour [Graph]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputUnused:
          "Moteur SCRIPE : Exécution réussie pour [Unused]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Arch Intel",
      },
      buildDevGroup: {
        title: "Serveurs de Build & Développement",
      },
      buildServers: {
        cmdBuild: "Commande Build",
        cmdBuildDesc:
          "Compile les cibles du monorepo (backend .NET 10, frontend React + Vite ou portail de documentation) avec TreatWarningsAsErrors activé.",
        cmdDev: "Commande Dev",
        cmdDevDesc:
          "Lance les serveurs de développement simultanés avec rechargement à chaud (dotnet watch sur :5001, Vite sur :3000, docs sur :3002).",
        cmdStart: "Commande Start",
        cmdStartDesc:
          "Démarre les versions de production des services backend et des applications frontend en mode autonome optimisé pour les conteneurs.",
        description:
          "Référence architecturale et manuel opérationnel complet pour buildServers au sein de l'écosystème SCRIPE.",
        intro:
          "Plongée architecturale et guide développeur pour buildServers, détaillant les flux de travail, les paramètres et les portes de vérification.",
        termOutputBuildBe:
          "Moteur SCRIPE : Exécution réussie pour [BuildBe]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputBuildFe:
          "Moteur SCRIPE : Exécution réussie pour [BuildFe]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputDevAll:
          "Moteur SCRIPE : Exécution réussie pour [DevAll]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputStart:
          "Moteur SCRIPE : Exécution réussie pour [Start]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Build Servers",
      },
      cacheFeat: {
        cmdCacheFlush: "Commande CacheFlush",
        cmdCacheFlushDesc:
          "Vide les clés de cache L2 Redis globales ou par locataire, en préservant les jetons d'authentification et les verrous distribués actifs.",
        cmdCacheStats: "Commande CacheStats",
        cmdCacheStatsDesc:
          "Rapporte la consommation de mémoire Redis en temps réel, les ratios de succès/échec, le nombre de clés et la saturation des connexions.",
        cmdFeatList: "Commande FeatList",
        cmdFeatListDesc:
          "Liste tous les feature flags de la plateforme et des modules avec l'état de déploiement actuel et les remplacements de locataire.",
        cmdFeatToggle: "Commande FeatToggle",
        cmdFeatToggleDesc:
          "Active ou désactive dynamiquement les feature flags avec propagation instantanée via Redis pub/sub sans redémarrage.",
        cmdWebhookTest: "Commande WebhookTest",
        cmdWebhookTestDesc:
          "Envoie une charge utile de webhook synthétique aux points de terminaison de locataire pour tester la signature HMAC et la livraison.",
        description:
          "Référence architecturale et manuel opérationnel complet pour cacheFeat au sein de l'écosystème SCRIPE.",
        edgeCheckL1: "Transition CheckL1",
        edgeCheckRedis: "Transition CheckRedis",
        edgeMissDb: "Transition MissDb",
        intro:
          "Plongée architecturale et guide développeur pour cacheFeat, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeDb: "Nœud Db",
        nodeL1: "Nœud L1",
        nodeQuery: "Nœud Query",
        nodeRedis: "Nœud Redis",
        termOutputFlush:
          "Moteur SCRIPE : Exécution réussie pour [Flush]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputStats:
          "Moteur SCRIPE : Exécution réussie pour [Stats]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputToggle:
          "Moteur SCRIPE : Exécution réussie pour [Toggle]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputWebhook:
          "Moteur SCRIPE : Exécution réussie pour [Webhook]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Cache Feat",
      },
      codeApp: {
        cmdNewCtrl: "Commande NewCtrl",
        cmdNewCtrlDesc:
          "Génère un contrôleur API ASP.NET Core avec verbes REST CRUD, attributs d'autorisation PBAC et routage AstraFlow.",
        cmdNewDto: "Commande NewDto",
        cmdNewDtoDesc:
          "Génère des enregistrements DTO de requête et réponse avec attributs System.Text.Json et garanties d'immuabilité.",
        cmdNewJob: "Commande NewJob",
        cmdNewJobDesc:
          "Émet un worker d'arrière-plan récurrent IAutoRegisteredJob avec planification cron configurable et support de jeton d'annulation.",
        cmdNewMapper: "Commande NewMapper",
        cmdNewMapperDesc:
          "Génère des fonctions de mappage sans allocation convertissant les DTO de base de données en entités de domaine.",
        cmdNewMiddleware: "Commande NewMiddleware",
        cmdNewMiddlewareDesc:
          "Génère un middleware de pipeline ASP.NET Core avec enregistrement automatique de l'injection de dépendances dans Program.cs.",
        cmdNewRepo: "Commande NewRepo",
        cmdNewRepoDesc:
          "Implémente l'interface de dépôt en utilisant EF Core DbSet avec mise en cache des requêtes compilées et filtres de suppression.",
        cmdNewSeeder: "Commande NewSeeder",
        cmdNewSeederDesc:
          "Crée des seeders de base de données pour les données de référence de production ou les échantillons de développement.",
        cmdNewService: "Commande NewService",
        cmdNewServiceDesc:
          "Génère un service d'application de domaine implémentant une orchestration métier propre entre entités et outbox.",
        description:
          "Référence architecturale et manuel opérationnel complet pour codeApp au sein de l'écosystème SCRIPE.",
        edgePersist: "Transition Persist",
        edgeQuery: "Transition Query",
        edgeSend: "Transition Send",
        intro:
          "Plongée architecturale et guide développeur pour codeApp, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeCtrl: "Nœud Ctrl",
        nodeDb: "Nœud Db",
        nodeHandler: "Nœud Handler",
        nodeRepo: "Nœud Repo",
        termOutputCtrl:
          "Moteur SCRIPE : Exécution réussie pour [Ctrl]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputDto:
          "Moteur SCRIPE : Exécution réussie pour [Dto]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputJob:
          "Moteur SCRIPE : Exécution réussie pour [Job]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputRepo:
          "Moteur SCRIPE : Exécution réussie pour [Repo]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Code App",
      },
      codeDomain: {
        cmdEvolveEntity: "Commande EvolveEntity",
        cmdEvolveEntityDesc:
          "Applique des ajouts de propriétés non destructifs ou des transformations de type aux entités de domaine existantes.",
        cmdNewContract: "Commande NewContract",
        cmdNewContractDesc:
          "Définit des contrats d'interface inter-modules dans Core sans introduire de dépendances de projet physiques.",
        cmdNewEnum: "Commande NewEnum",
        cmdNewEnumDesc:
          "Génère des énumérations de domaine fortement typées avec indices entiers explicites et attributs de sérialisation JSON.",
        cmdNewEvent: "Commande NewEvent",
        cmdNewEventDesc:
          "Génère un enregistrement d'événement de domaine AstraFlow avec capture transactionnelle d'outbox et gestionnaire.",
        cmdNewSpec: "Commande NewSpec",
        cmdNewSpecDesc:
          "Crée des filtres de requête Ardalis.Specification réutilisables avec prédicats de recherche, tri multi-colonnes et pagination.",
        cmdNewStateMachine: "Commande NewStateMachine",
        cmdNewStateMachineDesc:
          "Génère une machine à états finis gérant les transitions du cycle de vie de l'entité avec conditions de garde.",
        cmdNewValidator: "Commande NewValidator",
        cmdNewValidatorDesc:
          "Génère des classes de règles FluentValidation appliquant des contraintes métier, limites de chaînes et modes de défaillance.",
        description:
          "Référence architecturale et manuel opérationnel complet pour codeDomain au sein de l'écosystème SCRIPE.",
        edgeCapture: "Transition Capture",
        edgeRaise: "Transition Raise",
        edgeTransition: "Transition Transition",
        intro:
          "Plongée architecturale et guide développeur pour codeDomain, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeEntity: "Nœud Entity",
        nodeEvent: "Nœud Event",
        nodeOutbox: "Nœud Outbox",
        nodeSm: "Nœud Sm",
        termOutputContract:
          "Moteur SCRIPE : Exécution réussie pour [Contract]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputEvent:
          "Moteur SCRIPE : Exécution réussie pour [Event]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputSm:
          "Moteur SCRIPE : Exécution réussie pour [Sm]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputSpec:
          "Moteur SCRIPE : Exécution réussie pour [Spec]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Code Domain",
      },
      codeUi: {
        cmdNewComponent: "Commande NewComponent",
        cmdNewComponentDesc:
          "Génère un composant d'interface utilisateur React conforme aux primitives du système de conception partagé sous @core/ui/*.",
        cmdNewE2e: "Commande NewE2e",
        cmdNewE2eDesc:
          "Génère des tests de parcours de bout en bout Playwright vérifiant les flux utilisateurs critiques sur Chromium, Firefox et WebKit.",
        cmdMobileGen: "Générateurs Flutter BLoC & Écrans (new-bloc, new-screen)",
        cmdMobileGenDesc:
          "Génère des triades SafeBloc et des écrans/widgets Flutter dans SCRIPE-Coach-App.",
        cmdNewHook: "Commande NewHook",
        cmdNewHookDesc:
          "Génère un hook TanStack React Query (useQuery / useMutation) avec invalidation automatique du cache et injection DI.",
        cmdNewPage: "Commande NewPage",
        cmdNewPageDesc:
          "Crée une page de route React + Vite avec gardes de permission PBAC, fil d'Ariane et disposition responsive.",
        cmdNewStorybook: "Commande NewStorybook",
        cmdNewStorybookDesc:
          "Exécute la commande d'entreprise NewStorybook avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdNewZod: "Commande NewZod",
        cmdNewZodDesc:
          "Exécute la commande d'entreprise NewZod avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdNewZustand: "Commande NewZustand",
        cmdNewZustandDesc:
          "Exécute la commande d'entreprise NewZustand avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdSyncApi: "Commande SyncApi",
        cmdSyncApiDesc:
          "Régénère les types TypeScript, les services clients API et les schémas Zod directement depuis le point de terminaison OpenAPI.",
        description:
          "Référence architecturale et manuel opérationnel complet pour codeUi au sein de l'écosystème SCRIPE.",
        edgeGenerate: "Transition Generate",
        edgeRender: "Transition Render",
        edgeValidate: "Transition Validate",
        intro:
          "Plongée architecturale et guide développeur pour codeUi, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeHook: "Nœud Hook",
        nodeSwagger: "Nœud Swagger",
        nodeView: "Nœud View",
        nodeZod: "Nœud Zod",
        termOutputComp:
          "Moteur SCRIPE : Exécution réussie pour [Comp]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputHook:
          "Moteur SCRIPE : Exécution réussie pour [Hook]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputPage:
          "Moteur SCRIPE : Exécution réussie pour [Page]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputSync:
          "Moteur SCRIPE : Exécution réussie pour [Sync]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Code Ui",
      },
      codegenGroup: {
        title: "Génération de Code & Tranches",
      },
      cryptoEnvelope: {
        cmdCryptoAll: "Commande CryptoAll",
        cmdCryptoAllDesc:
          "Exécute la commande d'entreprise CryptoAll avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdCryptoRevoke: "Commande CryptoRevoke",
        cmdCryptoRevokeDesc:
          "Exécute la commande d'entreprise CryptoRevoke avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdCryptoRewrap: "Commande CryptoRewrap",
        cmdCryptoRewrapDesc:
          "Exécute la commande d'entreprise CryptoRewrap avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdCryptoRotate: "Commande CryptoRotate",
        cmdCryptoRotateDesc:
          "Exécute la commande d'entreprise CryptoRotate avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdCryptoStatus: "Commande CryptoStatus",
        cmdCryptoStatusDesc:
          "Exécute la commande d'entreprise CryptoStatus avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdCryptoVerify: "Commande CryptoVerify",
        cmdCryptoVerifyDesc:
          "Exécute la commande d'entreprise CryptoVerify avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        description:
          "Référence architecturale et manuel opérationnel complet pour cryptoEnvelope au sein de l'écosystème SCRIPE.",
        edgeEncrypt: "Transition Encrypt",
        edgePersist: "Transition Persist",
        edgeWrap: "Transition Wrap",
        intro:
          "Plongée architecturale et guide développeur pour cryptoEnvelope, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeCipher: "Nœud Cipher",
        nodeData: "Nœud Data",
        nodeDek: "Nœud Dek",
        nodeKek: "Nœud Kek",
        termOutputRewrap:
          "Moteur SCRIPE : Exécution réussie pour [Rewrap]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputRotate:
          "Moteur SCRIPE : Exécution réussie pour [Rotate]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputStatus:
          "Moteur SCRIPE : Exécution réussie pour [Status]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputVerify:
          "Moteur SCRIPE : Exécution réussie pour [Verify]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Crypto Envelope",
      },
      dbGroup: {
        title: "Cycle de Vie Base de Données & Multi-BD",
      },
      dbMigrations: {
        cmdAddMigration: "Commande AddMigration",
        cmdAddMigrationDesc:
          "Exécute la commande d'entreprise AddMigration avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdDiff: "Commande Diff",
        cmdDiffDesc:
          "Exécute la commande d'entreprise Diff avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdRls: "scripe db rls",
        cmdRlsDesc:
          "Inspecte, applique, vérifie et provisionne les politiques RLS multi-bases et les rôles d'exécution à privilèges minimaux (scripe_app / scripe_migrator) sur SQL Server, PostgreSQL et Oracle.",
        cmdRemoveMigration: "Commande RemoveMigration",
        cmdRemoveMigrationDesc:
          "Exécute la commande d'entreprise RemoveMigration avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdReset: "Commande Reset",
        cmdResetDesc:
          "Exécute la commande d'entreprise Reset avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdStatus: "Commande Status",
        cmdStatusDesc:
          "Exécute la commande d'entreprise Status avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdUpdate: "Commande Update",
        cmdUpdateDesc:
          "Exécute la commande d'entreprise Update avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        description:
          "Référence architecturale et manuel opérationnel complet pour dbMigrations au sein de l'écosystème SCRIPE.",
        edgeOra: "Transition Ora",
        edgePg: "Transition Pg",
        edgeSql: "Transition Sql",
        intro:
          "Plongée architecturale et guide développeur pour dbMigrations, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeModel: "Nœud Model",
        nodeOra: "Nœud Ora",
        nodePg: "Nœud Pg",
        nodeSql: "Nœud Sql",
        termOutputAdd:
          "Moteur SCRIPE : Exécution réussie pour [Add]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputDiff:
          "Moteur SCRIPE : Exécution réussie pour [Diff]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputStatus:
          "Moteur SCRIPE : Exécution réussie pour [Status]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputUpd:
          "Moteur SCRIPE : Exécution réussie pour [Upd]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Db Migrations",
      },
      dbOps: {
        cmdAudit: "Commande Audit",
        cmdAuditDesc:
          "Exécute la commande d'entreprise Audit avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdBackup: "Commande Backup",
        cmdBackupDesc:
          "Exécute la commande d'entreprise Backup avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdManageBackups: "Commande ManageBackups",
        cmdManageBackupsDesc:
          "Exécute la commande d'entreprise ManageBackups avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdOutbox: "Commande Outbox",
        cmdOutboxDesc:
          "Exécute la commande d'entreprise Outbox avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdSeed: "Commande Seed",
        cmdSeedDesc:
          "Exécute la commande d'entreprise Seed avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        description:
          "Référence architecturale et manuel opérationnel complet pour dbOps au sein de l'écosystème SCRIPE.",
        edgeAtomic: "Transition Atomic",
        edgePoll: "Transition Poll",
        edgePublish: "Transition Publish",
        intro:
          "Plongée architecturale et guide développeur pour dbOps, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeBus: "Nœud Bus",
        nodeDispatcher: "Nœud Dispatcher",
        nodeMutation: "Nœud Mutation",
        nodeOutbox: "Nœud Outbox",
        termOutputBackup:
          "Moteur SCRIPE : Exécution réussie pour [Backup]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputOutbox:
          "Moteur SCRIPE : Exécution réussie pour [Outbox]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputRestore:
          "Moteur SCRIPE : Exécution réussie pour [Restore]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputSeed:
          "Moteur SCRIPE : Exécution réussie pour [Seed]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Db Ops",
      },
      diagGroup: {
        title: "Diagnostics de Plateforme & Intel",
      },
      dockerCompose: {
        cmdDockerBuild: "Commande DockerBuild",
        cmdDockerBuildDesc:
          "Exécute la commande d'entreprise DockerBuild avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdDockerDown: "Commande DockerDown",
        cmdDockerDownDesc:
          "Exécute la commande d'entreprise DockerDown avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdDockerLogs: "Commande DockerLogs",
        cmdDockerLogsDesc:
          "Exécute la commande d'entreprise DockerLogs avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdDockerStatus: "Commande DockerStatus",
        cmdDockerStatusDesc:
          "Exécute la commande d'entreprise DockerStatus avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdDockerUp: "Commande DockerUp",
        cmdDockerUpDesc:
          "Exécute la commande d'entreprise DockerUp avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdPublish: "Commande Publish",
        cmdPublishDesc:
          "Exécute la commande d'entreprise Publish avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        description:
          "Référence architecturale et manuel opérationnel complet pour dockerCompose au sein de l'écosystème SCRIPE.",
        edgeDeps: "Transition Deps",
        edgeOrch: "Transition Orch",
        edgeUpstream: "Transition Upstream",
        intro:
          "Plongée architecturale et guide développeur pour dockerCompose, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeApi: "Nœud Api",
        nodeCompose: "Nœud Compose",
        nodeInfra: "Nœud Infra",
        nodeWeb: "Nœud Web",
        termOutputBuild:
          "Moteur SCRIPE : Exécution réussie pour [Build]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputPublish:
          "Moteur SCRIPE : Exécution réussie pour [Publish]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputStatus:
          "Moteur SCRIPE : Exécution réussie pour [Status]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputUp:
          "Moteur SCRIPE : Exécution réussie pour [Up]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Docker Compose",
      },
      dockerGroup: {
        title: "Docker & Opérations Conteneurs",
      },
      envConfig: {
        cmdConfigGet: "Commande ConfigGet",
        cmdConfigGetDesc:
          "Exécute la commande d'entreprise ConfigGet avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdConfigReset: "Commande ConfigReset",
        cmdConfigResetDesc:
          "Exécute la commande d'entreprise ConfigReset avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdConfigSet: "Commande ConfigSet",
        cmdConfigSetDesc:
          "Exécute la commande d'entreprise ConfigSet avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdConfigShow: "Commande ConfigShow",
        cmdConfigShowDesc:
          "Exécute la commande d'entreprise ConfigShow avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdEnvGen: "Commande EnvGen",
        cmdEnvGenDesc:
          "Exécute la commande d'entreprise EnvGen avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdEnvInit: "Commande EnvInit",
        cmdEnvInitDesc:
          "Exécute la commande d'entreprise EnvInit avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdEnvValidate: "Commande EnvValidate",
        cmdEnvValidateDesc:
          "Exécute la commande d'entreprise EnvValidate avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        description:
          "Référence architecturale et manuel opérationnel complet pour envConfig au sein de l'écosystème SCRIPE.",
        edgeInject: "Transition Inject",
        edgeMerge: "Transition Merge",
        edgeSchema: "Transition Schema",
        intro:
          "Plongée architecturale et guide développeur pour envConfig, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeAppSettings: "Nœud AppSettings",
        nodeEnv: "Nœud Env",
        nodeRuntime: "Nœud Runtime",
        nodeValidator: "Nœud Validator",
        termOutputInit:
          "Moteur SCRIPE : Exécution réussie pour [Init]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputSet:
          "Moteur SCRIPE : Exécution réussie pour [Set]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputShow:
          "Moteur SCRIPE : Exécution réussie pour [Show]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputValidate:
          "Moteur SCRIPE : Exécution réussie pour [Validate]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Env Config",
      },
      envGroup: {
        title: "Environnement & Configuration",
      },
      locEngine: {
        cmdLocaleAdd: "Commande LocaleAdd",
        cmdLocaleAddDesc:
          "Exécute la commande d'entreprise LocaleAdd avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdLocaleExport: "Commande LocaleExport",
        cmdLocaleExportDesc:
          "Exécute la commande d'entreprise LocaleExport avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdLocaleFixUndef: "Commande LocaleFixUndef",
        cmdLocaleFixUndefDesc:
          "Exécute la commande d'entreprise LocaleFixUndef avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdLocaleStats: "Commande LocaleStats",
        cmdLocaleStatsDesc:
          "Exécute la commande d'entreprise LocaleStats avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdLocaleSync: "Commande LocaleSync",
        cmdLocaleSyncDesc:
          "Exécute la commande d'entreprise LocaleSync avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdValidateLocales: "Commande ValidateLocales",
        cmdValidateLocalesDesc:
          "Exécute la commande d'entreprise ValidateLocales avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        description:
          "Référence architecturale et manuel opérationnel complet pour locEngine au sein de l'écosystème SCRIPE.",
        edgeBackfill: "Transition Backfill",
        edgeCompare: "Transition Compare",
        edgeExtract: "Transition Extract",
        intro:
          "Plongée architecturale et guide développeur pour locEngine, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeAst: "Nœud Ast",
        nodeEn: "Nœud En",
        nodeMatrix: "Nœud Matrix",
        nodeSync: "Nœud Sync",
        termOutputFix:
          "Moteur SCRIPE : Exécution réussie pour [Fix]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputStats:
          "Moteur SCRIPE : Exécution réussie pour [Stats]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputSync:
          "Moteur SCRIPE : Exécution réussie pour [Sync]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputValidate:
          "Moteur SCRIPE : Exécution réussie pour [Validate]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Loc Engine",
      },
      localesGroup: {
        title: "Moteur de Localisation",
      },
      packagesEnv: {
        cmdAddPkg: "Commande AddPkg",
        cmdAddPkgDesc:
          "Exécute la commande d'entreprise AddPkg avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdClean: "Commande Clean",
        cmdCleanDesc:
          "Exécute la commande d'entreprise Clean avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdOutdated: "Commande Outdated",
        cmdOutdatedDesc:
          "Exécute la commande d'entreprise Outdated avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdRestore: "Commande Restore",
        cmdRestoreDesc:
          "Exécute la commande d'entreprise Restore avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        description:
          "Référence architecturale et manuel opérationnel complet pour packagesEnv au sein de l'écosystème SCRIPE.",
        edgeCache: "Transition Cache",
        edgeRestoreBe: "Transition RestoreBe",
        edgeRestoreFe: "Transition RestoreFe",
        intro:
          "Plongée architecturale et guide développeur pour packagesEnv, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeCache: "Nœud Cache",
        nodeNuget: "Nœud Nuget",
        nodePnpm: "Nœud Pnpm",
        nodeRoot: "Nœud Root",
        termOutputAdd:
          "Moteur SCRIPE : Exécution réussie pour [Add]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputClean:
          "Moteur SCRIPE : Exécution réussie pour [Clean]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputOutdated:
          "Moteur SCRIPE : Exécution réussie pour [Outdated]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputRestore:
          "Moteur SCRIPE : Exécution réussie pour [Restore]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Packages Env",
      },
      platDiag: {
        cmdDoctor: "Commande Doctor",
        cmdDoctorDesc:
          "Exécute la commande d'entreprise Doctor avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdHealth: "Commande Health",
        cmdHealthDesc:
          "Exécute la commande d'entreprise Health avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdInfo: "Commande Info",
        cmdInfoDesc:
          "Exécute la commande d'entreprise Info avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdList: "Commande List",
        cmdListDesc:
          "Exécute la commande d'entreprise List avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdLogs: "Commande Logs",
        cmdLogsDesc:
          "Exécute la commande d'entreprise Logs avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdTheme: "Commande Theme",
        cmdThemeDesc:
          "Exécute la commande d'entreprise Theme avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdTrace: "Commande Trace",
        cmdTraceDesc:
          "Exécute la commande d'entreprise Trace avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdUndo: "Commande Undo",
        cmdUndoDesc:
          "Exécute la commande d'entreprise Undo avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        description:
          "Référence architecturale et manuel opérationnel complet pour platDiag au sein de l'écosystème SCRIPE.",
        edgeCheckDb: "Transition CheckDb",
        edgeCheckTools: "Transition CheckTools",
        edgeVerify: "Transition Verify",
        intro:
          "Plongée architecturale et guide développeur pour platDiag, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeDb: "Nœud Db",
        nodeProbe: "Nœud Probe",
        nodeReady: "Nœud Ready",
        nodeToolchain: "Nœud Toolchain",
        termOutputDoctor:
          "Moteur SCRIPE : Exécution réussie pour [Doctor]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputHealth:
          "Moteur SCRIPE : Exécution réussie pour [Health]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputInfo:
          "Moteur SCRIPE : Exécution réussie pour [Info]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputUndo:
          "Moteur SCRIPE : Exécution réussie pour [Undo]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Plat Diag",
      },
      qualityCheck: {
        cmdAnalyze: "Commande Analyze",
        cmdAnalyzeDesc:
          "Exécute les analyseurs de paquets Webpack et Vite pour visualiser la taille des fragments JavaScript.",
        cmdCheck: "Commande Check",
        cmdCheckDesc:
          "La porte de qualité universelle : exécute le linting, le formatage, le build backend et frontend, les tests et l'audit de locales.",
        cmdFormat: "Commande Format",
        cmdFormatDesc:
          "Formate tout le code source (.cs, .ts, .tsx, .json, .md) selon les règles de style du dépôt.",
        cmdLint: "Commande Lint",
        cmdLintDesc:
          "Exécute Oxlint (TypeScript) et Roslynator (C#) sur le code TypeScript frontend pour appliquer l'accessibilité et les modèles React modernes.",
        description:
          "Référence architecturale et manuel opérationnel complet pour qualityCheck au sein de l'écosystème SCRIPE.",
        intro:
          "Plongée architecturale et guide développeur pour qualityCheck, détaillant les flux de travail, les paramètres et les portes de vérification.",
        termOutputAnalyze:
          "Moteur SCRIPE : Exécution réussie pour [Analyze]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputCheck:
          "Moteur SCRIPE : Exécution réussie pour [Check]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputFormat:
          "Moteur SCRIPE : Exécution réussie pour [Format]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputLint:
          "Moteur SCRIPE : Exécution réussie pour [Lint]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Quality Check",
      },
      qualityGroup: {
        title: "Portes de Qualité & Tests",
      },
      qualityTests: {
        cmdE2e: "Commande E2e",
        cmdE2eDesc:
          "Exécute la commande d'entreprise E2e avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdStorybook: "Commande Storybook",
        cmdStorybookDesc:
          "Exécute la commande d'entreprise Storybook avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdTest: "Commande Test",
        cmdTestDesc:
          "Exécute la commande d'entreprise Test avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        description:
          "Référence architecturale et manuel opérationnel complet pour qualityTests au sein de l'écosystème SCRIPE.",
        intro:
          "Plongée architecturale et guide développeur pour qualityTests, détaillant les flux de travail, les paramètres et les portes de vérification.",
        termOutputE2e:
          "Moteur SCRIPE : Exécution réussie pour [E2e]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputSb:
          "Moteur SCRIPE : Exécution réussie pour [Sb]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputTestAll:
          "Moteur SCRIPE : Exécution réussie pour [TestAll]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputTestBe:
          "Moteur SCRIPE : Exécution réussie pour [TestBe]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Quality Tests",
      },
      scaffBlueprint: {
        cmdInit: "Commande Init",
        cmdInitDesc:
          "Exécute la commande d'entreprise Init avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdRebrand: "Commande Rebrand",
        cmdRebrandDesc:
          "Exécute la commande d'entreprise Rebrand avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdValidate: "Commande Validate",
        cmdValidateDesc:
          "Exécute la commande d'entreprise Validate avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdVerify: "Commande Verify",
        cmdVerifyDesc:
          "Exécute la commande d'entreprise Verify avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        description:
          "Référence architecturale et manuel opérationnel complet pour scaffBlueprint au sein de l'écosystème SCRIPE.",
        edgeCompile: "Transition Compile",
        edgeEmit: "Transition Emit",
        edgeValidate: "Transition Validate",
        intro:
          "Plongée architecturale et guide développeur pour scaffBlueprint, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeAst: "Nœud Ast",
        nodeBp: "Nœud Bp",
        nodeDisk: "Nœud Disk",
        nodeSchema: "Nœud Schema",
        termOutputInit:
          "Moteur SCRIPE : Exécution réussie pour [Init]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputRebrand:
          "Moteur SCRIPE : Exécution réussie pour [Rebrand]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputVal:
          "Moteur SCRIPE : Exécution réussie pour [Val]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputVerify:
          "Moteur SCRIPE : Exécution réussie pour [Verify]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Scaff Blueprint",
      },
      scaffModule: {
        cmdAddBgService: "Commande AddBgService",
        cmdAddBgServiceDesc:
          "Ajoute un service d'arrière-plan de nettoyage IAutoRegisteredJob à un module existant.",
        cmdNewFeature: "Commande NewFeature",
        cmdNewFeatureDesc:
          "Échafaude une tranche CRUD verticale complète : Entité, Répertoire, gestionnaires AstraFlow CQRS, Contrôleur et Vue React + Vite.",
        cmdNewModule: "Commande NewModule",
        cmdNewModuleDesc:
          "Génère un module Clean Architecture complet : Domaine, Application, Infrastructure, WebAPI et sous-module React + Vite.",
        cmdRemoveBgService: "Commande RemoveBgService",
        cmdRemoveBgServiceDesc:
          "Supprime en toute sécurité le service d'arrière-plan et délie ses enregistrements DI du module.",
        cmdRemoveFeature: "Commande RemoveFeature",
        cmdRemoveFeatureDesc:
          "Supprime en toute sécurité une entité et ses gestionnaires, dépôt, contrôleur et vue frontend associés.",
        cmdRemoveModule: "Commande RemoveModule",
        cmdRemoveModuleDesc:
          "Supprime les répertoires de modules et détache en toute sécurité les références de projet de .slnx, de l'API et du conteneur DI.",
        cmdScaffoldFull: "Commande ScaffoldFull",
        cmdScaffoldFullDesc:
          "Échafaude un module d'entreprise complet avec entités, seeders, tâches de fond, webhooks et tests.",
        description:
          "Référence architecturale et manuel opérationnel complet pour scaffModule au sein de l'écosystème SCRIPE.",
        edgeDdd: "Transition Ddd",
        edgeMvvm: "Transition Mvvm",
        edgeWire: "Transition Wire",
        intro:
          "Plongée architecturale et guide développeur pour scaffModule, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeBackend: "Nœud Backend",
        nodeCli: "Nœud Cli",
        nodeDi: "Nœud Di",
        nodeFrontend: "Nœud Frontend",
        termOutputDry:
          "Moteur SCRIPE : Exécution réussie pour [Dry]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputFeat:
          "Moteur SCRIPE : Exécution réussie pour [Feat]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputFull:
          "Moteur SCRIPE : Exécution réussie pour [Full]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputRemove:
          "Moteur SCRIPE : Exécution réussie pour [Remove]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Scaff Module",
      },
      scaffoldingGroup: {
        title: "Échafaudage & Architecture",
      },
      secAudit: {
        cmdAudit: "Commande Audit",
        cmdAuditDesc:
          "Exécute la commande d'entreprise Audit avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdCors: "Commande Cors",
        cmdCorsDesc:
          "Exécute la commande d'entreprise Cors avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdLicense: "Commande License",
        cmdLicenseDesc:
          "Exécute la commande d'entreprise License avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdPermAudit: "Commande PermAudit",
        cmdPermAuditDesc:
          "Exécute la commande d'entreprise PermAudit avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdSecretScan: "Commande SecretScan",
        cmdSecretScanDesc:
          "Exécute la commande d'entreprise SecretScan avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdSecretsGen: "Commande SecretsGen",
        cmdSecretsGenDesc:
          "Exécute la commande d'entreprise SecretsGen avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        description:
          "Référence architecturale et manuel opérationnel complet pour secAudit au sein de l'écosystème SCRIPE.",
        edgeDepScan: "Transition DepScan",
        edgeScan: "Transition Scan",
        edgeValidate: "Transition Validate",
        intro:
          "Plongée architecturale et guide développeur pour secAudit, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeAst: "Nœud Ast",
        nodeGate: "Nœud Gate",
        nodeSource: "Nœud Source",
        nodeTrivy: "Nœud Trivy",
        termOutputAudit:
          "Moteur SCRIPE : Exécution réussie pour [Audit]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputPerm:
          "Moteur SCRIPE : Exécution réussie pour [Perm]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputScan:
          "Moteur SCRIPE : Exécution réussie pour [Scan]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputSecrets:
          "Moteur SCRIPE : Exécution réussie pour [Secrets]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Sec Audit",
      },
      secGroup: {
        title: "Chiffrement d'Entreprise & Sécurité",
      },
      tenantMgmt: {
        cmdTenantClone: "Commande TenantClone",
        cmdTenantCloneDesc:
          "Exécute la commande d'entreprise TenantClone avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdTenantExport: "Commande TenantExport",
        cmdTenantExportDesc:
          "Exécute la commande d'entreprise TenantExport avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdTenantList: "Commande TenantList",
        cmdTenantListDesc:
          "Exécute la commande d'entreprise TenantList avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        cmdTenantVerify: "Commande TenantVerify",
        cmdTenantVerifyDesc:
          "Exécute la commande d'entreprise TenantVerify avec des paramètres typés, des contrôles de sécurité et un aperçu.",
        description:
          "Référence architecturale et manuel opérationnel complet pour tenantMgmt au sein de l'écosystème SCRIPE.",
        edgeIsolate: "Transition Isolate",
        edgeResolve: "Transition Resolve",
        edgeScope: "Transition Scope",
        intro:
          "Plongée architecturale et guide développeur pour tenantMgmt, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeDb: "Nœud Db",
        nodeFilter: "Nœud Filter",
        nodeGate: "Nœud Gate",
        nodeReq: "Nœud Req",
        termOutputClone:
          "Moteur SCRIPE : Exécution réussie pour [Clone]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputExport:
          "Moteur SCRIPE : Exécution réussie pour [Export]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputList:
          "Moteur SCRIPE : Exécution réussie pour [List]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputVerify:
          "Moteur SCRIPE : Exécution réussie pour [Verify]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Tenant Mgmt",
      },
      tenantsGroup: {
        title: "Multi-Tenant & Performance",
      },
      title: "Outils CLI",
    },
    studio: {
      catalog: {
        title: "Synchronisation du Catalogue",
        description:
          "Réconciliation visuelle (/catalog) des permissions, rôles, fonctionnalités, éditions, espaces et menus avec la base de données.",
        intro:
          "La page Catalog Sync (/catalog) expose `scripe catalog discover`, `diff` et `sync` pour détecter les éléments manquants, modifiés, renommés ou orphelins.",
        nDiscover: "Découverte Code",
        nDiff: "Diff Base",
        nReview: "Filtre Domaine",
        nSync: "Synchronisation",
        eCompare: "Analyser",
        eFilter: "Classer",
        eApply: "Appliquer",
        hControls: "Contrôles de Page",
        thControl: "Contrôle",
        thBehavior: "Comportement",
        cEnv: "Sélecteur d'Environnement",
        cEnvD: "Bascule entre development, local et production.",
        cDomains: "Onglets de Domaine",
        cDomainsD:
          "Inspecte Permissions, Roles, Features, Editions, Workspaces, Menus et santé du tenant interne.",
        cFilter: "Filtre de Dérive",
        cFilterD: "Filtre par all, missing, modified, renamed ou orphaned.",
        cPrune: "Garde Suppression Orphelins",
        cPruneD: "Protégé par une boîte de confirmation critique en production.",
        cDryRun: "Simulation & Sync",
        cDryRunD: "Prévisualise les modifications avant écriture en base.",
        hApi: "API Moteur",
        thMethod: "Méthode",
        thPath: "Point d'accès",
        aDiscover: "Découvre les définitions de catalogue dans le code.",
        aDiff: "Calcule les écarts entre le code et la base de données.",
        aSync: "Exécute `scripe catalog sync` avec `--prune-orphans` et `--dry-run`.",
        warnTitle: "Sécurité Production",
        warnBody:
          "La suppression des orphelins en production exige une confirmation explicite et `--confirm`.",
      },
      crypto: {
        title: "Studio Cryptographie",
        description:
          "Suivi du keyring, état Magic Frame v2, rotation de clés et ré-emballage sans interruption (/crypto).",
        intro:
          "La page Cryptographie (/crypto) affiche l'état du keyring (`AES-256-GCM + HKDF-SHA256`), les versions actives et les actions de rotation/rewrap.",
        nKeyring: "Keyring",
        nRotate: "Rotation",
        nRewrap: "Rewrap par Lots",
        nVerify: "Vérification",
        eRotate: "Rotation",
        eRewrap: "Ré-chiffrer",
        eVerify: "Vérifier",
        hSurface: "Surface de Page",
        thControl: "Composant",
        thBehavior: "Comportement",
        sMetrics: "Cartes Résumé",
        sMetricsD:
          "Affiche l'ID de clé active, `Magic Frame v2`, le nombre d'enregistrements et le fournisseur BD.",
        sKeyring: "KeyringTable",
        sKeyringD: "Liste chaque version, statut, algorithme et empreinte masquée.",
        sRotate: "Rotation Clé Plateforme",
        sRotateD: "Exécute `scripe crypto rotate --platform`.",
        sRewrap: "RewrapJobMonitor",
        sRewrapD: "Exécute `scripe crypto rewrap --batch 500` sans interruption.",
        noteTitle: "Aucune Exposition en Clair",
        noteBody: "Les clés sont toujours masquées (`materialMasked`) dans les réponses API.",
      },
      documentation: {
        title: "Centre de Documentation",
        description:
          "Parcourez, recherchez, notez, validez et exportez la documentation SCRIPE dans les 7 langues (/documentation).",
        intro:
          "Le centre (/documentation) intègre `scripe docs` dans Studio : statistiques, score de santé (0–100), pages obsolètes, arborescence Markdown et recherche plein texte.",
        nPortal: "Source Portail TS",
        nSync: "Docs Sync",
        nHealth: "Score Santé",
        nExport: "Livre / PDF / DOCX",
        eCompile: "Générer",
        eScore: "Auditer",
        eBundle: "Exporter",
        hTabs: "Onglets & Flux",
        thControl: "Contrôle",
        thBehavior: "Comportement",
        tOverview: "Vue d'ensemble",
        tOverviewD: "Affiche le nombre de pages, mots, score moyen et synchronisation des langues.",
        tHealth: "Santé & Obsolescence",
        tHealthD: "Classe les pages de 0 à 100 avec suggestions et signale les pages anciennes.",
        tBrowser: "Arborescence & Lecteur Markdown",
        tBrowserD: "Explorateur de fichiers avec coloration syntaxique GFM.",
        tSearch: "Recherche Plein Texte",
        tSearchD: "Recherche dans les fichiers Markdown avec numéro de ligne et extrait.",
        tActions: "Actions Moteur Docs",
        tActionsD: "Lance `docs sync`, `validate`, `coverage`, `diff`, `export` et `ci`.",
        hApi: "API Moteur",
        thMethod: "Méthode",
        thPath: "Point d'accès",
        aRead: "Lit l'arborescence, les fichiers, les statistiques et la recherche.",
        aAudit: "Vérifie la couverture, l'obsolescence, la santé et la parité 7 langues.",
        aSync: "Ingère les métadonnées dans Studio SQLite (`docs_pages`).",
        aActions: "Exécute les commandes CLI de documentation avec streaming terminal.",
        tipTitle: "Source Unique de Vérité",
        tipBody: "Éditez dans `SCRIPE-Docs-Portal` puis lancez `scripe docs sync --lang all`.",
      },
      themes: {
        title: "Laboratoire de Thèmes (20)",
        description:
          "Vitrine interactive et sélecteur des 20 directions visuelles SCRIPE CLI & Studio (/themes).",
        intro:
          "Theme Lab (/themes) présente les 20 thèmes SCRIPE avec bannières ASCII et palettes, enregistrés via `scripe theme set`.",
        nCatalog: "20 Thèmes",
        nPreview: "Aperçu Direct",
        nPersist: "scripe.config.json",
        eSelect: "Choisir",
        eApply: "Persister",
        hCategories: "Catégories de Thèmes",
        thCategory: "Catégorie",
        thDetails: "Directions Incluses",
        cFlagship: "Flagship",
        cFlagshipD: "Inclut `tri-material` basé sur Signal Lime (#C6FF00) et Graphite Slate.",
        cEnterprise: "Enterprise",
        cEnterpriseD: "Palettes haute lisibilité comme `titanium-cyber`.",
        cCyber: "Cyber",
        cCyberD: "Palettes néon comme `hyper-neon`.",
        cSports: "Sports",
        cSportsD: "Palettes dédiées à Football Academy OS.",
        cMinimal: "Minimal",
        cMinimalD: "Palettes sobres pour les longues sessions de débogage.",
        noteTitle: "Configuration Partagée",
        noteBody: "La sélection met à jour `scripe.config.json` pour la CLI et Studio.",
      },
      astraflow: {
        aBaseline: "Enregistrer une baseline.",
        aBaselineGet: "Récupérer une baseline par nom (JSON).",
        aBaselines: "Lister les baselines enregistrées.",
        aCommands: "Catalogue des commandes disponibles utilisé pour construire les formulaires.",
        aCompare: "Comparer le code actuel à une baseline.",
        aDoctor: "Exécuter les contrôles doctor.",
        aExport: "Écrire le lot d'export.",
        aInstall: "Restaurer les outils du manifeste du projet.",
        aPreview: "Prévisualiser la ligne CLI exacte sans l'exécuter.",
        aRun: "Exécuter une commande ; la sortie est diffusée dans le terminal de Studio.",
        aStatus: "Version installée vs épinglée d'AstraFlow CLI.",
        aUninstall:
          "Supprime l’outil global en mode autonome uniquement. Le retrait d’un outil du projet nécessite une modification du manifeste soumise à révision.",
        aUpdate: "Restaurer les outils du projet après modification des deux manifestes.",
        apiIntro:
          "La page Studio dialogue avec le moteur Studio via des points d'accès authentifiés sous /api. Ils encapsulent les mêmes fonctions de la CLI, vous pouvez donc aussi les scripter.",
        bCompare: "Comparer maintenant",
        bCompareD:
          "Produit un rapport du code actuel et le compare à la baseline sélectionnée, en listant ce qui a été ajouté et supprimé.",
        bDownload: "Télécharger le JSON",
        bDownloadD: "Télécharge le rapport de baseline stocké en fichier JSON.",
        bIntro:
          "L'onglet Baselines est l'interface visuelle de baseline, baselines et compare. Les baselines sont stockées dans .scripe/astraflow/baselines.",
        bList: "Liste",
        bListD: "Affiche chaque baseline enregistrée.",
        bNote:
          "Comme les identifiants contiennent des numéros de ligne, une seule ligne insérée peut apparaître comme une entrée supprimée et une ajoutée. Enregistrez une nouvelle baseline après de grosses modifications.",
        bSave: "Enregistrer",
        bSaveD:
          "Enregistre une nouvelle baseline du code actuel sous le nom choisi (lettres, chiffres, point, tiret, tiret bas ; 64 max).",
        dChecks: "Contrôles effectués",
        dChecksD:
          "SDK .NET ; CLI installée et synchronisée ; alignement de la famille de paquets ; gestion centralisée des paquets sans versions codées en dur ; isolation des générateurs (PrivateAssets=all) ; références héritées à MediatR/AutoMapper.",
        dIntro:
          "L'onglet Doctor exécute les mêmes contrôles que scripe astraflow doctor et liste chacun comme pass, warn ou fail. Lorsqu'une réparation automatique existe, le contrôle propose Run fix.",
        dReal:
          "Sur ce dépôt, tous les contrôles passent sauf un avertissement : 1 file(s) still reference MediatR or AutoMapper.",
        description:
          "Visite de la page AstraFlow dans SCRIPE Studio : onglets Workbench, visionneuse Graph, Baselines et Doctor, ainsi que l'API du moteur qui les alimente.",
        eTab: "Onglet",
        flowTitle: "Structure de la page",
        gCap: "Plafond d'éléments par section",
        gCapD:
          "Choisissez 100, 250, 500 ou 1000 éléments par section pour garder les grands graphes fluides.",
        gDownloads: "Téléchargements",
        gDownloadsD:
          "SVG, PNG, Mermaid (filtré sur ce qui est affiché), le .mmd complet, DOT et un bouton de copie.",
        gGen: "Générer",
        gGenD:
          "Entrées : chemin, direction (TB ou LR) et cluster. Exécute la commande graph et charge le résultat dans la visionneuse.",
        gIntro:
          "L'onglet Graph génère le graphe des handlers et mappings et l'affiche dans une visionneuse interactive qui suit le thème actif de Studio. Sur SCRIPE-Backend/src, le graphe fait environ 972 lignes ; la visionneuse peut donc plafonner le nombre d'éléments dessinés par section.",
        gNav: "Zoom, déplacement, ajustement, plein écran",
        gNavD:
          "Naviguez dans les grands graphes avec zoom, déplacement, bouton d'ajustement et mode plein écran.",
        gTheme: "Visionneuse adaptée au thème",
        gThemeD:
          "Les couleurs suivent le thème actif de Studio, le clair comme le sombre restent lisibles.",
        gToggles: "Bascules de section",
        gTogglesD: "Affiche ou masque chaque section du graphe indépendamment.",
        groupTitle: "AstraFlow",
        hApi: "API du moteur",
        hBaselines: "Onglet Baselines",
        hDoctor: "Onglet Doctor",
        hGraph: "Onglet Graph",
        hResult: "Vue de résultats structurée",
        hSteps: "Visite rapide",
        hWorkbench: "Onglet Workbench",
        intro:
          "Dans SCRIPE Studio, ouvrez Infrastructure > AstraFlow à l’adresse /astraflow. La page comporte quatre onglets nommés Workbench, Graph, Baselines et Doctor.",
        introVersions:
          "Workbench affiche les versions des paquets du backend. Exécutez scripe astraflow status à la racine du dépôt pour vérifier l’outil du projet.",
        nBaselines: "Baselines",
        nDoctor: "Doctor",
        nGraph: "Graph",
        nPage: "/astraflow",
        nWarn:
          "Studio n'ajoute aucune analyse propre. Les limites telles que les identifiants à numéros de ligne, le scan par jetons de texte et le scan d'environ 25 secondes sur SCRIPE-Backend/src s'appliquent ici exactement comme décrit dans la page AstraFlow CLI.",
        nWarnTitle: "Mêmes résultats que dans le terminal",
        nWorkbench: "Workbench",
        rCards: "Cartes de section",
        rCardsD:
          "Une carte par section du rapport (handlers, notifications, mappings, projections) avec son nombre d'éléments.",
        rCsv: "Téléchargement CSV",
        rCsvD: "Exporte les éléments actuellement filtrés en fichier CSV.",
        rFilters: "Filtres de type et de module",
        rFiltersD: "Restreint la liste à un type d'élément ou à un module.",
        rFindings: "Constats par gravité",
        rFindingsD: "Les constats (code, gravité, sujet, message) sont regroupés par gravité.",
        rIntro:
          "Les résultats au format rapport (sections d'éléments plus constats) sont affichés sous forme de cartes plutôt que de JSON brut, et la sortie brute est toujours à un clic.",
        rPaging: "Pagination",
        rPagingD:
          "Les gros jeux de résultats (le backend compte des centaines de handlers) sont paginés.",
        rRaw: "Vue brute et téléchargement",
        rRawD: "Bascule vers la sortie non traitée et la télécharge comme fichier.",
        rSearch: "Recherche",
        rSearchD:
          "Recherche en texte libre dans les identifiants, sources et détails des éléments.",
        s1c: "Choisissez Infrastructure > AstraFlow dans la barre latérale de Studio (route /astraflow). Si la CLI est absente, installez-la depuis le Workbench.",
        s1t: "Ouvrir la page",
        s2c: "Dans le Workbench, choisissez report, gardez le chemin par défaut, cliquez sur Run et filtrez les cartes de section.",
        s2t: "Lancer un rapport",
        s3c: "Ouvrez Baselines, nommez-la before-refactor et enregistrez. Modifiez le code puis cliquez sur Compare now.",
        s3t: "Enregistrer une baseline",
        s4c: "Ouvrez Graph, choisissez direction et cluster, générez, puis baissez le plafond par section si la vue est chargée.",
        s4t: "Regarder le graphe",
        thBehavior: "Comportement",
        thControl: "Contrôle",
        thMethod: "Méthode",
        thPath: "Chemin",
        thPurpose: "Rôle",
        title: "AstraFlow",
        wExport: "Carte d'export groupé",
        wExportD:
          "Exécute export et écrit tous les fichiers de rapport, graphe, scan et validate dans un dossier (par défaut reports/astraflow/<timestamp>).",
        wForm: "Formulaire de commande",
        wFormD:
          "Un formulaire par commande avec les mêmes paramètres que la CLI (chemin, format de sortie, détail, --out, etc.).",
        wIntro:
          "Le Workbench exécute n'importe quelle commande scripe astraflow depuis un formulaire. Chaque commande a son formulaire, et une ligne en direct montre la commande CLI exacte à copier dans un terminal ou un script.",
        wLive: "Ligne CLI en direct",
        wLiveD: "Affiche la commande telle qu'elle sera exécutée, copiable en un clic.",
        wPinned: "Famille de paquets épinglée",
        wPinnedD:
          "Liste les versions des paquets AstraFlow épinglées dans Directory.Packages.props, les mêmes données que scripe astraflow versions.",
        wRun: "Exécuter",
        wRunD:
          "Exécute la commande et affiche la vue de résultats structurée en dessous. La sortie est aussi diffusée dans le terminal de Studio.",
        wTerm: "Ouvrir dans le terminal",
        wTermD: "Ouvre le terminal de Studio avec la commande pour l'exécuter ou la modifier.",
      },
      codegenGroup: {
        title: "Catalogue de Générateurs & Artefacts",
      },
      configGroup: {
        title: "Explorateur d'Environnements & Paquets",
      },
      coreGroup: {
        title: "Cœur & Architecture Studio",
      },
      dashboard: {
        description:
          "Référence architecturale et manuel opérationnel complet pour dashboard au sein de l'écosystème SCRIPE.",
        edgePoll: "Transition Poll",
        edgeProbe: "Transition Probe",
        edgeStream: "Transition Stream",
        intro:
          "Plongée architecturale et guide développeur pour dashboard, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeHealth: "Nœud Health",
        nodeHub: "Nœud Hub",
        nodeMetrics: "Nœud Metrics",
        nodeWorkers: "Nœud Workers",
        termOutputHealth:
          "Moteur SCRIPE : Exécution réussie pour [Health]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputTelemetry:
          "Moteur SCRIPE : Exécution réussie pour [Telemetry]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Dashboard",
      },
      database: {
        description:
          "Référence architecturale et manuel opérationnel complet pour database au sein de l'écosystème SCRIPE.",
        edgeMigrate: "Transition Migrate",
        edgePlan: "Transition Plan",
        intro:
          "Plongée architecturale et guide développeur pour database, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeEf: "Nœud Ef",
        nodePg: "Nœud Pg",
        nodeSqlServer: "Nœud SqlServer",
        nodeUi: "Nœud Ui",
        termOutputMig:
          "Moteur SCRIPE : Exécution réussie pour [Mig]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputSeed:
          "Moteur SCRIPE : Exécution réussie pour [Seed]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Database",
      },
      designGroup: {
        title: "Conception Visuelle de Domaines & Schémas",
      },
      docker: {
        description:
          "Référence architecturale et manuel opérationnel complet pour docker au sein de l'écosystème SCRIPE.",
        edgeApi: "Transition Api",
        edgeDeploy: "Transition Deploy",
        edgeOrch: "Transition Orch",
        intro:
          "Plongée architecturale et guide développeur pour docker, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeCompose: "Nœud Compose",
        nodeSocket: "Nœud Socket",
        nodeStudio: "Nœud Studio",
        nodeSwarm: "Nœud Swarm",
        termOutputTopology:
          "Moteur SCRIPE : Exécution réussie pour [Topology]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputVolumes:
          "Moteur SCRIPE : Exécution réussie pour [Volumes]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Docker",
      },
      engineApi: {
        description:
          "Référence architecturale et manuel opérationnel complet pour engineApi au sein de l'écosystème SCRIPE.",
        edgeBidirectional: "Transition Bidirectional",
        edgeHandle: "Transition Handle",
        edgeHttp: "Transition Http",
        intro:
          "Plongée architecturale et guide développeur pour engineApi, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeClient: "Nœud Client",
        nodeDispatcher: "Nœud Dispatcher",
        nodeRest: "Nœud Rest",
        nodeWs: "Nœud Ws",
        termOutputRest:
          "Moteur SCRIPE : Exécution réussie pour [Rest]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputWs:
          "Moteur SCRIPE : Exécution réussie pour [Ws]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Engine Api",
      },
      enterpriseCrypto: {
        description:
          "Référence architecturale et manuel opérationnel complet pour enterpriseCrypto au sein de l'écosystème SCRIPE.",
        edgeEncrypt: "Transition Encrypt",
        edgeWrapDek: "Transition WrapDek",
        edgeWrapKek: "Transition WrapKek",
        intro:
          "Plongée architecturale et guide développeur pour enterpriseCrypto, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeDek: "Nœud Dek",
        nodeFields: "Nœud Fields",
        nodeKek: "Nœud Kek",
        nodeMaster: "Nœud Master",
        termOutputKeystore:
          "Moteur SCRIPE : Exécution réussie pour [Keystore]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputRotate:
          "Moteur SCRIPE : Exécution réussie pour [Rotate]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Enterprise Crypto",
      },
      environment: {
        description:
          "Référence architecturale et manuel opérationnel complet pour environment au sein de l'écosystème SCRIPE.",
        edgeDecrypt: "Transition Decrypt",
        edgeMerge: "Transition Merge",
        edgeValidate: "Transition Validate",
        intro:
          "Plongée architecturale et guide développeur pour environment, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeAppSettings: "Nœud AppSettings",
        nodeEnv: "Nœud Env",
        nodeSchema: "Nœud Schema",
        nodeVault: "Nœud Vault",
        termOutputMask:
          "Moteur SCRIPE : Exécution réussie pour [Mask]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputMatrix:
          "Moteur SCRIPE : Exécution réussie pour [Matrix]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Environment",
      },
      generators: {
        description:
          "Référence architecturale et manuel opérationnel complet pour generators au sein de l'écosystème SCRIPE.",
        edgeCompile: "Transition Compile",
        edgeEmit: "Transition Emit",
        edgeSelect: "Transition Select",
        intro:
          "Plongée architecturale et guide développeur pour generators, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeArtifacts: "Nœud Artifacts",
        nodeGenerator: "Nœud Generator",
        nodeTemplates: "Nœud Templates",
        nodeWizard: "Nœud Wizard",
        termOutputCatalog:
          "Moteur SCRIPE : Exécution réussie pour [Catalog]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputEvolve:
          "Moteur SCRIPE : Exécution réussie pour [Evolve]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Generators",
      },
      internalsGroup: {
        title: "Internes du Moteur & Protocole API",
      },
      liveIde: {
        description:
          "Référence architecturale et manuel opérationnel complet pour liveIde au sein de l'écosystème SCRIPE.",
        edgePersist: "Transition Persist",
        edgeStream: "Transition Stream",
        edgeTransform: "Transition Transform",
        intro:
          "Plongée architecturale et guide développeur pour liveIde, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeAst: "Nœud Ast",
        nodeCanvas: "Nœud Canvas",
        nodeDisk: "Nœud Disk",
        nodeMonaco: "Nœud Monaco",
        termOutputDiff:
          "Moteur SCRIPE : Exécution réussie pour [Diff]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputPreview:
          "Moteur SCRIPE : Exécution réussie pour [Preview]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Live Ide",
      },
      localization: {
        description:
          "Référence architecturale et manuel opérationnel complet pour localization au sein de l'écosystème SCRIPE.",
        edgeSeed: "Transition Seed",
        edgeSync: "Transition Sync",
        edgeValidate: "Transition Validate",
        intro:
          "Plongée architecturale et guide développeur pour localization, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeEditor: "Nœud Editor",
        nodeEn: "Nœud En",
        nodeLocales: "Nœud Locales",
        nodeParity: "Nœud Parity",
        termOutputEditor:
          "Moteur SCRIPE : Exécution réussie pour [Editor]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputMatrix:
          "Moteur SCRIPE : Exécution réussie pour [Matrix]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Localization",
      },
      modules: {
        description:
          "Référence architecturale et manuel opérationnel complet pour modules au sein de l'écosystème SCRIPE.",
        edgeDdd: "Transition Ddd",
        edgeDispatch: "Transition Dispatch",
        edgeImpl: "Transition Impl",
        intro:
          "Plongée architecturale et guide développeur pour modules, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeApp: "Nœud App",
        nodeDomain: "Nœud Domain",
        nodeInfra: "Nœud Infra",
        nodeWeb: "Nœud Web",
        termOutputGraph:
          "Moteur SCRIPE : Exécution réussie pour [Graph]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputScaff:
          "Moteur SCRIPE : Exécution réussie pour [Scaff]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Modules",
      },
      monitoring: {
        description:
          "Référence architecturale et manuel opérationnel complet pour monitoring au sein de l'écosystème SCRIPE.",
        edgeEmit: "Transition Emit",
        edgeExport: "Transition Export",
        edgeRender: "Transition Render",
        intro:
          "Plongée architecturale et guide développeur pour monitoring, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeCollector: "Nœud Collector",
        nodeDashboard: "Nœud Dashboard",
        nodeOtel: "Nœud Otel",
        nodeService: "Nœud Service",
        termOutputMetrics:
          "Moteur SCRIPE : Exécution réussie pour [Metrics]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputTrace:
          "Moteur SCRIPE : Exécution réussie pour [Trace]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Monitoring",
      },
      opsGroup: {
        title: "Serveurs & Opérations Conteneurs",
      },
      overview: {
        description:
          "Référence architecturale et manuel opérationnel complet pour overview au sein de l'écosystème SCRIPE.",
        edgeFs: "Transition Fs",
        edgeRpc: "Transition Rpc",
        edgeWs: "Transition Ws",
        intro:
          "Plongée architecturale et guide développeur pour overview, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeEngine: "Nœud Engine",
        nodeIpc: "Nœud Ipc",
        nodeMonorepo: "Nœud Monorepo",
        nodeUi: "Nœud Ui",
        termOutputBuild:
          "Moteur SCRIPE : Exécution réussie pour [Build]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputDaemon:
          "Moteur SCRIPE : Exécution réussie pour [Daemon]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputStart:
          "Moteur SCRIPE : Exécution réussie pour [Start]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Overview",
      },
      packages: {
        description:
          "Référence architecturale et manuel opérationnel complet pour packages au sein de l'écosystème SCRIPE.",
        edgeAudit: "Transition Audit",
        edgeResolveDotnet: "Transition ResolveDotnet",
        edgeResolveNode: "Transition ResolveNode",
        intro:
          "Plongée architecturale et guide développeur pour packages, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeManifest: "Nœud Manifest",
        nodeNuget: "Nœud Nuget",
        nodePnpm: "Nœud Pnpm",
        nodeSbom: "Nœud Sbom",
        termOutputCve:
          "Moteur SCRIPE : Exécution réussie pour [Cve]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputDeps:
          "Moteur SCRIPE : Exécution réussie pour [Deps]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Packages",
      },
      persistGroup: {
        title: "Gestion de Base de Données & Multi-BD",
      },
      propBuilder: {
        description:
          "Référence architecturale et manuel opérationnel complet pour propBuilder au sein de l'écosystème SCRIPE.",
        edgeEmit: "Transition Emit",
        edgeInfer: "Transition Infer",
        edgeParse: "Transition Parse",
        intro:
          "Plongée architecturale et guide développeur pour propBuilder, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeDsl: "Nœud Dsl",
        nodeEntity: "Nœud Entity",
        nodeInput: "Nœud Input",
        nodeValidators: "Nœud Validators",
        termOutputBitwise:
          "Moteur SCRIPE : Exécution réussie pour [Bitwise]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputDsl:
          "Moteur SCRIPE : Exécution réussie pour [Dsl]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Prop Builder",
      },
      qualityArch: {
        description:
          "Référence architecturale et manuel opérationnel complet pour qualityArch au sein de l'écosystème SCRIPE.",
        edgeEnforce: "Transition Enforce",
        edgeLint: "Transition Lint",
        edgeMap: "Transition Map",
        intro:
          "Plongée architecturale et guide développeur pour qualityArch, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeGate: "Nœud Gate",
        nodeParser: "Nœud Parser",
        nodeReport: "Nœud Report",
        nodeRules: "Nœud Rules",
        termOutputAst:
          "Moteur SCRIPE : Exécution réussie pour [Ast]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputHeat:
          "Moteur SCRIPE : Exécution réussie pour [Heat]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Quality Arch",
      },
      qualityGroup: {
        title: "Gouvernance d'Architecture & Tests",
      },
      schemaDesigner: {
        description:
          "Référence architecturale et manuel opérationnel complet pour schemaDesigner au sein de l'écosystème SCRIPE.",
        edgeAst: "Transition Ast",
        edgeCard: "Transition Card",
        edgeSync: "Transition Sync",
        intro:
          "Plongée architecturale et guide développeur pour schemaDesigner, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeCanvas: "Nœud Canvas",
        nodeCodegen: "Nœud Codegen",
        nodeEfCore: "Nœud EfCore",
        nodeRelations: "Nœud Relations",
        termOutputDiff:
          "Moteur SCRIPE : Exécution réussie pour [Diff]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputErd:
          "Moteur SCRIPE : Exécution réussie pour [Erd]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Schema Designer",
      },
      secGroup: {
        title: "Sécurité, Locataires & Langues",
      },
      secTenants: {
        description:
          "Référence architecturale et manuel opérationnel complet pour secTenants au sein de l'écosystème SCRIPE.",
        edgeAuthorize: "Transition Authorize",
        edgeBind: "Transition Bind",
        edgeEnforce: "Transition Enforce",
        intro:
          "Plongée architecturale et guide développeur pour secTenants, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodePerms: "Nœud Perms",
        nodeQueryFilter: "Nœud QueryFilter",
        nodeRoles: "Nœud Roles",
        nodeTenant: "Nœud Tenant",
        termOutputIsolation:
          "Moteur SCRIPE : Exécution réussie pour [Isolation]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputPbac:
          "Moteur SCRIPE : Exécution réussie pour [Pbac]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Sec Tenants",
      },
      servers: {
        description:
          "Référence architecturale et manuel opérationnel complet pour servers au sein de l'écosystème SCRIPE.",
        edgeWatch: "Transition Watch",
        intro:
          "Plongée architecturale et guide développeur pour servers, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeApi: "Nœud Api",
        nodeDocs: "Nœud Docs",
        nodeSuper: "Nœud Super",
        nodeWeb: "Nœud Web",
        termOutputRestart:
          "Moteur SCRIPE : Exécution réussie pour [Restart]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputSuper:
          "Moteur SCRIPE : Exécution réussie pour [Super]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Servers",
      },
      termPalette: {
        description:
          "Référence architecturale et manuel opérationnel complet pour termPalette au sein de l'écosystème SCRIPE.",
        edgeDispatch: "Transition Dispatch",
        edgeSearch: "Transition Search",
        edgeTrigger: "Transition Trigger",
        intro:
          "Plongée architecturale et guide développeur pour termPalette, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeExec: "Nœud Exec",
        nodeFuzzy: "Nœud Fuzzy",
        nodeHotkey: "Nœud Hotkey",
        nodePalette: "Nœud Palette",
        termOutputMacro:
          "Moteur SCRIPE : Exécution réussie pour [Macro]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputPalette:
          "Moteur SCRIPE : Exécution réussie pour [Palette]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Term Palette",
      },
      terminalGroup: {
        title: "Palette de Commandes & Monitoring",
      },
      testing: {
        description:
          "Référence architecturale et manuel opérationnel complet pour testing au sein de l'écosystème SCRIPE.",
        edgeE2e: "Transition E2e",
        edgeReport: "Transition Report",
        edgeUnit: "Transition Unit",
        intro:
          "Plongée architecturale et guide développeur pour testing, détaillant les flux de travail, les paramètres et les portes de vérification.",
        nodeCoverage: "Nœud Coverage",
        nodePlaywright: "Nœud Playwright",
        nodeRunner: "Nœud Runner",
        nodeVitest: "Nœud Vitest",
        termOutputE2e:
          "Moteur SCRIPE : Exécution réussie pour [E2e]. Artefacts générés vérifiés avec 0 avertissement.",
        termOutputRun:
          "Moteur SCRIPE : Exécution réussie pour [Run]. Artefacts générés vérifiés avec 0 avertissement.",
        termTitle: "Simulation Interactive de CLI & Terminal",
        title: "Documentation Testing",
      },
      title: "SCRIPE Studio",
    },
  },
};
