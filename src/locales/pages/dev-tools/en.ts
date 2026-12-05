/**
 * Docs page locale — EN
 * Developer Tools & Studio Documentation
 */
export const en = {
  devTools: {
    cli: {
      astraflow: {
        ciIntro:
          "Two common gates: fail the pipeline when the handler surface changes unexpectedly, and publish SARIF so findings show up in code scanning.",
        ciNote:
          "The baseline file lives in .scripe/astraflow/baselines/. Commit it (or restore it as a CI artifact) so compare has something to diff against.",
        dBaseline:
          "Runs a JSON report and saves it as a named baseline in .scripe/astraflow/baselines/<name>.json.",
        dBaselines: "Lists the saved baselines.",
        dCompare:
          "Produces a fresh report and diffs it against a saved baseline. With --fail-on-change it becomes a CI gate that exits 1 when anything was added or removed.",
        dDiff:
          "Compares two JSON reports by their section:id sets and lists what was added and removed.",
        dDoctor:
          "Checks the .NET SDK, whether the CLI is installed and in sync, package family lockstep, central package management without hardcoded versions, generator isolation (PrivateAssets=all) and legacy MediatR/AutoMapper references.",
        dExport:
          "Writes every report format (json, md, sarif, txt), both graph formats (mmd, dot), scan.json and validate.json into one folder, by default reports/astraflow/<timestamp>.",
        dGraph: "Exports the handler and mapping graph as Mermaid (default) or DOT.",
        dInspect:
          "Inspects handlers, notifications, mappings or projections. Pass one of the four kinds and/or a path; without a kind all sections are reported.",
        dInstall:
          "Installs AstraFlow.Cli as a global dotnet tool. Without --tool-version it installs the version pinned in SCRIPE-Backend/Directory.Packages.props.",
        dReport:
          "Generates the full AstraFlow report: handlers, notifications, mappings, projections and findings.",
        dRun: "Runs any raw AstraFlow CLI command. Everything after -- is forwarded to astraflow unchanged.",
        dScan:
          "Scans .cs and .csproj files for MediatR and AutoMapper usage that can migrate to AstraFlow.",
        dStatus: "Shows the installed AstraFlow CLI version next to the pinned version.",
        dUninstall: "Uninstalls the AstraFlow.Cli dotnet tool.",
        dUpdate:
          "Updates AstraFlow.Cli to the pinned version, or to the version given with --tool-version.",
        dValidate:
          "Validates AstraFlow registrations and mapping plans. The exit code is 1 only when the path does not exist or a .json target is not valid JSON.",
        dVersions: "Lists the pinned AstraFlow package family versions.",
        description:
          "Install, call and automate the AstraFlow.Cli dotnet tool through scripe astraflow: inspect, validate, report, diff, graph, scan, baselines, CI compare gate, export bundle and doctor.",
        eAstra: "Any passthrough command: the exit code of astraflow is propagated unchanged.",
        eBaseline: "baseline / compare: invalid baseline name, or the underlying report failed.",
        eBaselineChange: "Snapshot saved",
        eChangeCompare: "Added / removed",
        eCompare:
          "compare --fail-on-change: the report differs from the baseline. Also when the baseline name is invalid or the baseline file does not exist.",
        eCompareExport: "Evidence bundle",
        eDoctor:
          "doctor: at least one check has status fail. Warnings do not change the exit code.",
        eExport: "export: at least one export entry failed.",
        eInstallBaseline: "Pinned version",
        eOk: "Success.",
        eValidate: "validate: only when the path does not exist or a .json target is invalid.",
        fAfter: "Later JSON report (required).",
        fBefore: "Earlier JSON report (required).",
        fCluster: "Group graph nodes into clusters by module.",
        fDetail: "Include detailed rows in the inspection output.",
        fDirection: "Layout direction: TB (top to bottom) or LR (left to right).",
        fDry: "Print the underlying command instead of running it.",
        fFail: "Exit 1 when anything was added or removed compared with the baseline (CI gate).",
        fFormat: "Graph format: mermaid or dot. AstraFlow default: mermaid.",
        fJson: "Emit machine-readable JSON.",
        fKind: "handlers, notifications, mappings or projections, optionally followed by a path.",
        fName:
          "Baseline name. Letters, digits, dot, dash or underscore (max 64). Default: baseline.",
        fNone: "This command takes no parameters.",
        fOut: "Save the output to this file.",
        fOutDir: "Output folder. Default: reports/astraflow/<timestamp>.",
        fOutputAll: "Output format: json, markdown, sarif or text. AstraFlow default: json.",
        fOutputCompare: "Output format: json, markdown or text. Without it a summary is printed.",
        fOutputNoSarif: "Output format: json, markdown or text. AstraFlow default: json.",
        fPath: "Folder or file to analyze. Default: SCRIPE-Backend.",
        fRawArgs: "Raw arguments forwarded to astraflow (required, after --).",
        fToolVer: "Install or update to this exact version instead of the pinned one.",
        flowIntro:
          "Install once, save a baseline before a refactor, change the code, compare to see exactly which handlers, notifications, mappings or projections were added or removed, and export the full evidence bundle.",
        groupTitle: "AstraFlow",
        hCi: "CI recipes",
        hExit: "Exit codes",
        hFlow: "Recommended workflow",
        hJson: "Report JSON shape",
        hLifecycle: "Lifecycle commands",
        hMap: "Command map",
        hPassthrough: "Analysis commands (passthrough)",
        hTerm: "Try it",
        hTrouble: "Caveats and troubleshooting",
        hWorkflows: "SCRIPE workflow commands",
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
          "AstraFlow ships a dotnet tool, AstraFlow.Cli (command astraflow, version 2.3.0), that statically inspects a codebase for AstraFlow handlers, notifications, mapping rules and projections. SCRIPE wraps it as scripe astraflow so that the tool version stays pinned to the backend, every command defaults to SCRIPE-Backend, and results can be saved, compared and exported.",
        intro2:
          "Three command families exist: lifecycle (install, update, uninstall, status, versions), passthrough (inspect, validate, report, diff, graph, scan, run) and SCRIPE workflows (baseline, baselines, compare, export, doctor). Everything is also available visually in SCRIPE Studio on the AstraFlow page.",
        jsonIntro:
          "Every JSON report from the AstraFlow CLI has the same shape, which is what baseline, compare and the Studio result view are built on. Item ids are what diff compares as <section>:<id> sets.",
        kLifecycle: "Lifecycle",
        kPassthrough: "Passthrough",
        kWorkflow: "Workflow",
        nBaseline: "baseline",
        nChange: "Change code",
        nCompare: "compare",
        nExport: "export",
        nInstall: "install",
        tDry: "Lifecycle and passthrough commands accept --dry-run and print the exact underlying command. Use it to copy the line into scripts, or to verify the version that install or update would use.",
        tDryTitle: "Preview before you run",
        tIds: "Ids look like File.cs:42:request-handler. Inserting or deleting a line above a handler changes its id, so diff and compare report it as removed plus added even though the handler did not change. Treat small paired add/remove entries in the same file as noise, and refresh the baseline after large edits.",
        tIdsTitle: "Item ids embed line numbers",
        tPath:
          "scripe astraflow commands default to SCRIPE-Backend, while the raw astraflow tool (and scripe astraflow run) defaults to the current directory. Pass an explicit path when you call run from a different working directory.",
        tPathTitle: "Default paths differ",
        tScan:
          "AstraFlow CLI looks for the tokens IRequestHandler<, IStreamRequestHandler<, INotificationHandler<, IObjectMappingRule and IProjection<. It performs no semantic analysis: handlers registered dynamically, generated code or tokens inside comments and strings are not understood as such.",
        tScanTitle: "The inspection is a text scan, not Roslyn",
        tTime:
          "On SCRIPE-Backend/src a report takes about 6 seconds, graph about 4 seconds (972 lines) and scan about 25 seconds. Narrow the path to a module folder while iterating, and prefer export or report in CI over repeated scan runs.",
        tTimeTitle: "Long scans on the full backend",
        tVal: "validate exits 1 only when the target path is missing or a .json target is not valid JSON. Findings in the report do not change the exit code, so read the findings array (or use SARIF) instead of relying on the exit status to gate quality.",
        tValTitle: "validate exit code semantics",
        termCompare:
          "# 1) Reports now. 2) Diffs against .scripe/astraflow/baselines/before-refactor.json.\n# With --fail-on-change the exit code is 1 when anything was added or removed.\n# Item ids embed line numbers, so inserting a line above a handler shows up as removed + added.",
        termDoctor:
          "# On this repository every check passes except one warning:\n#   WARN  1 file(s) still reference MediatR or AutoMapper\n# Checks: .NET SDK, CLI installed and in sync, package family lockstep,\n# central package management, generator isolation, legacy MediatR/AutoMapper.",
        termReport:
          "# Measured on SCRIPE-Backend/src (about 6 seconds):\n#   952 handlers, 5 notifications, 6 mappings, 3 projections\n# Output is JSON unless -o is given; --out saves it to a file.",
        termScan:
          "# Finds MediatR / AutoMapper usage in .cs and .csproj files.\n# Measured on SCRIPE-Backend/src: about 25 seconds, 1 migration candidate.",
        termStatus:
          "# Compares the installed tool with the version pinned in SCRIPE-Backend/Directory.Packages.props.\n# --json prints the same data for scripts.",
        termTitle: "AstraFlow CLI session",
        thCode: "Exit code",
        thCommand: "Command",
        thDefault: "Default",
        thDesc: "Description",
        thFlag: "Parameter / Flag",
        thKind: "Kind",
        thPurpose: "Purpose",
        thType: "Type",
        thWhen: "When",
        title: "AstraFlow CLI",
      },
      archIntel: {
        cmdArchCheck: "ArchCheck Command",
        cmdArchCheckDesc:
          "Scans the monorepo against Clean Architecture boundary invariants, verifying zero illegal inward dependencies from Domain to outer layers.",
        cmdBenchmark: "Benchmark Command",
        cmdBenchmarkDesc:
          "Executes micro-benchmarks on critical Hot Paths (e.g., AstraFlow mediator, JSON serialization, L2 cache lookups) to detect memory regressions.",
        cmdDocsSync: "DocsSync Command",
        cmdDocsSyncDesc:
          "Synchronizes markdown documentation and OpenAPI contracts with TypeScript client models and Zod validation schemas.",
        cmdGraph: "Graph Command",
        cmdGraphDesc:
          "Generates an interactive visual dependency graph of all C# assemblies and Next.js frontend submodules in DOT or JSON format.",
        cmdSearch: "Search Command",
        cmdSearchDesc:
          "Performs an AST-aware semantic search across all entities, CQRS handlers, and endpoints without noise from generated files.",
        cmdUnused: "Unused Command",
        cmdUnusedDesc:
          "Scans the monorepo for dead code, unused exports, orphaned DTOs, and unreferenced database repositories.",
        description:
          "Comprehensive architectural reference and operational manual for archIntel within the SCRIPE ecosystem.",
        edgeEnforce: "Enforce Transition",
        edgeEvaluate: "Evaluate Transition",
        edgeParse: "Parse Transition",
        intro:
          "Deep architectural dive and developer guide for archIntel, detailing operational workflows, parameters, and verification gates.",
        nodeAst: "Ast Node",
        nodeGate: "Gate Node",
        nodeMatrix: "Matrix Node",
        nodeRules: "Rules Node",
        termOutputArch:
          "SCRIPE Engine: Executed successfully for [Arch]. Generated artifacts verified with 0 warnings.",
        termOutputBench:
          "SCRIPE Engine: Executed successfully for [Bench]. Generated artifacts verified with 0 warnings.",
        termOutputGraph:
          "SCRIPE Engine: Executed successfully for [Graph]. Generated artifacts verified with 0 warnings.",
        termOutputUnused:
          "SCRIPE Engine: Executed successfully for [Unused]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Arch Intel",
      },
      buildDevGroup: {
        title: "Build & Development Servers",
      },
      buildServers: {
        cmdBuild: "Build Command",
        cmdBuildDesc:
          "Compiles monorepo targets (backend .NET 9, frontend Next.js 15, or docs portal) with TreatWarningsAsErrors enabled.",
        cmdDev: "Dev Command",
        cmdDevDesc:
          "Launches concurrent development servers with hot-reload (dotnet watch for API on :5001, Next.js Turbopack on :3000, docs on :3002).",
        cmdStart: "Start Command",
        cmdStartDesc:
          "Boots release production builds of backend services and frontend applications in standalone container-optimized mode.",
        description:
          "Comprehensive architectural reference and operational manual for buildServers within the SCRIPE ecosystem.",
        intro:
          "Deep architectural dive and developer guide for buildServers, detailing operational workflows, parameters, and verification gates.",
        termOutputBuildBe:
          "SCRIPE Engine: Executed successfully for [BuildBe]. Generated artifacts verified with 0 warnings.",
        termOutputBuildFe:
          "SCRIPE Engine: Executed successfully for [BuildFe]. Generated artifacts verified with 0 warnings.",
        termOutputDevAll:
          "SCRIPE Engine: Executed successfully for [DevAll]. Generated artifacts verified with 0 warnings.",
        termOutputStart:
          "SCRIPE Engine: Executed successfully for [Start]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Build Servers",
      },
      cacheFeat: {
        cmdCacheFlush: "CacheFlush Command",
        cmdCacheFlushDesc:
          "Flushes tenant-scoped or global L2 Redis cache keys, preserving system auth tokens and active distributed locks.",
        cmdCacheStats: "CacheStats Command",
        cmdCacheStatsDesc:
          "Reports real-time Redis memory consumption, hit/miss ratios, key count, and connection pool saturation metrics.",
        cmdFeatList: "FeatList Command",
        cmdFeatListDesc:
          "Lists all platform and module feature flags with current rollout state, tenant overrides, and quota constraints.",
        cmdFeatToggle: "FeatToggle Command",
        cmdFeatToggleDesc:
          "Toggles feature flags on or off dynamically with instant runtime propagation via Redis pub/sub without restarts.",
        cmdWebhookTest: "WebhookTest Command",
        cmdWebhookTestDesc:
          "Dispatches a synthetic webhook payload to registered tenant endpoints to test HMAC signature verification and delivery.",
        description:
          "Comprehensive architectural reference and operational manual for cacheFeat within the SCRIPE ecosystem.",
        edgeCheckL1: "CheckL1 Transition",
        edgeCheckRedis: "CheckRedis Transition",
        edgeMissDb: "MissDb Transition",
        intro:
          "Deep architectural dive and developer guide for cacheFeat, detailing operational workflows, parameters, and verification gates.",
        nodeDb: "Db Node",
        nodeL1: "L1 Node",
        nodeQuery: "Query Node",
        nodeRedis: "Redis Node",
        termOutputFlush:
          "SCRIPE Engine: Executed successfully for [Flush]. Generated artifacts verified with 0 warnings.",
        termOutputStats:
          "SCRIPE Engine: Executed successfully for [Stats]. Generated artifacts verified with 0 warnings.",
        termOutputToggle:
          "SCRIPE Engine: Executed successfully for [Toggle]. Generated artifacts verified with 0 warnings.",
        termOutputWebhook:
          "SCRIPE Engine: Executed successfully for [Webhook]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Cache Feat",
      },
      codeApp: {
        cmdNewCtrl: "NewCtrl Command",
        cmdNewCtrlDesc:
          "Scaffolds an ASP.NET Core API controller with REST CRUD verbs, PBAC authorization attributes, and AstraFlow dispatch.",
        cmdNewDto: "NewDto Command",
        cmdNewDtoDesc:
          "Generates request and response DTO records with System.Text.Json attributes and immutability guarantees.",
        cmdNewJob: "NewJob Command",
        cmdNewJobDesc:
          "Emits an IAutoRegisteredJob recurring background worker with configurable cron schedule and cancellation token support.",
        cmdNewMapper: "NewMapper Command",
        cmdNewMapperDesc:
          "Generates zero-allocation mapping functions converting database DTOs to rich domain entities and vice versa.",
        cmdNewMiddleware: "NewMiddleware Command",
        cmdNewMiddlewareDesc:
          "Scaffolds ASP.NET Core pipeline middleware with automatic dependency injection registration in Program.cs.",
        cmdNewRepo: "NewRepo Command",
        cmdNewRepoDesc:
          "Implements repository interface using EF Core DbSet with compiled query caching and soft-delete filters.",
        cmdNewSeeder: "NewSeeder Command",
        cmdNewSeederDesc:
          "Creates database seeders for production reference data, development sample data, or test fixtures.",
        cmdNewService: "NewService Command",
        cmdNewServiceDesc:
          "Generates domain application service implementing clean business orchestration between entities and outbox.",
        description:
          "Comprehensive architectural reference and operational manual for codeApp within the SCRIPE ecosystem.",
        edgePersist: "Persist Transition",
        edgeQuery: "Query Transition",
        edgeSend: "Send Transition",
        intro:
          "Deep architectural dive and developer guide for codeApp, detailing operational workflows, parameters, and verification gates.",
        nodeCtrl: "Ctrl Node",
        nodeDb: "Db Node",
        nodeHandler: "Handler Node",
        nodeRepo: "Repo Node",
        termOutputCtrl:
          "SCRIPE Engine: Executed successfully for [Ctrl]. Generated artifacts verified with 0 warnings.",
        termOutputDto:
          "SCRIPE Engine: Executed successfully for [Dto]. Generated artifacts verified with 0 warnings.",
        termOutputJob:
          "SCRIPE Engine: Executed successfully for [Job]. Generated artifacts verified with 0 warnings.",
        termOutputRepo:
          "SCRIPE Engine: Executed successfully for [Repo]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Code App",
      },
      codeDomain: {
        cmdEvolveEntity: "EvolveEntity Command",
        cmdEvolveEntityDesc:
          "Applies non-breaking property additions or type transformations to existing domain entities with migration hints.",
        cmdNewContract: "NewContract Command",
        cmdNewContractDesc:
          "Defines cross-module interface contracts in Core without introducing physical project dependencies.",
        cmdNewEnum: "NewEnum Command",
        cmdNewEnumDesc:
          "Generates strongly-typed domain enums with explicit integer indices and string JSON serialization attributes.",
        cmdNewEvent: "NewEvent Command",
        cmdNewEventDesc:
          "Scaffolds an AstraFlow domain event record with transactional outbox capture and event handler skeleton.",
        cmdNewSpec: "NewSpec Command",
        cmdNewSpecDesc:
          "Creates reusable Ardalis.Specification query filters with search, multi-column sorting, and pagination predicates.",
        cmdNewStateMachine: "NewStateMachine Command",
        cmdNewStateMachineDesc:
          "Scaffolds a finite state machine managing entity lifecycle transitions with guard conditions and event hooks.",
        cmdNewValidator: "NewValidator Command",
        cmdNewValidatorDesc:
          "Generates FluentValidation rules classes enforcing business constraints, string limits, and cascade failure modes.",
        description:
          "Comprehensive architectural reference and operational manual for codeDomain within the SCRIPE ecosystem.",
        edgeCapture: "Capture Transition",
        edgeRaise: "Raise Transition",
        edgeTransition: "Transition Transition",
        intro:
          "Deep architectural dive and developer guide for codeDomain, detailing operational workflows, parameters, and verification gates.",
        nodeEntity: "Entity Node",
        nodeEvent: "Event Node",
        nodeOutbox: "Outbox Node",
        nodeSm: "Sm Node",
        termOutputContract:
          "SCRIPE Engine: Executed successfully for [Contract]. Generated artifacts verified with 0 warnings.",
        termOutputEvent:
          "SCRIPE Engine: Executed successfully for [Event]. Generated artifacts verified with 0 warnings.",
        termOutputSm:
          "SCRIPE Engine: Executed successfully for [Sm]. Generated artifacts verified with 0 warnings.",
        termOutputSpec:
          "SCRIPE Engine: Executed successfully for [Spec]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Code Domain",
      },
      codeUi: {
        cmdNewComponent: "NewComponent Command",
        cmdNewComponentDesc:
          "Scaffolds a React UI component adhering strictly to the shared design system primitives at @core/ui/*.",
        cmdNewE2e: "NewE2e Command",
        cmdNewE2eDesc:
          "Generates Playwright end-to-end browser journey tests verifying critical user flows across Chromium, Firefox, and WebKit.",
        cmdNewHook: "NewHook Command",
        cmdNewHookDesc:
          "Scaffolds a TanStack React Query hook (useQuery / useMutation) with automatic cache invalidation and DI injection.",
        cmdNewPage: "NewPage Command",
        cmdNewPageDesc:
          "Creates Next.js route page with PBAC permission guards, breadcrumbs, and responsive dashboard container layout.",
        cmdNewStorybook: "NewStorybook Command",
        cmdNewStorybookDesc:
          "Executes platform operational workflow for NewStorybook with type-safe parameters, verification gates, and dry-run preview support.",
        cmdNewZod: "NewZod Command",
        cmdNewZodDesc:
          "Executes platform operational workflow for NewZod with type-safe parameters, verification gates, and dry-run preview support.",
        cmdNewZustand: "NewZustand Command",
        cmdNewZustandDesc:
          "Executes platform operational workflow for NewZustand with type-safe parameters, verification gates, and dry-run preview support.",
        cmdSyncApi: "SyncApi Command",
        cmdSyncApiDesc:
          "Regenerates TypeScript types, API client services, and Zod schemas directly from the backend OpenAPI endpoint.",
        description:
          "Comprehensive architectural reference and operational manual for codeUi within the SCRIPE ecosystem.",
        edgeGenerate: "Generate Transition",
        edgeRender: "Render Transition",
        edgeValidate: "Validate Transition",
        intro:
          "Deep architectural dive and developer guide for codeUi, detailing operational workflows, parameters, and verification gates.",
        nodeHook: "Hook Node",
        nodeSwagger: "Swagger Node",
        nodeView: "View Node",
        nodeZod: "Zod Node",
        termOutputComp:
          "SCRIPE Engine: Executed successfully for [Comp]. Generated artifacts verified with 0 warnings.",
        termOutputHook:
          "SCRIPE Engine: Executed successfully for [Hook]. Generated artifacts verified with 0 warnings.",
        termOutputPage:
          "SCRIPE Engine: Executed successfully for [Page]. Generated artifacts verified with 0 warnings.",
        termOutputSync:
          "SCRIPE Engine: Executed successfully for [Sync]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Code Ui",
      },
      codegenGroup: {
        title: "Code Generation & Slices",
      },
      cryptoEnvelope: {
        cmdCryptoAll: "CryptoAll Command",
        cmdCryptoAllDesc:
          "Executes platform operational workflow for CryptoAll with type-safe parameters, verification gates, and dry-run preview support.",
        cmdCryptoRevoke: "CryptoRevoke Command",
        cmdCryptoRevokeDesc:
          "Executes platform operational workflow for CryptoRevoke with type-safe parameters, verification gates, and dry-run preview support.",
        cmdCryptoRewrap: "CryptoRewrap Command",
        cmdCryptoRewrapDesc:
          "Executes platform operational workflow for CryptoRewrap with type-safe parameters, verification gates, and dry-run preview support.",
        cmdCryptoRotate: "CryptoRotate Command",
        cmdCryptoRotateDesc:
          "Executes platform operational workflow for CryptoRotate with type-safe parameters, verification gates, and dry-run preview support.",
        cmdCryptoStatus: "CryptoStatus Command",
        cmdCryptoStatusDesc:
          "Executes platform operational workflow for CryptoStatus with type-safe parameters, verification gates, and dry-run preview support.",
        cmdCryptoVerify: "CryptoVerify Command",
        cmdCryptoVerifyDesc:
          "Executes platform operational workflow for CryptoVerify with type-safe parameters, verification gates, and dry-run preview support.",
        description:
          "Comprehensive architectural reference and operational manual for cryptoEnvelope within the SCRIPE ecosystem.",
        edgeEncrypt: "Encrypt Transition",
        edgePersist: "Persist Transition",
        edgeWrap: "Wrap Transition",
        intro:
          "Deep architectural dive and developer guide for cryptoEnvelope, detailing operational workflows, parameters, and verification gates.",
        nodeCipher: "Cipher Node",
        nodeData: "Data Node",
        nodeDek: "Dek Node",
        nodeKek: "Kek Node",
        termOutputRewrap:
          "SCRIPE Engine: Executed successfully for [Rewrap]. Generated artifacts verified with 0 warnings.",
        termOutputRotate:
          "SCRIPE Engine: Executed successfully for [Rotate]. Generated artifacts verified with 0 warnings.",
        termOutputStatus:
          "SCRIPE Engine: Executed successfully for [Status]. Generated artifacts verified with 0 warnings.",
        termOutputVerify:
          "SCRIPE Engine: Executed successfully for [Verify]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Crypto Envelope",
      },
      dbGroup: {
        title: "Database Lifecycle & Multi-DB",
      },
      dbMigrations: {
        cmdAddMigration: "AddMigration Command",
        cmdAddMigrationDesc:
          "Executes platform operational workflow for AddMigration with type-safe parameters, verification gates, and dry-run preview support.",
        cmdDiff: "Diff Command",
        cmdDiffDesc:
          "Executes platform operational workflow for Diff with type-safe parameters, verification gates, and dry-run preview support.",
        cmdRemoveMigration: "RemoveMigration Command",
        cmdRemoveMigrationDesc:
          "Executes platform operational workflow for RemoveMigration with type-safe parameters, verification gates, and dry-run preview support.",
        cmdReset: "Reset Command",
        cmdResetDesc:
          "Executes platform operational workflow for Reset with type-safe parameters, verification gates, and dry-run preview support.",
        cmdStatus: "Status Command",
        cmdStatusDesc:
          "Executes platform operational workflow for Status with type-safe parameters, verification gates, and dry-run preview support.",
        cmdUpdate: "Update Command",
        cmdUpdateDesc:
          "Executes platform operational workflow for Update with type-safe parameters, verification gates, and dry-run preview support.",
        description:
          "Comprehensive architectural reference and operational manual for dbMigrations within the SCRIPE ecosystem.",
        edgeOra: "Ora Transition",
        edgePg: "Pg Transition",
        edgeSql: "Sql Transition",
        intro:
          "Deep architectural dive and developer guide for dbMigrations, detailing operational workflows, parameters, and verification gates.",
        nodeModel: "Model Node",
        nodeOra: "Ora Node",
        nodePg: "Pg Node",
        nodeSql: "Sql Node",
        termOutputAdd:
          "SCRIPE Engine: Executed successfully for [Add]. Generated artifacts verified with 0 warnings.",
        termOutputDiff:
          "SCRIPE Engine: Executed successfully for [Diff]. Generated artifacts verified with 0 warnings.",
        termOutputStatus:
          "SCRIPE Engine: Executed successfully for [Status]. Generated artifacts verified with 0 warnings.",
        termOutputUpd:
          "SCRIPE Engine: Executed successfully for [Upd]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Db Migrations",
      },
      dbOps: {
        cmdAudit: "Audit Command",
        cmdAuditDesc:
          "Executes platform operational workflow for Audit with type-safe parameters, verification gates, and dry-run preview support.",
        cmdBackup: "Backup Command",
        cmdBackupDesc:
          "Executes platform operational workflow for Backup with type-safe parameters, verification gates, and dry-run preview support.",
        cmdManageBackups: "ManageBackups Command",
        cmdManageBackupsDesc:
          "Executes platform operational workflow for ManageBackups with type-safe parameters, verification gates, and dry-run preview support.",
        cmdOutbox: "Outbox Command",
        cmdOutboxDesc:
          "Executes platform operational workflow for Outbox with type-safe parameters, verification gates, and dry-run preview support.",
        cmdSeed: "Seed Command",
        cmdSeedDesc:
          "Executes platform operational workflow for Seed with type-safe parameters, verification gates, and dry-run preview support.",
        description:
          "Comprehensive architectural reference and operational manual for dbOps within the SCRIPE ecosystem.",
        edgeAtomic: "Atomic Transition",
        edgePoll: "Poll Transition",
        edgePublish: "Publish Transition",
        intro:
          "Deep architectural dive and developer guide for dbOps, detailing operational workflows, parameters, and verification gates.",
        nodeBus: "Bus Node",
        nodeDispatcher: "Dispatcher Node",
        nodeMutation: "Mutation Node",
        nodeOutbox: "Outbox Node",
        termOutputBackup:
          "SCRIPE Engine: Executed successfully for [Backup]. Generated artifacts verified with 0 warnings.",
        termOutputOutbox:
          "SCRIPE Engine: Executed successfully for [Outbox]. Generated artifacts verified with 0 warnings.",
        termOutputRestore:
          "SCRIPE Engine: Executed successfully for [Restore]. Generated artifacts verified with 0 warnings.",
        termOutputSeed:
          "SCRIPE Engine: Executed successfully for [Seed]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Db Ops",
      },
      diagGroup: {
        title: "Platform Diagnostics & Intel",
      },
      dockerCompose: {
        cmdDockerBuild: "DockerBuild Command",
        cmdDockerBuildDesc:
          "Executes platform operational workflow for DockerBuild with type-safe parameters, verification gates, and dry-run preview support.",
        cmdDockerDown: "DockerDown Command",
        cmdDockerDownDesc:
          "Executes platform operational workflow for DockerDown with type-safe parameters, verification gates, and dry-run preview support.",
        cmdDockerLogs: "DockerLogs Command",
        cmdDockerLogsDesc:
          "Executes platform operational workflow for DockerLogs with type-safe parameters, verification gates, and dry-run preview support.",
        cmdDockerStatus: "DockerStatus Command",
        cmdDockerStatusDesc:
          "Executes platform operational workflow for DockerStatus with type-safe parameters, verification gates, and dry-run preview support.",
        cmdDockerUp: "DockerUp Command",
        cmdDockerUpDesc:
          "Executes platform operational workflow for DockerUp with type-safe parameters, verification gates, and dry-run preview support.",
        cmdPublish: "Publish Command",
        cmdPublishDesc:
          "Executes platform operational workflow for Publish with type-safe parameters, verification gates, and dry-run preview support.",
        description:
          "Comprehensive architectural reference and operational manual for dockerCompose within the SCRIPE ecosystem.",
        edgeDeps: "Deps Transition",
        edgeOrch: "Orch Transition",
        edgeUpstream: "Upstream Transition",
        intro:
          "Deep architectural dive and developer guide for dockerCompose, detailing operational workflows, parameters, and verification gates.",
        nodeApi: "Api Node",
        nodeCompose: "Compose Node",
        nodeInfra: "Infra Node",
        nodeWeb: "Web Node",
        termOutputBuild:
          "SCRIPE Engine: Executed successfully for [Build]. Generated artifacts verified with 0 warnings.",
        termOutputPublish:
          "SCRIPE Engine: Executed successfully for [Publish]. Generated artifacts verified with 0 warnings.",
        termOutputStatus:
          "SCRIPE Engine: Executed successfully for [Status]. Generated artifacts verified with 0 warnings.",
        termOutputUp:
          "SCRIPE Engine: Executed successfully for [Up]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Docker Compose",
      },
      dockerGroup: {
        title: "Docker & Container Ops",
      },
      envConfig: {
        cmdConfigGet: "ConfigGet Command",
        cmdConfigGetDesc:
          "Executes platform operational workflow for ConfigGet with type-safe parameters, verification gates, and dry-run preview support.",
        cmdConfigReset: "ConfigReset Command",
        cmdConfigResetDesc:
          "Executes platform operational workflow for ConfigReset with type-safe parameters, verification gates, and dry-run preview support.",
        cmdConfigSet: "ConfigSet Command",
        cmdConfigSetDesc:
          "Executes platform operational workflow for ConfigSet with type-safe parameters, verification gates, and dry-run preview support.",
        cmdConfigShow: "ConfigShow Command",
        cmdConfigShowDesc:
          "Executes platform operational workflow for ConfigShow with type-safe parameters, verification gates, and dry-run preview support.",
        cmdEnvGen: "EnvGen Command",
        cmdEnvGenDesc:
          "Executes platform operational workflow for EnvGen with type-safe parameters, verification gates, and dry-run preview support.",
        cmdEnvInit: "EnvInit Command",
        cmdEnvInitDesc:
          "Executes platform operational workflow for EnvInit with type-safe parameters, verification gates, and dry-run preview support.",
        cmdEnvValidate: "EnvValidate Command",
        cmdEnvValidateDesc:
          "Executes platform operational workflow for EnvValidate with type-safe parameters, verification gates, and dry-run preview support.",
        description:
          "Comprehensive architectural reference and operational manual for envConfig within the SCRIPE ecosystem.",
        edgeInject: "Inject Transition",
        edgeMerge: "Merge Transition",
        edgeSchema: "Schema Transition",
        intro:
          "Deep architectural dive and developer guide for envConfig, detailing operational workflows, parameters, and verification gates.",
        nodeAppSettings: "AppSettings Node",
        nodeEnv: "Env Node",
        nodeRuntime: "Runtime Node",
        nodeValidator: "Validator Node",
        termOutputInit:
          "SCRIPE Engine: Executed successfully for [Init]. Generated artifacts verified with 0 warnings.",
        termOutputSet:
          "SCRIPE Engine: Executed successfully for [Set]. Generated artifacts verified with 0 warnings.",
        termOutputShow:
          "SCRIPE Engine: Executed successfully for [Show]. Generated artifacts verified with 0 warnings.",
        termOutputValidate:
          "SCRIPE Engine: Executed successfully for [Validate]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Env Config",
      },
      envGroup: {
        title: "Environment & Configuration",
      },
      locEngine: {
        cmdLocaleAdd: "LocaleAdd Command",
        cmdLocaleAddDesc:
          "Executes platform operational workflow for LocaleAdd with type-safe parameters, verification gates, and dry-run preview support.",
        cmdLocaleExport: "LocaleExport Command",
        cmdLocaleExportDesc:
          "Executes platform operational workflow for LocaleExport with type-safe parameters, verification gates, and dry-run preview support.",
        cmdLocaleFixUndef: "LocaleFixUndef Command",
        cmdLocaleFixUndefDesc:
          "Executes platform operational workflow for LocaleFixUndef with type-safe parameters, verification gates, and dry-run preview support.",
        cmdLocaleStats: "LocaleStats Command",
        cmdLocaleStatsDesc:
          "Executes platform operational workflow for LocaleStats with type-safe parameters, verification gates, and dry-run preview support.",
        cmdLocaleSync: "LocaleSync Command",
        cmdLocaleSyncDesc:
          "Executes platform operational workflow for LocaleSync with type-safe parameters, verification gates, and dry-run preview support.",
        cmdValidateLocales: "ValidateLocales Command",
        cmdValidateLocalesDesc:
          "Executes platform operational workflow for ValidateLocales with type-safe parameters, verification gates, and dry-run preview support.",
        description:
          "Comprehensive architectural reference and operational manual for locEngine within the SCRIPE ecosystem.",
        edgeBackfill: "Backfill Transition",
        edgeCompare: "Compare Transition",
        edgeExtract: "Extract Transition",
        intro:
          "Deep architectural dive and developer guide for locEngine, detailing operational workflows, parameters, and verification gates.",
        nodeAst: "Ast Node",
        nodeEn: "En Node",
        nodeMatrix: "Matrix Node",
        nodeSync: "Sync Node",
        termOutputFix:
          "SCRIPE Engine: Executed successfully for [Fix]. Generated artifacts verified with 0 warnings.",
        termOutputStats:
          "SCRIPE Engine: Executed successfully for [Stats]. Generated artifacts verified with 0 warnings.",
        termOutputSync:
          "SCRIPE Engine: Executed successfully for [Sync]. Generated artifacts verified with 0 warnings.",
        termOutputValidate:
          "SCRIPE Engine: Executed successfully for [Validate]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Loc Engine",
      },
      localesGroup: {
        title: "Localization Engine",
      },
      packagesEnv: {
        cmdAddPkg: "AddPkg Command",
        cmdAddPkgDesc:
          "Executes platform operational workflow for AddPkg with type-safe parameters, verification gates, and dry-run preview support.",
        cmdClean: "Clean Command",
        cmdCleanDesc:
          "Executes platform operational workflow for Clean with type-safe parameters, verification gates, and dry-run preview support.",
        cmdOutdated: "Outdated Command",
        cmdOutdatedDesc:
          "Executes platform operational workflow for Outdated with type-safe parameters, verification gates, and dry-run preview support.",
        cmdRestore: "Restore Command",
        cmdRestoreDesc:
          "Executes platform operational workflow for Restore with type-safe parameters, verification gates, and dry-run preview support.",
        description:
          "Comprehensive architectural reference and operational manual for packagesEnv within the SCRIPE ecosystem.",
        edgeCache: "Cache Transition",
        edgeRestoreBe: "RestoreBe Transition",
        edgeRestoreFe: "RestoreFe Transition",
        intro:
          "Deep architectural dive and developer guide for packagesEnv, detailing operational workflows, parameters, and verification gates.",
        nodeCache: "Cache Node",
        nodeNuget: "Nuget Node",
        nodePnpm: "Pnpm Node",
        nodeRoot: "Root Node",
        termOutputAdd:
          "SCRIPE Engine: Executed successfully for [Add]. Generated artifacts verified with 0 warnings.",
        termOutputClean:
          "SCRIPE Engine: Executed successfully for [Clean]. Generated artifacts verified with 0 warnings.",
        termOutputOutdated:
          "SCRIPE Engine: Executed successfully for [Outdated]. Generated artifacts verified with 0 warnings.",
        termOutputRestore:
          "SCRIPE Engine: Executed successfully for [Restore]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Packages Env",
      },
      platDiag: {
        cmdDoctor: "Doctor Command",
        cmdDoctorDesc:
          "Executes platform operational workflow for Doctor with type-safe parameters, verification gates, and dry-run preview support.",
        cmdHealth: "Health Command",
        cmdHealthDesc:
          "Executes platform operational workflow for Health with type-safe parameters, verification gates, and dry-run preview support.",
        cmdInfo: "Info Command",
        cmdInfoDesc:
          "Executes platform operational workflow for Info with type-safe parameters, verification gates, and dry-run preview support.",
        cmdList: "List Command",
        cmdListDesc:
          "Executes platform operational workflow for List with type-safe parameters, verification gates, and dry-run preview support.",
        cmdLogs: "Logs Command",
        cmdLogsDesc:
          "Executes platform operational workflow for Logs with type-safe parameters, verification gates, and dry-run preview support.",
        cmdTheme: "Theme Command",
        cmdThemeDesc:
          "Executes platform operational workflow for Theme with type-safe parameters, verification gates, and dry-run preview support.",
        cmdTrace: "Trace Command",
        cmdTraceDesc:
          "Executes platform operational workflow for Trace with type-safe parameters, verification gates, and dry-run preview support.",
        cmdUndo: "Undo Command",
        cmdUndoDesc:
          "Executes platform operational workflow for Undo with type-safe parameters, verification gates, and dry-run preview support.",
        description:
          "Comprehensive architectural reference and operational manual for platDiag within the SCRIPE ecosystem.",
        edgeCheckDb: "CheckDb Transition",
        edgeCheckTools: "CheckTools Transition",
        edgeVerify: "Verify Transition",
        intro:
          "Deep architectural dive and developer guide for platDiag, detailing operational workflows, parameters, and verification gates.",
        nodeDb: "Db Node",
        nodeProbe: "Probe Node",
        nodeReady: "Ready Node",
        nodeToolchain: "Toolchain Node",
        termOutputDoctor:
          "SCRIPE Engine: Executed successfully for [Doctor]. Generated artifacts verified with 0 warnings.",
        termOutputHealth:
          "SCRIPE Engine: Executed successfully for [Health]. Generated artifacts verified with 0 warnings.",
        termOutputInfo:
          "SCRIPE Engine: Executed successfully for [Info]. Generated artifacts verified with 0 warnings.",
        termOutputUndo:
          "SCRIPE Engine: Executed successfully for [Undo]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Plat Diag",
      },
      qualityCheck: {
        cmdAnalyze: "Analyze Command",
        cmdAnalyzeDesc:
          "Runs Webpack and Turbopack bundle analyzers to visualize frontend JavaScript chunk sizes and split points.",
        cmdCheck: "Check Command",
        cmdCheckDesc:
          "The universal quality gate: executes linting, formatting, backend build, frontend build, test suite, and locale audit.",
        cmdFormat: "Format Command",
        cmdFormatDesc:
          "Formats all source code (.cs, .ts, .tsx, .json, .md) according to repository styling rules.",
        cmdLint: "Lint Command",
        cmdLintDesc:
          "Runs Oxlint and ESLint across frontend TypeScript code enforcing accessibility and modern React patterns.",
        description:
          "Comprehensive architectural reference and operational manual for qualityCheck within the SCRIPE ecosystem.",
        intro:
          "Deep architectural dive and developer guide for qualityCheck, detailing operational workflows, parameters, and verification gates.",
        termOutputAnalyze:
          "SCRIPE Engine: Executed successfully for [Analyze]. Generated artifacts verified with 0 warnings.",
        termOutputCheck:
          "SCRIPE Engine: Executed successfully for [Check]. Generated artifacts verified with 0 warnings.",
        termOutputFormat:
          "SCRIPE Engine: Executed successfully for [Format]. Generated artifacts verified with 0 warnings.",
        termOutputLint:
          "SCRIPE Engine: Executed successfully for [Lint]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Quality Check",
      },
      qualityGroup: {
        title: "Quality Gates & Testing",
      },
      qualityTests: {
        cmdE2e: "E2e Command",
        cmdE2eDesc:
          "Executes platform operational workflow for E2e with type-safe parameters, verification gates, and dry-run preview support.",
        cmdStorybook: "Storybook Command",
        cmdStorybookDesc:
          "Executes platform operational workflow for Storybook with type-safe parameters, verification gates, and dry-run preview support.",
        cmdTest: "Test Command",
        cmdTestDesc:
          "Executes platform operational workflow for Test with type-safe parameters, verification gates, and dry-run preview support.",
        description:
          "Comprehensive architectural reference and operational manual for qualityTests within the SCRIPE ecosystem.",
        intro:
          "Deep architectural dive and developer guide for qualityTests, detailing operational workflows, parameters, and verification gates.",
        termOutputE2e:
          "SCRIPE Engine: Executed successfully for [E2e]. Generated artifacts verified with 0 warnings.",
        termOutputSb:
          "SCRIPE Engine: Executed successfully for [Sb]. Generated artifacts verified with 0 warnings.",
        termOutputTestAll:
          "SCRIPE Engine: Executed successfully for [TestAll]. Generated artifacts verified with 0 warnings.",
        termOutputTestBe:
          "SCRIPE Engine: Executed successfully for [TestBe]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Quality Tests",
      },
      scaffBlueprint: {
        cmdInit: "Init Command",
        cmdInitDesc:
          "Executes platform operational workflow for Init with type-safe parameters, verification gates, and dry-run preview support.",
        cmdRebrand: "Rebrand Command",
        cmdRebrandDesc:
          "Executes platform operational workflow for Rebrand with type-safe parameters, verification gates, and dry-run preview support.",
        cmdValidate: "Validate Command",
        cmdValidateDesc:
          "Executes platform operational workflow for Validate with type-safe parameters, verification gates, and dry-run preview support.",
        cmdVerify: "Verify Command",
        cmdVerifyDesc:
          "Executes platform operational workflow for Verify with type-safe parameters, verification gates, and dry-run preview support.",
        description:
          "Comprehensive architectural reference and operational manual for scaffBlueprint within the SCRIPE ecosystem.",
        edgeCompile: "Compile Transition",
        edgeEmit: "Emit Transition",
        edgeValidate: "Validate Transition",
        intro:
          "Deep architectural dive and developer guide for scaffBlueprint, detailing operational workflows, parameters, and verification gates.",
        nodeAst: "Ast Node",
        nodeBp: "Bp Node",
        nodeDisk: "Disk Node",
        nodeSchema: "Schema Node",
        termOutputInit:
          "SCRIPE Engine: Executed successfully for [Init]. Generated artifacts verified with 0 warnings.",
        termOutputRebrand:
          "SCRIPE Engine: Executed successfully for [Rebrand]. Generated artifacts verified with 0 warnings.",
        termOutputVal:
          "SCRIPE Engine: Executed successfully for [Val]. Generated artifacts verified with 0 warnings.",
        termOutputVerify:
          "SCRIPE Engine: Executed successfully for [Verify]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Scaff Blueprint",
      },
      scaffModule: {
        cmdAddBgService: "AddBgService Command",
        cmdAddBgServiceDesc:
          "Adds an IAutoRegisteredJob soft-delete cleanup background worker service to an existing module.",
        cmdNewFeature: "NewFeature Command",
        cmdNewFeatureDesc:
          "Scaffolds a complete vertical CRUD slice: Entity, Repository, AstraFlow CQRS handlers, Controller, and Next.js View.",
        cmdNewModule: "NewModule Command",
        cmdNewModuleDesc:
          "Generates a full Clean Architecture module: Domain, Application, Infrastructure, WebAPI, and Next.js submodule.",
        cmdRemoveBgService: "RemoveBgService Command",
        cmdRemoveBgServiceDesc:
          "Safely removes the background worker service and unwires its DI registrations from the module.",
        cmdRemoveFeature: "RemoveFeature Command",
        cmdRemoveFeatureDesc:
          "Safely deletes an entity and its associated handlers, repository, controller, and frontend view.",
        cmdRemoveModule: "RemoveModule Command",
        cmdRemoveModuleDesc:
          "Deletes module directories and safely unbinds project references from .slnx, API, and DI container.",
        cmdScaffoldFull: "ScaffoldFull Command",
        cmdScaffoldFullDesc:
          "Scaffolds a comprehensive enterprise module with entities, seeders, background jobs, webhooks, and tests.",
        description:
          "Comprehensive architectural reference and operational manual for scaffModule within the SCRIPE ecosystem.",
        edgeDdd: "Ddd Transition",
        edgeMvvm: "Mvvm Transition",
        edgeWire: "Wire Transition",
        intro:
          "Deep architectural dive and developer guide for scaffModule, detailing operational workflows, parameters, and verification gates.",
        nodeBackend: "Backend Node",
        nodeCli: "Cli Node",
        nodeDi: "Di Node",
        nodeFrontend: "Frontend Node",
        termOutputDry:
          "SCRIPE Engine: Executed successfully for [Dry]. Generated artifacts verified with 0 warnings.",
        termOutputFeat:
          "SCRIPE Engine: Executed successfully for [Feat]. Generated artifacts verified with 0 warnings.",
        termOutputFull:
          "SCRIPE Engine: Executed successfully for [Full]. Generated artifacts verified with 0 warnings.",
        termOutputRemove:
          "SCRIPE Engine: Executed successfully for [Remove]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Scaff Module",
      },
      scaffoldingGroup: {
        title: "Scaffolding & Architecture",
      },
      secAudit: {
        cmdAudit: "Audit Command",
        cmdAuditDesc:
          "Executes platform operational workflow for Audit with type-safe parameters, verification gates, and dry-run preview support.",
        cmdCors: "Cors Command",
        cmdCorsDesc:
          "Executes platform operational workflow for Cors with type-safe parameters, verification gates, and dry-run preview support.",
        cmdLicense: "License Command",
        cmdLicenseDesc:
          "Executes platform operational workflow for License with type-safe parameters, verification gates, and dry-run preview support.",
        cmdPermAudit: "PermAudit Command",
        cmdPermAuditDesc:
          "Executes platform operational workflow for PermAudit with type-safe parameters, verification gates, and dry-run preview support.",
        cmdSecretScan: "SecretScan Command",
        cmdSecretScanDesc:
          "Executes platform operational workflow for SecretScan with type-safe parameters, verification gates, and dry-run preview support.",
        cmdSecretsGen: "SecretsGen Command",
        cmdSecretsGenDesc:
          "Executes platform operational workflow for SecretsGen with type-safe parameters, verification gates, and dry-run preview support.",
        description:
          "Comprehensive architectural reference and operational manual for secAudit within the SCRIPE ecosystem.",
        edgeDepScan: "DepScan Transition",
        edgeScan: "Scan Transition",
        edgeValidate: "Validate Transition",
        intro:
          "Deep architectural dive and developer guide for secAudit, detailing operational workflows, parameters, and verification gates.",
        nodeAst: "Ast Node",
        nodeGate: "Gate Node",
        nodeSource: "Source Node",
        nodeTrivy: "Trivy Node",
        termOutputAudit:
          "SCRIPE Engine: Executed successfully for [Audit]. Generated artifacts verified with 0 warnings.",
        termOutputPerm:
          "SCRIPE Engine: Executed successfully for [Perm]. Generated artifacts verified with 0 warnings.",
        termOutputScan:
          "SCRIPE Engine: Executed successfully for [Scan]. Generated artifacts verified with 0 warnings.",
        termOutputSecrets:
          "SCRIPE Engine: Executed successfully for [Secrets]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Sec Audit",
      },
      secGroup: {
        title: "Enterprise Crypto & Security",
      },
      tenantMgmt: {
        cmdTenantClone: "TenantClone Command",
        cmdTenantCloneDesc:
          "Executes platform operational workflow for TenantClone with type-safe parameters, verification gates, and dry-run preview support.",
        cmdTenantExport: "TenantExport Command",
        cmdTenantExportDesc:
          "Executes platform operational workflow for TenantExport with type-safe parameters, verification gates, and dry-run preview support.",
        cmdTenantList: "TenantList Command",
        cmdTenantListDesc:
          "Executes platform operational workflow for TenantList with type-safe parameters, verification gates, and dry-run preview support.",
        cmdTenantVerify: "TenantVerify Command",
        cmdTenantVerifyDesc:
          "Executes platform operational workflow for TenantVerify with type-safe parameters, verification gates, and dry-run preview support.",
        description:
          "Comprehensive architectural reference and operational manual for tenantMgmt within the SCRIPE ecosystem.",
        edgeIsolate: "Isolate Transition",
        edgeResolve: "Resolve Transition",
        edgeScope: "Scope Transition",
        intro:
          "Deep architectural dive and developer guide for tenantMgmt, detailing operational workflows, parameters, and verification gates.",
        nodeDb: "Db Node",
        nodeFilter: "Filter Node",
        nodeGate: "Gate Node",
        nodeReq: "Req Node",
        termOutputClone:
          "SCRIPE Engine: Executed successfully for [Clone]. Generated artifacts verified with 0 warnings.",
        termOutputExport:
          "SCRIPE Engine: Executed successfully for [Export]. Generated artifacts verified with 0 warnings.",
        termOutputList:
          "SCRIPE Engine: Executed successfully for [List]. Generated artifacts verified with 0 warnings.",
        termOutputVerify:
          "SCRIPE Engine: Executed successfully for [Verify]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Tenant Mgmt",
      },
      tenantsGroup: {
        title: "Multi-Tenancy & Performance",
      },
      title: "CLI Tools",
    },
    studio: {
      astraflow: {
        aBaseline: "Save a baseline.",
        aBaselineGet: "Fetch one baseline by name (JSON).",
        aBaselines: "List saved baselines.",
        aCommands: "Catalog of available commands used to build the forms.",
        aCompare: "Compare the current code with a baseline.",
        aDoctor: "Run the doctor checks.",
        aExport: "Write the export bundle.",
        aInstall: "Install AstraFlow.Cli.",
        aPreview: "Preview the exact CLI line without running it.",
        aRun: "Run a command; output streams to the Studio terminal.",
        aStatus: "Installed vs pinned AstraFlow CLI version.",
        aUninstall: "Uninstall AstraFlow.Cli.",
        aUpdate: "Update AstraFlow.Cli.",
        apiIntro:
          "The Studio page talks to the Studio engine through authenticated endpoints under /api. They wrap the same CLI functionality, so you can script them too.",
        bCompare: "Compare now",
        bCompareD:
          "Reports the current code and diffs it against the selected baseline, listing what was added and what was removed.",
        bDownload: "Download JSON",
        bDownloadD: "Downloads the stored baseline report as a JSON file.",
        bIntro:
          "The Baselines tab is the visual front end of baseline, baselines and compare. Baselines are stored in .scripe/astraflow/baselines.",
        bList: "List",
        bListD: "Shows every saved baseline.",
        bNote:
          "Because item ids contain line numbers, a single inserted line can appear as one removed and one added entry. Save a fresh baseline after large edits.",
        bSave: "Save",
        bSaveD:
          "Saves a new baseline from the current code under a name you choose (letters, digits, dot, dash, underscore; max 64).",
        dChecks: "Checks performed",
        dChecksD:
          ".NET SDK; CLI installed and in sync; package family lockstep; central package management with no hardcoded versions; generator isolation (PrivateAssets=all); legacy MediatR/AutoMapper references.",
        dIntro:
          "The Doctor tab runs the same checks as scripe astraflow doctor and lists each as pass, warn or fail. Where an automatic repair exists, the check offers Run fix.",
        dReal:
          "On this repository every check passes except one warning: 1 file(s) still reference MediatR or AutoMapper.",
        description:
          "Tour of the AstraFlow page in SCRIPE Studio: Workbench, Graph viewer, Baselines and Doctor tabs, plus the engine API behind them.",
        eTab: "Tab",
        flowTitle: "Page structure",
        gCap: "Per-section item cap",
        gCapD: "Choose 100, 250, 500 or 1000 items per section to keep large graphs responsive.",
        gDownloads: "Downloads",
        gDownloadsD:
          "SVG, PNG, Mermaid (filtered to what is shown), the full .mmd, DOT, and a copy button.",
        gGen: "Generate",
        gGenD:
          "Inputs: path, direction (TB or LR) and cluster. Runs the graph command and loads the result into the viewer.",
        gIntro:
          "The Graph tab generates the handler and mapping graph and shows it in an interactive viewer that follows the active Studio theme. On SCRIPE-Backend/src the graph is about 972 lines, so the viewer can cap how many items each section draws.",
        gNav: "Zoom, pan, fit, fullscreen",
        gNavD: "Navigate large graphs with zoom, pan, a fit-to-view button and a fullscreen mode.",
        gTheme: "Theme-aware viewer",
        gThemeD: "Colors follow the active Studio theme, so light and dark both stay readable.",
        gToggles: "Section toggles",
        gTogglesD: "Show or hide each section of the graph independently.",
        groupTitle: "AstraFlow",
        hApi: "Engine API",
        hBaselines: "Baselines tab",
        hDoctor: "Doctor tab",
        hGraph: "Graph tab",
        hResult: "Structured result view",
        hSteps: "Quick tour",
        hWorkbench: "Workbench tab",
        intro:
          "SCRIPE Studio exposes the whole AstraFlow CLI integration on one page, /astraflow, reachable from the sidebar under Infrastructure > AstraFlow. It has four tabs: Workbench, Graph, Baselines and Doctor. Everything it does is the same scripe astraflow functionality documented on the AstraFlow CLI page, so results are identical to the terminal.",
        introVersions:
          "Studio package version is 5.1.0 and CLI 5.1.0. The pinned AstraFlow package family is shown on the Workbench so you can see which version install and update will use.",
        nBaselines: "Baselines",
        nDoctor: "Doctor",
        nGraph: "Graph",
        nPage: "/astraflow",
        nWarn:
          "Studio adds no analysis of its own. Limits such as line-number ids, the text-token scan and the roughly 25 second scan on SCRIPE-Backend/src apply here exactly as described on the AstraFlow CLI page.",
        nWarnTitle: "Same results as the terminal",
        nWorkbench: "Workbench",
        rCards: "Section cards",
        rCardsD:
          "One card per report section (handlers, notifications, mappings, projections) with its item count.",
        rCsv: "CSV download",
        rCsvD: "Exports the currently filtered items as a CSV file.",
        rFilters: "Type and module filters",
        rFiltersD: "Narrow the list to one item type or one module.",
        rFindings: "Findings by severity",
        rFindingsD: "Findings (code, severity, subject, message) are grouped by severity.",
        rIntro:
          "Report-shaped results (sections of items plus findings) are rendered as cards instead of raw JSON, and the raw output is always one click away.",
        rPaging: "Paging",
        rPagingD: "Large result sets (the backend has hundreds of handlers) are paged.",
        rRaw: "Raw view and download",
        rRawD: "Switch to the unprocessed output and download it as a file.",
        rSearch: "Search",
        rSearchD: "Free-text search across item ids, sources and details.",
        s1c: "Choose Infrastructure > AstraFlow in the Studio sidebar (route /astraflow). If the CLI is missing, install it from the Workbench.",
        s1t: "Open the page",
        s2c: "In Workbench pick report, leave the default path, press Run and filter the section cards.",
        s2t: "Run a report",
        s3c: "Open Baselines, name it before-refactor and save. Change code, then press Compare now.",
        s3t: "Save a baseline",
        s4c: "Open Graph, choose direction and cluster, generate, then lower the per-section cap if the view is crowded.",
        s4t: "Look at the graph",
        thBehavior: "Behavior",
        thControl: "Control",
        thMethod: "Method",
        thPath: "Path",
        thPurpose: "Purpose",
        title: "AstraFlow",
        wExport: "Export bundle card",
        wExportD:
          "Runs export and writes every report, graph, scan and validate file into one folder (reports/astraflow/<timestamp> by default).",
        wForm: "Command form",
        wFormD:
          "One form per command with the same parameters as the CLI (path, output format, detail, --out and so on).",
        wIntro:
          "The Workbench runs any scripe astraflow command from a form. Each command has its own form, and a live line shows the exact CLI command being built so you can copy it into a terminal or script.",
        wLive: "Live CLI line",
        wLiveD: "Shows the command exactly as it will run and can be copied with one click.",
        wPinned: "Pinned package family",
        wPinnedD:
          "Lists the AstraFlow package versions pinned in Directory.Packages.props, the same data as scripe astraflow versions.",
        wRun: "Run",
        wRunD:
          "Runs the command and renders the structured result view below. Output is also streamed to the Studio terminal.",
        wTerm: "Open in terminal",
        wTermD: "Opens the Studio terminal with the command so you can run or edit it there.",
      },
      codegenGroup: {
        title: "Generators & Artifact Catalog",
      },
      configGroup: {
        title: "Environment & Package Explorer",
      },
      coreGroup: {
        title: "Studio Core & Architecture",
      },
      dashboard: {
        description:
          "Comprehensive architectural reference and operational manual for dashboard within the SCRIPE ecosystem.",
        edgePoll: "Poll Transition",
        edgeProbe: "Probe Transition",
        edgeStream: "Stream Transition",
        intro:
          "Deep architectural dive and developer guide for dashboard, detailing operational workflows, parameters, and verification gates.",
        nodeHealth: "Health Node",
        nodeHub: "Hub Node",
        nodeMetrics: "Metrics Node",
        nodeWorkers: "Workers Node",
        termOutputHealth:
          "SCRIPE Engine: Executed successfully for [Health]. Generated artifacts verified with 0 warnings.",
        termOutputTelemetry:
          "SCRIPE Engine: Executed successfully for [Telemetry]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Dashboard",
      },
      database: {
        description:
          "Comprehensive architectural reference and operational manual for database within the SCRIPE ecosystem.",
        edgeMigrate: "Migrate Transition",
        edgePlan: "Plan Transition",
        intro:
          "Deep architectural dive and developer guide for database, detailing operational workflows, parameters, and verification gates.",
        nodeEf: "Ef Node",
        nodePg: "Pg Node",
        nodeSqlServer: "SqlServer Node",
        nodeUi: "Ui Node",
        termOutputMig:
          "SCRIPE Engine: Executed successfully for [Mig]. Generated artifacts verified with 0 warnings.",
        termOutputSeed:
          "SCRIPE Engine: Executed successfully for [Seed]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Database",
      },
      designGroup: {
        title: "Visual Domain & Schema Design",
      },
      docker: {
        description:
          "Comprehensive architectural reference and operational manual for docker within the SCRIPE ecosystem.",
        edgeApi: "Api Transition",
        edgeDeploy: "Deploy Transition",
        edgeOrch: "Orch Transition",
        intro:
          "Deep architectural dive and developer guide for docker, detailing operational workflows, parameters, and verification gates.",
        nodeCompose: "Compose Node",
        nodeSocket: "Socket Node",
        nodeStudio: "Studio Node",
        nodeSwarm: "Swarm Node",
        termOutputTopology:
          "SCRIPE Engine: Executed successfully for [Topology]. Generated artifacts verified with 0 warnings.",
        termOutputVolumes:
          "SCRIPE Engine: Executed successfully for [Volumes]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Docker",
      },
      engineApi: {
        description:
          "Comprehensive architectural reference and operational manual for engineApi within the SCRIPE ecosystem.",
        edgeBidirectional: "Bidirectional Transition",
        edgeHandle: "Handle Transition",
        edgeHttp: "Http Transition",
        intro:
          "Deep architectural dive and developer guide for engineApi, detailing operational workflows, parameters, and verification gates.",
        nodeClient: "Client Node",
        nodeDispatcher: "Dispatcher Node",
        nodeRest: "Rest Node",
        nodeWs: "Ws Node",
        termOutputRest:
          "SCRIPE Engine: Executed successfully for [Rest]. Generated artifacts verified with 0 warnings.",
        termOutputWs:
          "SCRIPE Engine: Executed successfully for [Ws]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Engine Api",
      },
      enterpriseCrypto: {
        description:
          "Comprehensive architectural reference and operational manual for enterpriseCrypto within the SCRIPE ecosystem.",
        edgeEncrypt: "Encrypt Transition",
        edgeWrapDek: "WrapDek Transition",
        edgeWrapKek: "WrapKek Transition",
        intro:
          "Deep architectural dive and developer guide for enterpriseCrypto, detailing operational workflows, parameters, and verification gates.",
        nodeDek: "Dek Node",
        nodeFields: "Fields Node",
        nodeKek: "Kek Node",
        nodeMaster: "Master Node",
        termOutputKeystore:
          "SCRIPE Engine: Executed successfully for [Keystore]. Generated artifacts verified with 0 warnings.",
        termOutputRotate:
          "SCRIPE Engine: Executed successfully for [Rotate]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Enterprise Crypto",
      },
      environment: {
        description:
          "Comprehensive architectural reference and operational manual for environment within the SCRIPE ecosystem.",
        edgeDecrypt: "Decrypt Transition",
        edgeMerge: "Merge Transition",
        edgeValidate: "Validate Transition",
        intro:
          "Deep architectural dive and developer guide for environment, detailing operational workflows, parameters, and verification gates.",
        nodeAppSettings: "AppSettings Node",
        nodeEnv: "Env Node",
        nodeSchema: "Schema Node",
        nodeVault: "Vault Node",
        termOutputMask:
          "SCRIPE Engine: Executed successfully for [Mask]. Generated artifacts verified with 0 warnings.",
        termOutputMatrix:
          "SCRIPE Engine: Executed successfully for [Matrix]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Environment",
      },
      generators: {
        description:
          "Comprehensive architectural reference and operational manual for generators within the SCRIPE ecosystem.",
        edgeCompile: "Compile Transition",
        edgeEmit: "Emit Transition",
        edgeSelect: "Select Transition",
        intro:
          "Deep architectural dive and developer guide for generators, detailing operational workflows, parameters, and verification gates.",
        nodeArtifacts: "Artifacts Node",
        nodeGenerator: "Generator Node",
        nodeTemplates: "Templates Node",
        nodeWizard: "Wizard Node",
        termOutputCatalog:
          "SCRIPE Engine: Executed successfully for [Catalog]. Generated artifacts verified with 0 warnings.",
        termOutputEvolve:
          "SCRIPE Engine: Executed successfully for [Evolve]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Generators",
      },
      internalsGroup: {
        title: "Engine Internals & API Protocol",
      },
      liveIde: {
        description:
          "Comprehensive architectural reference and operational manual for liveIde within the SCRIPE ecosystem.",
        edgePersist: "Persist Transition",
        edgeStream: "Stream Transition",
        edgeTransform: "Transform Transition",
        intro:
          "Deep architectural dive and developer guide for liveIde, detailing operational workflows, parameters, and verification gates.",
        nodeAst: "Ast Node",
        nodeCanvas: "Canvas Node",
        nodeDisk: "Disk Node",
        nodeMonaco: "Monaco Node",
        termOutputDiff:
          "SCRIPE Engine: Executed successfully for [Diff]. Generated artifacts verified with 0 warnings.",
        termOutputPreview:
          "SCRIPE Engine: Executed successfully for [Preview]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Live Ide",
      },
      localization: {
        description:
          "Comprehensive architectural reference and operational manual for localization within the SCRIPE ecosystem.",
        edgeSeed: "Seed Transition",
        edgeSync: "Sync Transition",
        edgeValidate: "Validate Transition",
        intro:
          "Deep architectural dive and developer guide for localization, detailing operational workflows, parameters, and verification gates.",
        nodeEditor: "Editor Node",
        nodeEn: "En Node",
        nodeLocales: "Locales Node",
        nodeParity: "Parity Node",
        termOutputEditor:
          "SCRIPE Engine: Executed successfully for [Editor]. Generated artifacts verified with 0 warnings.",
        termOutputMatrix:
          "SCRIPE Engine: Executed successfully for [Matrix]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Localization",
      },
      modules: {
        description:
          "Comprehensive architectural reference and operational manual for modules within the SCRIPE ecosystem.",
        edgeDdd: "Ddd Transition",
        edgeDispatch: "Dispatch Transition",
        edgeImpl: "Impl Transition",
        intro:
          "Deep architectural dive and developer guide for modules, detailing operational workflows, parameters, and verification gates.",
        nodeApp: "App Node",
        nodeDomain: "Domain Node",
        nodeInfra: "Infra Node",
        nodeWeb: "Web Node",
        termOutputGraph:
          "SCRIPE Engine: Executed successfully for [Graph]. Generated artifacts verified with 0 warnings.",
        termOutputScaff:
          "SCRIPE Engine: Executed successfully for [Scaff]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Modules",
      },
      monitoring: {
        description:
          "Comprehensive architectural reference and operational manual for monitoring within the SCRIPE ecosystem.",
        edgeEmit: "Emit Transition",
        edgeExport: "Export Transition",
        edgeRender: "Render Transition",
        intro:
          "Deep architectural dive and developer guide for monitoring, detailing operational workflows, parameters, and verification gates.",
        nodeCollector: "Collector Node",
        nodeDashboard: "Dashboard Node",
        nodeOtel: "Otel Node",
        nodeService: "Service Node",
        termOutputMetrics:
          "SCRIPE Engine: Executed successfully for [Metrics]. Generated artifacts verified with 0 warnings.",
        termOutputTrace:
          "SCRIPE Engine: Executed successfully for [Trace]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Monitoring",
      },
      opsGroup: {
        title: "Servers & Container Ops",
      },
      overview: {
        description:
          "Comprehensive architectural reference and operational manual for overview within the SCRIPE ecosystem.",
        edgeFs: "Fs Transition",
        edgeRpc: "Rpc Transition",
        edgeWs: "Ws Transition",
        intro:
          "Deep architectural dive and developer guide for overview, detailing operational workflows, parameters, and verification gates.",
        nodeEngine: "Engine Node",
        nodeIpc: "Ipc Node",
        nodeMonorepo: "Monorepo Node",
        nodeUi: "Ui Node",
        termOutputBuild:
          "SCRIPE Engine: Executed successfully for [Build]. Generated artifacts verified with 0 warnings.",
        termOutputDaemon:
          "SCRIPE Engine: Executed successfully for [Daemon]. Generated artifacts verified with 0 warnings.",
        termOutputStart:
          "SCRIPE Engine: Executed successfully for [Start]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Overview",
      },
      packages: {
        description:
          "Comprehensive architectural reference and operational manual for packages within the SCRIPE ecosystem.",
        edgeAudit: "Audit Transition",
        edgeResolveDotnet: "ResolveDotnet Transition",
        edgeResolveNode: "ResolveNode Transition",
        intro:
          "Deep architectural dive and developer guide for packages, detailing operational workflows, parameters, and verification gates.",
        nodeManifest: "Manifest Node",
        nodeNuget: "Nuget Node",
        nodePnpm: "Pnpm Node",
        nodeSbom: "Sbom Node",
        termOutputCve:
          "SCRIPE Engine: Executed successfully for [Cve]. Generated artifacts verified with 0 warnings.",
        termOutputDeps:
          "SCRIPE Engine: Executed successfully for [Deps]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Packages",
      },
      persistGroup: {
        title: "Database & Multi-DB Management",
      },
      propBuilder: {
        description:
          "Comprehensive architectural reference and operational manual for propBuilder within the SCRIPE ecosystem.",
        edgeEmit: "Emit Transition",
        edgeInfer: "Infer Transition",
        edgeParse: "Parse Transition",
        intro:
          "Deep architectural dive and developer guide for propBuilder, detailing operational workflows, parameters, and verification gates.",
        nodeDsl: "Dsl Node",
        nodeEntity: "Entity Node",
        nodeInput: "Input Node",
        nodeValidators: "Validators Node",
        termOutputBitwise:
          "SCRIPE Engine: Executed successfully for [Bitwise]. Generated artifacts verified with 0 warnings.",
        termOutputDsl:
          "SCRIPE Engine: Executed successfully for [Dsl]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Prop Builder",
      },
      qualityArch: {
        description:
          "Comprehensive architectural reference and operational manual for qualityArch within the SCRIPE ecosystem.",
        edgeEnforce: "Enforce Transition",
        edgeLint: "Lint Transition",
        edgeMap: "Map Transition",
        intro:
          "Deep architectural dive and developer guide for qualityArch, detailing operational workflows, parameters, and verification gates.",
        nodeGate: "Gate Node",
        nodeParser: "Parser Node",
        nodeReport: "Report Node",
        nodeRules: "Rules Node",
        termOutputAst:
          "SCRIPE Engine: Executed successfully for [Ast]. Generated artifacts verified with 0 warnings.",
        termOutputHeat:
          "SCRIPE Engine: Executed successfully for [Heat]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Quality Arch",
      },
      qualityGroup: {
        title: "Architecture & Testing Governance",
      },
      schemaDesigner: {
        description:
          "Comprehensive architectural reference and operational manual for schemaDesigner within the SCRIPE ecosystem.",
        edgeAst: "Ast Transition",
        edgeCard: "Card Transition",
        edgeSync: "Sync Transition",
        intro:
          "Deep architectural dive and developer guide for schemaDesigner, detailing operational workflows, parameters, and verification gates.",
        nodeCanvas: "Canvas Node",
        nodeCodegen: "Codegen Node",
        nodeEfCore: "EfCore Node",
        nodeRelations: "Relations Node",
        termOutputDiff:
          "SCRIPE Engine: Executed successfully for [Diff]. Generated artifacts verified with 0 warnings.",
        termOutputErd:
          "SCRIPE Engine: Executed successfully for [Erd]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Schema Designer",
      },
      secGroup: {
        title: "Security, Tenants & Locales",
      },
      secTenants: {
        description:
          "Comprehensive architectural reference and operational manual for secTenants within the SCRIPE ecosystem.",
        edgeAuthorize: "Authorize Transition",
        edgeBind: "Bind Transition",
        edgeEnforce: "Enforce Transition",
        intro:
          "Deep architectural dive and developer guide for secTenants, detailing operational workflows, parameters, and verification gates.",
        nodePerms: "Perms Node",
        nodeQueryFilter: "QueryFilter Node",
        nodeRoles: "Roles Node",
        nodeTenant: "Tenant Node",
        termOutputIsolation:
          "SCRIPE Engine: Executed successfully for [Isolation]. Generated artifacts verified with 0 warnings.",
        termOutputPbac:
          "SCRIPE Engine: Executed successfully for [Pbac]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Sec Tenants",
      },
      servers: {
        description:
          "Comprehensive architectural reference and operational manual for servers within the SCRIPE ecosystem.",
        edgeWatch: "Watch Transition",
        intro:
          "Deep architectural dive and developer guide for servers, detailing operational workflows, parameters, and verification gates.",
        nodeApi: "Api Node",
        nodeDocs: "Docs Node",
        nodeSuper: "Super Node",
        nodeWeb: "Web Node",
        termOutputRestart:
          "SCRIPE Engine: Executed successfully for [Restart]. Generated artifacts verified with 0 warnings.",
        termOutputSuper:
          "SCRIPE Engine: Executed successfully for [Super]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Servers",
      },
      termPalette: {
        description:
          "Comprehensive architectural reference and operational manual for termPalette within the SCRIPE ecosystem.",
        edgeDispatch: "Dispatch Transition",
        edgeSearch: "Search Transition",
        edgeTrigger: "Trigger Transition",
        intro:
          "Deep architectural dive and developer guide for termPalette, detailing operational workflows, parameters, and verification gates.",
        nodeExec: "Exec Node",
        nodeFuzzy: "Fuzzy Node",
        nodeHotkey: "Hotkey Node",
        nodePalette: "Palette Node",
        termOutputMacro:
          "SCRIPE Engine: Executed successfully for [Macro]. Generated artifacts verified with 0 warnings.",
        termOutputPalette:
          "SCRIPE Engine: Executed successfully for [Palette]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Term Palette",
      },
      terminalGroup: {
        title: "Command Palette & Monitoring",
      },
      testing: {
        description:
          "Comprehensive architectural reference and operational manual for testing within the SCRIPE ecosystem.",
        edgeE2e: "E2e Transition",
        edgeReport: "Report Transition",
        edgeUnit: "Unit Transition",
        intro:
          "Deep architectural dive and developer guide for testing, detailing operational workflows, parameters, and verification gates.",
        nodeCoverage: "Coverage Node",
        nodePlaywright: "Playwright Node",
        nodeRunner: "Runner Node",
        nodeVitest: "Vitest Node",
        termOutputE2e:
          "SCRIPE Engine: Executed successfully for [E2e]. Generated artifacts verified with 0 warnings.",
        termOutputRun:
          "SCRIPE Engine: Executed successfully for [Run]. Generated artifacts verified with 0 warnings.",
        termTitle: "Interactive CLI & Terminal Simulation",
        title: "Testing",
      },
      title: "SCRIPE Studio",
    },
  },
};
