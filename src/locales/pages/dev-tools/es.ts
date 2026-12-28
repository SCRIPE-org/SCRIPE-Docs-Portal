/**
 * Docs page locale — ES
 * Developer Tools & Studio Documentation
 */
export const es = {
  devTools: {
    cli: {
      astraflow: {
        ciIntro:
          "Dos puertas habituales: hacer fallar el pipeline cuando cambia inesperadamente la superficie de handlers y publicar SARIF para que los hallazgos aparezcan en el escaneo de código.",
        ciNote:
          "El archivo de línea base está en .scripe/astraflow/baselines/. Confírmelo en el repositorio (o restáurelo como artefacto de CI) para que compare tenga con qué comparar.",
        dBaseline:
          "Genera un informe JSON y lo guarda como línea base con nombre en .scripe/astraflow/baselines/<name>.json.",
        dBaselines: "Lista las líneas base guardadas.",
        dCompare:
          "Genera un informe nuevo y lo compara con una línea base guardada. Con --fail-on-change se convierte en una puerta de CI que sale con 1 si algo se añadió o eliminó.",
        dDiff:
          "Compara dos informes JSON por sus conjuntos section:id y lista lo añadido y lo eliminado.",
        dDoctor:
          "Comprueba el SDK de .NET, si la CLI está instalada y sincronizada, la sincronía de la familia de paquetes, la gestión central de paquetes sin versiones fijas en código, el aislamiento de generadores (PrivateAssets=all) y referencias heredadas a MediatR/AutoMapper.",
        dExport:
          "Escribe todos los formatos de informe (json, md, sarif, txt), ambos formatos de grafo (mmd, dot), scan.json y validate.json en una carpeta, por defecto reports/astraflow/<timestamp>.",
        dGraph: "Exporta el grafo de handlers y mapeos como Mermaid (por defecto) o DOT.",
        dInspect:
          "Inspecciona handlers, notificaciones, mapeos o proyecciones. Pase uno de los cuatro tipos y/o una ruta; sin tipo se informan todas las secciones.",
        dInstall:
          "Restaura las herramientas locales desde el manifiesto raíz. Si las versiones de los paquetes y de la CLI difieren, el comando se detiene sin recurrir a la herramienta global.",
        dReport:
          "Genera el informe completo de AstraFlow: handlers, notificaciones, mapeos, proyecciones y hallazgos.",
        dRun: "Ejecuta cualquier comando sin procesar de AstraFlow CLI. Todo lo que sigue a -- se reenvía a astraflow sin cambios.",
        dScan:
          "Escanea archivos .cs y .csproj en busca de uso de MediatR y AutoMapper que pueda migrarse a AstraFlow.",
        dStatus: "Muestra la versión instalada de AstraFlow CLI junto a la versión fijada.",
        dUninstall:
          "Elimina la herramienta global solo en modo independiente. Quitar una herramienta del proyecto requiere revisar el cambio en el manifiesto.",
        dUpdate:
          "Tras actualizar ambos manifiestos, restaura las herramientas del proyecto y comprueba scripe astraflow status. El modo independiente rechaza las versiones anteriores y la sustitución de versiones desconocidas.",
        dValidate:
          "Valida los registros y planes de mapeo de AstraFlow. El código de salida es 1 solo cuando la ruta no existe o un destino .json no es JSON válido.",
        dVersions: "Lista las versiones fijadas de la familia de paquetes AstraFlow.",
        description:
          "Instale, invoque y automatice la herramienta dotnet AstraFlow.Cli con scripe astraflow: inspect, validate, report, diff, graph, scan, líneas base, puerta de comparación en CI, paquete de exportación y doctor.",
        eAstra:
          "Cualquier comando passthrough: el código de salida de astraflow se propaga sin cambios.",
        eBaseline:
          "baseline / compare: nombre de línea base inválido o falló el informe subyacente.",
        eBaselineChange: "Instantánea guardada",
        eChangeCompare: "Añadido / eliminado",
        eCompare:
          "compare --fail-on-change: el informe difiere de la línea base. También si el nombre es inválido o el archivo de la línea base no existe.",
        eCompareExport: "Paquete de evidencias",
        eDoctor:
          "doctor: al menos una comprobación tiene estado fail. Las advertencias no cambian el código de salida.",
        eExport: "export: falló al menos una entrada de exportación.",
        eInstallBaseline: "Versión fijada",
        eOk: "Éxito.",
        eValidate: "validate: solo cuando la ruta no existe o un destino .json no es válido.",
        fAfter: "Informe JSON posterior (obligatorio).",
        fBefore: "Informe JSON anterior (obligatorio).",
        fCluster: "Agrupa los nodos del grafo en clústeres por módulo.",
        fDetail: "Incluye filas detalladas en la salida de la inspección.",
        fDirection: "Dirección del diseño: TB (arriba abajo) o LR (izquierda a derecha).",
        fDry: "Imprime el comando subyacente en lugar de ejecutarlo.",
        fFail: "Sale con 1 si algo se añadió o eliminó respecto a la línea base (puerta de CI).",
        fFormat: "Formato del grafo: mermaid o dot. Predeterminado de AstraFlow: mermaid.",
        fJson: "Emite JSON legible por máquina.",
        fKind:
          "handlers, notifications, mappings o projections, opcionalmente seguido de una ruta.",
        fName:
          "Nombre de la línea base. Letras, dígitos, punto, guion o guion bajo (máx. 64). Por defecto: baseline.",
        fNone: "Este comando no acepta parámetros.",
        fOut: "Guarda la salida en este archivo.",
        fOutDir: "Carpeta de salida. Por defecto: reports/astraflow/<timestamp>.",
        fOutputAll:
          "Formato de salida: json, markdown, sarif o text. Predeterminado de AstraFlow: json.",
        fOutputCompare: "Formato de salida: json, markdown o text. Sin él se imprime un resumen.",
        fOutputNoSarif:
          "Formato de salida: json, markdown o text. Predeterminado de AstraFlow: json.",
        fPath: "Carpeta o archivo a analizar. Por defecto: SCRIPE-Backend.",
        fRawArgs: "Argumentos sin procesar reenviados a astraflow (obligatorios, tras --).",
        fToolVer:
          "En el proyecto, omite esta opción o usa la versión fijada. En modo independiente, la instalación y la actualización requieren una versión estable explícita (X.Y.Z).",
        flowIntro:
          "Instale una vez, guarde una línea base antes de refactorizar, cambie el código, compare para ver exactamente qué handlers, notificaciones, mapeos o proyecciones se añadieron o eliminaron, y exporte el paquete completo de evidencias.",
        groupTitle: "AstraFlow",
        hCi: "Recetas de CI",
        hExit: "Códigos de salida",
        hFlow: "Flujo de trabajo recomendado",
        hJson: "Estructura del informe JSON",
        hLifecycle: "Comandos de ciclo de vida",
        hMap: "Mapa de comandos",
        hPassthrough: "Comandos de análisis (passthrough)",
        hTerm: "Pruébalo",
        hTrouble: "Advertencias y solución de problemas",
        hWorkflows: "Comandos de flujo de trabajo de SCRIPE",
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
          "Usa scripe astraflow para revisar los controladores, las notificaciones, las asignaciones y las proyecciones de SCRIPE-Backend. En cada actualización, fija la versión estable compatible más reciente tanto para todos los paquetes AstraFlow en SCRIPE-Backend/Directory.Packages.props como para AstraFlow.Cli en el archivo .config/dotnet-tools.json de la raíz del repositorio. Ejecuta dotnet tool restore desde la raíz para restaurar la herramienta local.",
        intro2:
          "Hay tres familias de comandos: ciclo de vida (install, update, uninstall, status, versions), passthrough (inspect, validate, report, diff, graph, scan, run) y flujos de trabajo de SCRIPE (baseline, baselines, compare, export, doctor). Todo está disponible también de forma visual en SCRIPE Studio, en la página AstraFlow.",
        jsonIntro:
          "Todos los informes JSON de AstraFlow CLI tienen la misma estructura, sobre la que se construyen baseline, compare y la vista de resultados de Studio. diff compara los ids de elemento como conjuntos <section>:<id>.",
        kLifecycle: "Ciclo de vida",
        kPassthrough: "Passthrough",
        kWorkflow: "Flujo de trabajo",
        nBaseline: "baseline",
        nChange: "Cambiar código",
        nCompare: "compare",
        nExport: "export",
        nInstall: "install",
        tDry: "Usa --dry-run para ver el comando tras la validación. Consulta las versiones del proyecto con scripe astraflow versions.",
        tDryTitle: "Previsualice antes de ejecutar",
        tIds: "Los ids tienen la forma File.cs:42:request-handler. Insertar o borrar una línea sobre un handler cambia su id, así que diff y compare lo informan como eliminado más añadido aunque el handler no haya cambiado. Trate los pares pequeños de alta/baja en el mismo archivo como ruido y refresque la línea base tras ediciones grandes.",
        tIdsTitle: "Los ids de elemento incluyen números de línea",
        tPath:
          "Los comandos scripe astraflow usan SCRIPE-Backend por defecto, mientras que la herramienta astraflow sin procesar (y scripe astraflow run) usa el directorio actual. Pase una ruta explícita al llamar a run desde otro directorio de trabajo.",
        tPathTitle: "Las rutas predeterminadas difieren",
        tScan:
          "AstraFlow CLI busca los tokens IRequestHandler<, IStreamRequestHandler<, INotificationHandler<, IObjectMappingRule e IProjection<. No hace análisis semántico: los handlers registrados dinámicamente, el código generado o los tokens dentro de comentarios y cadenas no se interpretan como tales.",
        tScanTitle: "La inspección es un escaneo de texto, no Roslyn",
        tTime:
          "En SCRIPE-Backend/src un informe tarda unos 6 segundos, graph unos 4 segundos (972 líneas) y scan unos 25 segundos. Limite la ruta a una carpeta de módulo mientras itera y prefiera export o report en CI frente a ejecuciones repetidas de scan.",
        tTimeTitle: "Escaneos largos en todo el backend",
        tVal: "validate sale con 1 solo cuando falta la ruta de destino o un destino .json no es JSON válido. Los hallazgos del informe no cambian el código de salida, así que lea el array findings (o use SARIF) en lugar de confiar en el estado de salida para controlar la calidad.",
        tValTitle: "Semántica del código de salida de validate",
        termCompare:
          "# 1) Genera un informe ahora. 2) Lo compara con .scripe/astraflow/baselines/before-refactor.json.\n# Con --fail-on-change el código de salida es 1 si algo se añadió o eliminó.\n# Los ids incluyen números de línea: insertar una línea sobre un handler aparece como eliminado + añadido.",
        termDoctor:
          "# En este repositorio todas las comprobaciones pasan salvo una advertencia:\n#   WARN  1 file(s) still reference MediatR or AutoMapper\n# Comprobaciones: SDK de .NET, CLI instalada y sincronizada, sincronía de la familia de paquetes,\n# gestión central de paquetes, aislamiento de generadores, referencias heredadas a MediatR/AutoMapper.",
        termReport:
          "# Medido en SCRIPE-Backend/src (unos 6 segundos):\n#   952 handlers, 5 notificaciones, 6 mapeos, 3 proyecciones\n# La salida es JSON salvo que se indique -o; --out la guarda en un archivo.",
        termScan:
          "# Encuentra uso de MediatR / AutoMapper en archivos .cs y .csproj.\n# Medido en SCRIPE-Backend/src: unos 25 segundos, 1 candidato a migración.",
        termStatus:
          "# Compara la herramienta instalada con la versión fijada en SCRIPE-Backend/Directory.Packages.props.\n# --json imprime los mismos datos para scripts.",
        termTitle: "Sesión de AstraFlow CLI",
        thCode: "Código de salida",
        thCommand: "Comando",
        thDefault: "Predeterminado",
        thDesc: "Descripción",
        thFlag: "Parámetro / Opción",
        thKind: "Tipo",
        thPurpose: "Propósito",
        thType: "Tipo",
        thWhen: "Cuándo",
        title: "AstraFlow CLI",
      },
      archIntel: {
        cmdArchCheck: "Comando ArchCheck",
        cmdArchCheckDesc:
          "Escanea el monorepo contra las invariantes de límites de Arquitectura Limpia, verificando cero dependencias internas ilegales desde Dominio a capas externas.",
        cmdBenchmark: "Comando Benchmark",
        cmdBenchmarkDesc:
          "Ejecuta micro-benchmarks en rutas críticas para detectar regresiones de memoria y rendimiento.",
        cmdDocsSync: "Comando DocsSync",
        cmdDocsSyncDesc:
          "Sincroniza la documentación markdown y contratos OpenAPI con modelos cliente TypeScript y esquemas Zod.",
        cmdGraph: "Comando Graph",
        cmdGraphDesc:
          "Genera un grafo visual interactivo de dependencias de todos los ensamblados C# y submódulos frontend React + Vite en formato Mermaid, texto o JSON.",
        cmdSearch: "Comando Search",
        cmdSearchDesc:
          "Realiza una búsqueda semántica basada en AST en todas las entidades, manejadores CQRS y endpoints sin ruido de archivos generados.",
        cmdUnused: "Comando Unused",
        cmdUnusedDesc:
          "Escanea el monorepo en busca de código muerto, exportaciones no utilizadas, DTO huérfanos y repositorios de base de datos sin referencia.",
        description:
          "Referencia arquitectónica y manual operativo completo para archIntel dentro del ecosistema SCRIPE.",
        edgeEnforce: "Transición Enforce",
        edgeEvaluate: "Transición Evaluate",
        edgeParse: "Transición Parse",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para archIntel, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeAst: "Nodo Ast",
        nodeGate: "Nodo Gate",
        nodeMatrix: "Nodo Matrix",
        nodeRules: "Nodo Rules",
        termOutputArch:
          "Motor SCRIPE: Ejecutado exitosamente para [Arch]. Artefactos generados verificados sin advertencias.",
        termOutputBench:
          "Motor SCRIPE: Ejecutado exitosamente para [Bench]. Artefactos generados verificados sin advertencias.",
        termOutputGraph:
          "Motor SCRIPE: Ejecutado exitosamente para [Graph]. Artefactos generados verificados sin advertencias.",
        termOutputUnused:
          "Motor SCRIPE: Ejecutado exitosamente para [Unused]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Arch Intel",
      },
      buildDevGroup: {
        title: "Servidores de Compilación y Desarrollo",
      },
      buildServers: {
        cmdBuild: "Comando Build",
        cmdBuildDesc:
          "Compila objetivos del monorepo (backend .NET 10, frontend React + Vite o portal de documentación) con TreatWarningsAsErrors activado.",
        cmdDev: "Comando Dev",
        cmdDevDesc:
          "Inicia servidores de desarrollo concurrentes con recarga en caliente (dotnet watch en :5001, Vite en :3000, docs en :3002).",
        cmdStart: "Comando Start",
        cmdStartDesc:
          "Inicia compilaciones de producción de servicios backend y aplicaciones frontend en modo independiente optimizado para contenedores.",
        description:
          "Referencia arquitectónica y manual operativo completo para buildServers dentro del ecosistema SCRIPE.",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para buildServers, detallando flujos de trabajo, parámetros y puertas de verificación.",
        termOutputBuildBe:
          "Motor SCRIPE: Ejecutado exitosamente para [BuildBe]. Artefactos generados verificados sin advertencias.",
        termOutputBuildFe:
          "Motor SCRIPE: Ejecutado exitosamente para [BuildFe]. Artefactos generados verificados sin advertencias.",
        termOutputDevAll:
          "Motor SCRIPE: Ejecutado exitosamente para [DevAll]. Artefactos generados verificados sin advertencias.",
        termOutputStart:
          "Motor SCRIPE: Ejecutado exitosamente para [Start]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Build Servers",
      },
      cacheFeat: {
        cmdCacheFlush: "Comando CacheFlush",
        cmdCacheFlushDesc:
          "Vacía claves de caché L2 Redis globales o por inquilino, preservando tokens de autenticación y bloqueos distribuidos activos.",
        cmdCacheStats: "Comando CacheStats",
        cmdCacheStatsDesc:
          "Informa sobre el consumo de memoria de Redis en tiempo real, tasas de aciertos/fallos, recuento de claves y saturación de conexiones.",
        cmdFeatList: "Comando FeatList",
        cmdFeatListDesc:
          "Enumera todas las banderas de funciones con estado de implementación actual, anulaciones de inquilinos y restricciones de cuota.",
        cmdFeatToggle: "Comando FeatToggle",
        cmdFeatToggleDesc:
          "Alterna banderas de funciones dinámicamente con propagación instantánea en tiempo de ejecución a través de Redis pub/sub.",
        cmdWebhookTest: "Comando WebhookTest",
        cmdWebhookTestDesc:
          "Envía una carga útil de webhook sintética a endpoints de inquilinos registrados para probar la firma HMAC y la entrega.",
        description:
          "Referencia arquitectónica y manual operativo completo para cacheFeat dentro del ecosistema SCRIPE.",
        edgeCheckL1: "Transición CheckL1",
        edgeCheckRedis: "Transición CheckRedis",
        edgeMissDb: "Transición MissDb",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para cacheFeat, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeDb: "Nodo Db",
        nodeL1: "Nodo L1",
        nodeQuery: "Nodo Query",
        nodeRedis: "Nodo Redis",
        termOutputFlush:
          "Motor SCRIPE: Ejecutado exitosamente para [Flush]. Artefactos generados verificados sin advertencias.",
        termOutputStats:
          "Motor SCRIPE: Ejecutado exitosamente para [Stats]. Artefactos generados verificados sin advertencias.",
        termOutputToggle:
          "Motor SCRIPE: Ejecutado exitosamente para [Toggle]. Artefactos generados verificados sin advertencias.",
        termOutputWebhook:
          "Motor SCRIPE: Ejecutado exitosamente para [Webhook]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Cache Feat",
      },
      codeApp: {
        cmdNewCtrl: "Comando NewCtrl",
        cmdNewCtrlDesc:
          "Genera un controlador API de ASP.NET Core con verbos REST CRUD, atributos de autorización PBAC y despacho AstraFlow.",
        cmdNewDto: "Comando NewDto",
        cmdNewDtoDesc:
          "Genera registros DTO de solicitud y respuesta con atributos System.Text.Json y garantías de inmutabilidad.",
        cmdNewJob: "Comando NewJob",
        cmdNewJobDesc:
          "Emite un trabajador en segundo plano recurrente IAutoRegisteredJob con programación cron configurable y token de cancelación.",
        cmdNewMapper: "Comando NewMapper",
        cmdNewMapperDesc:
          "Genera funciones de mapeo de asignación cero que convierten DTO de base de datos a entidades de dominio y viceversa.",
        cmdNewMiddleware: "Comando NewMiddleware",
        cmdNewMiddlewareDesc:
          "Genera middleware de tubería ASP.NET Core con registro automático de inyección de dependencias en Program.cs.",
        cmdNewRepo: "Comando NewRepo",
        cmdNewRepoDesc:
          "Implementa interfaz de repositorio usando EF Core DbSet con caché de consultas compiladas y filtros de borrado suave.",
        cmdNewSeeder: "Comando NewSeeder",
        cmdNewSeederDesc:
          "Crea sembradores de base de datos para datos de referencia de producción, datos de muestra de desarrollo o pruebas.",
        cmdNewService: "Comando NewService",
        cmdNewServiceDesc:
          "Genera un servicio de aplicación de dominio que implementa una orquestación empresarial limpia entre entidades y outbox.",
        description:
          "Referencia arquitectónica y manual operativo completo para codeApp dentro del ecosistema SCRIPE.",
        edgePersist: "Transición Persist",
        edgeQuery: "Transición Query",
        edgeSend: "Transición Send",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para codeApp, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeCtrl: "Nodo Ctrl",
        nodeDb: "Nodo Db",
        nodeHandler: "Nodo Handler",
        nodeRepo: "Nodo Repo",
        termOutputCtrl:
          "Motor SCRIPE: Ejecutado exitosamente para [Ctrl]. Artefactos generados verificados sin advertencias.",
        termOutputDto:
          "Motor SCRIPE: Ejecutado exitosamente para [Dto]. Artefactos generados verificados sin advertencias.",
        termOutputJob:
          "Motor SCRIPE: Ejecutado exitosamente para [Job]. Artefactos generados verificados sin advertencias.",
        termOutputRepo:
          "Motor SCRIPE: Ejecutado exitosamente para [Repo]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Code App",
      },
      codeDomain: {
        cmdEvolveEntity: "Comando EvolveEntity",
        cmdEvolveEntityDesc:
          "Aplica adiciones de propiedades sin rupturas o transformaciones de tipo a entidades de dominio existentes.",
        cmdNewContract: "Comando NewContract",
        cmdNewContractDesc:
          "Define contratos de interfaz entre módulos en Core sin introducir dependencias físicas de proyectos.",
        cmdNewEnum: "Comando NewEnum",
        cmdNewEnumDesc:
          "Genera enums de dominio fuertemente tipados con índices enteros explícitos y atributos de serialización JSON en cadena.",
        cmdNewEvent: "Comando NewEvent",
        cmdNewEventDesc:
          "Genera un registro de evento de dominio AstraFlow con captura transaccional en outbox y esqueleto de manejador.",
        cmdNewSpec: "Comando NewSpec",
        cmdNewSpecDesc:
          "Crea filtros de consulta reutilizables Ardalis.Specification con búsqueda, ordenación de múltiples columnas y paginación.",
        cmdNewStateMachine: "Comando NewStateMachine",
        cmdNewStateMachineDesc:
          "Genera una máquina de estados finitos que gestiona transiciones de ciclo de vida de la entidad con condiciones de guarda.",
        cmdNewValidator: "Comando NewValidator",
        cmdNewValidatorDesc:
          "Genera clases de reglas FluentValidation que aplican restricciones comerciales, límites de cadena y modos de fallo en cascada.",
        description:
          "Referencia arquitectónica y manual operativo completo para codeDomain dentro del ecosistema SCRIPE.",
        edgeCapture: "Transición Capture",
        edgeRaise: "Transición Raise",
        edgeTransition: "Transición Transition",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para codeDomain, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeEntity: "Nodo Entity",
        nodeEvent: "Nodo Event",
        nodeOutbox: "Nodo Outbox",
        nodeSm: "Nodo Sm",
        termOutputContract:
          "Motor SCRIPE: Ejecutado exitosamente para [Contract]. Artefactos generados verificados sin advertencias.",
        termOutputEvent:
          "Motor SCRIPE: Ejecutado exitosamente para [Event]. Artefactos generados verificados sin advertencias.",
        termOutputSm:
          "Motor SCRIPE: Ejecutado exitosamente para [Sm]. Artefactos generados verificados sin advertencias.",
        termOutputSpec:
          "Motor SCRIPE: Ejecutado exitosamente para [Spec]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Code Domain",
      },
      codeUi: {
        cmdNewComponent: "Comando NewComponent",
        cmdNewComponentDesc:
          "Genera un componente de interfaz de usuario de React adhiriéndose estrictamente al sistema de diseño en @core/ui/*.",
        cmdNewE2e: "Comando NewE2e",
        cmdNewE2eDesc:
          "Genera pruebas de extremo a extremo de Playwright para verificar flujos de usuario críticos en Chromium, Firefox y WebKit.",
        cmdMobileGen: "Generadores Flutter BLoC y Pantallas (new-bloc, new-screen)",
        cmdMobileGenDesc:
          "Genera tríadas SafeBloc de gestión de estado y pantallas/widgets Flutter en SCRIPE-Coach-App.",
        cmdNewHook: "Comando NewHook",
        cmdNewHookDesc:
          "Genera un hook TanStack React Query (useQuery / useMutation) con invalidación automática de caché e inyección DI.",
        cmdNewPage: "Comando NewPage",
        cmdNewPageDesc:
          "Crea una página de ruta React + Vite con protección de permisos PBAC, migas de pan y diseño de contenedor adaptable.",
        cmdNewStorybook: "Comando NewStorybook",
        cmdNewStorybookDesc:
          "Ejecuta el comando empresarial NewStorybook con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdNewZod: "Comando NewZod",
        cmdNewZodDesc:
          "Ejecuta el comando empresarial NewZod con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdNewZustand: "Comando NewZustand",
        cmdNewZustandDesc:
          "Ejecuta el comando empresarial NewZustand con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdSyncApi: "Comando SyncApi",
        cmdSyncApiDesc:
          "Regenera tipos TypeScript, servicios de cliente API y esquemas Zod directamente desde el endpoint OpenAPI del backend.",
        description:
          "Referencia arquitectónica y manual operativo completo para codeUi dentro del ecosistema SCRIPE.",
        edgeGenerate: "Transición Generate",
        edgeRender: "Transición Render",
        edgeValidate: "Transición Validate",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para codeUi, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeHook: "Nodo Hook",
        nodeSwagger: "Nodo Swagger",
        nodeView: "Nodo View",
        nodeZod: "Nodo Zod",
        termOutputComp:
          "Motor SCRIPE: Ejecutado exitosamente para [Comp]. Artefactos generados verificados sin advertencias.",
        termOutputHook:
          "Motor SCRIPE: Ejecutado exitosamente para [Hook]. Artefactos generados verificados sin advertencias.",
        termOutputPage:
          "Motor SCRIPE: Ejecutado exitosamente para [Page]. Artefactos generados verificados sin advertencias.",
        termOutputSync:
          "Motor SCRIPE: Ejecutado exitosamente para [Sync]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Code Ui",
      },
      codegenGroup: {
        title: "Generación de Código y Capas",
      },
      cryptoEnvelope: {
        cmdCryptoAll: "Comando CryptoAll",
        cmdCryptoAllDesc:
          "Ejecuta el comando empresarial CryptoAll con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdCryptoRevoke: "Comando CryptoRevoke",
        cmdCryptoRevokeDesc:
          "Ejecuta el comando empresarial CryptoRevoke con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdCryptoRewrap: "Comando CryptoRewrap",
        cmdCryptoRewrapDesc:
          "Ejecuta el comando empresarial CryptoRewrap con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdCryptoRotate: "Comando CryptoRotate",
        cmdCryptoRotateDesc:
          "Ejecuta el comando empresarial CryptoRotate con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdCryptoStatus: "Comando CryptoStatus",
        cmdCryptoStatusDesc:
          "Ejecuta el comando empresarial CryptoStatus con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdCryptoVerify: "Comando CryptoVerify",
        cmdCryptoVerifyDesc:
          "Ejecuta el comando empresarial CryptoVerify con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        description:
          "Referencia arquitectónica y manual operativo completo para cryptoEnvelope dentro del ecosistema SCRIPE.",
        edgeEncrypt: "Transición Encrypt",
        edgePersist: "Transición Persist",
        edgeWrap: "Transición Wrap",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para cryptoEnvelope, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeCipher: "Nodo Cipher",
        nodeData: "Nodo Data",
        nodeDek: "Nodo Dek",
        nodeKek: "Nodo Kek",
        termOutputRewrap:
          "Motor SCRIPE: Ejecutado exitosamente para [Rewrap]. Artefactos generados verificados sin advertencias.",
        termOutputRotate:
          "Motor SCRIPE: Ejecutado exitosamente para [Rotate]. Artefactos generados verificados sin advertencias.",
        termOutputStatus:
          "Motor SCRIPE: Ejecutado exitosamente para [Status]. Artefactos generados verificados sin advertencias.",
        termOutputVerify:
          "Motor SCRIPE: Ejecutado exitosamente para [Verify]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Crypto Envelope",
      },
      dbGroup: {
        title: "Ciclo de Vida de Base de Datos y Multi-BD",
      },
      dbMigrations: {
        cmdAddMigration: "Comando AddMigration",
        cmdAddMigrationDesc:
          "Ejecuta el comando empresarial AddMigration con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdDiff: "Comando Diff",
        cmdDiffDesc:
          "Ejecuta el comando empresarial Diff con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdRls: "scripe db rls",
        cmdRlsDesc:
          "Inspecciona, aplica, verifica y aprovisiona políticas RLS Multi-DB y roles de ejecución con privilegios mínimos (scripe_app / scripe_migrator) en SQL Server, PostgreSQL y Oracle.",
        cmdRemoveMigration: "Comando RemoveMigration",
        cmdRemoveMigrationDesc:
          "Ejecuta el comando empresarial RemoveMigration con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdReset: "Comando Reset",
        cmdResetDesc:
          "Ejecuta el comando empresarial Reset con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdStatus: "Comando Status",
        cmdStatusDesc:
          "Ejecuta el comando empresarial Status con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdUpdate: "Comando Update",
        cmdUpdateDesc:
          "Ejecuta el comando empresarial Update con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        description:
          "Referencia arquitectónica y manual operativo completo para dbMigrations dentro del ecosistema SCRIPE.",
        edgeOra: "Transición Ora",
        edgePg: "Transición Pg",
        edgeSql: "Transición Sql",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para dbMigrations, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeModel: "Nodo Model",
        nodeOra: "Nodo Ora",
        nodePg: "Nodo Pg",
        nodeSql: "Nodo Sql",
        termOutputAdd:
          "Motor SCRIPE: Ejecutado exitosamente para [Add]. Artefactos generados verificados sin advertencias.",
        termOutputDiff:
          "Motor SCRIPE: Ejecutado exitosamente para [Diff]. Artefactos generados verificados sin advertencias.",
        termOutputStatus:
          "Motor SCRIPE: Ejecutado exitosamente para [Status]. Artefactos generados verificados sin advertencias.",
        termOutputUpd:
          "Motor SCRIPE: Ejecutado exitosamente para [Upd]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Db Migrations",
      },
      dbOps: {
        cmdAudit: "Comando Audit",
        cmdAuditDesc:
          "Ejecuta el comando empresarial Audit con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdBackup: "Comando Backup",
        cmdBackupDesc:
          "Ejecuta el comando empresarial Backup con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdManageBackups: "Comando ManageBackups",
        cmdManageBackupsDesc:
          "Ejecuta el comando empresarial ManageBackups con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdOutbox: "Comando Outbox",
        cmdOutboxDesc:
          "Ejecuta el comando empresarial Outbox con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdSeed: "Comando Seed",
        cmdSeedDesc:
          "Ejecuta el comando empresarial Seed con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        description:
          "Referencia arquitectónica y manual operativo completo para dbOps dentro del ecosistema SCRIPE.",
        edgeAtomic: "Transición Atomic",
        edgePoll: "Transición Poll",
        edgePublish: "Transición Publish",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para dbOps, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeBus: "Nodo Bus",
        nodeDispatcher: "Nodo Dispatcher",
        nodeMutation: "Nodo Mutation",
        nodeOutbox: "Nodo Outbox",
        termOutputBackup:
          "Motor SCRIPE: Ejecutado exitosamente para [Backup]. Artefactos generados verificados sin advertencias.",
        termOutputOutbox:
          "Motor SCRIPE: Ejecutado exitosamente para [Outbox]. Artefactos generados verificados sin advertencias.",
        termOutputRestore:
          "Motor SCRIPE: Ejecutado exitosamente para [Restore]. Artefactos generados verificados sin advertencias.",
        termOutputSeed:
          "Motor SCRIPE: Ejecutado exitosamente para [Seed]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Db Ops",
      },
      diagGroup: {
        title: "Diagnósticos e Inteligencia Arquitectónica",
      },
      dockerCompose: {
        cmdDockerBuild: "Comando DockerBuild",
        cmdDockerBuildDesc:
          "Ejecuta el comando empresarial DockerBuild con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdDockerDown: "Comando DockerDown",
        cmdDockerDownDesc:
          "Ejecuta el comando empresarial DockerDown con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdDockerLogs: "Comando DockerLogs",
        cmdDockerLogsDesc:
          "Ejecuta el comando empresarial DockerLogs con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdDockerStatus: "Comando DockerStatus",
        cmdDockerStatusDesc:
          "Ejecuta el comando empresarial DockerStatus con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdDockerUp: "Comando DockerUp",
        cmdDockerUpDesc:
          "Ejecuta el comando empresarial DockerUp con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdPublish: "Comando Publish",
        cmdPublishDesc:
          "Ejecuta el comando empresarial Publish con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        description:
          "Referencia arquitectónica y manual operativo completo para dockerCompose dentro del ecosistema SCRIPE.",
        edgeDeps: "Transición Deps",
        edgeOrch: "Transición Orch",
        edgeUpstream: "Transición Upstream",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para dockerCompose, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeApi: "Nodo Api",
        nodeCompose: "Nodo Compose",
        nodeInfra: "Nodo Infra",
        nodeWeb: "Nodo Web",
        termOutputBuild:
          "Motor SCRIPE: Ejecutado exitosamente para [Build]. Artefactos generados verificados sin advertencias.",
        termOutputPublish:
          "Motor SCRIPE: Ejecutado exitosamente para [Publish]. Artefactos generados verificados sin advertencias.",
        termOutputStatus:
          "Motor SCRIPE: Ejecutado exitosamente para [Status]. Artefactos generados verificados sin advertencias.",
        termOutputUp:
          "Motor SCRIPE: Ejecutado exitosamente para [Up]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Docker Compose",
      },
      dockerGroup: {
        title: "Docker y Operaciones de Contenedores",
      },
      envConfig: {
        cmdConfigGet: "Comando ConfigGet",
        cmdConfigGetDesc:
          "Ejecuta el comando empresarial ConfigGet con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdConfigReset: "Comando ConfigReset",
        cmdConfigResetDesc:
          "Ejecuta el comando empresarial ConfigReset con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdConfigSet: "Comando ConfigSet",
        cmdConfigSetDesc:
          "Ejecuta el comando empresarial ConfigSet con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdConfigShow: "Comando ConfigShow",
        cmdConfigShowDesc:
          "Ejecuta el comando empresarial ConfigShow con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdEnvGen: "Comando EnvGen",
        cmdEnvGenDesc:
          "Ejecuta el comando empresarial EnvGen con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdEnvInit: "Comando EnvInit",
        cmdEnvInitDesc:
          "Ejecuta el comando empresarial EnvInit con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdEnvValidate: "Comando EnvValidate",
        cmdEnvValidateDesc:
          "Ejecuta el comando empresarial EnvValidate con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        description:
          "Referencia arquitectónica y manual operativo completo para envConfig dentro del ecosistema SCRIPE.",
        edgeInject: "Transición Inject",
        edgeMerge: "Transición Merge",
        edgeSchema: "Transición Schema",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para envConfig, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeAppSettings: "Nodo AppSettings",
        nodeEnv: "Nodo Env",
        nodeRuntime: "Nodo Runtime",
        nodeValidator: "Nodo Validator",
        termOutputInit:
          "Motor SCRIPE: Ejecutado exitosamente para [Init]. Artefactos generados verificados sin advertencias.",
        termOutputSet:
          "Motor SCRIPE: Ejecutado exitosamente para [Set]. Artefactos generados verificados sin advertencias.",
        termOutputShow:
          "Motor SCRIPE: Ejecutado exitosamente para [Show]. Artefactos generados verificados sin advertencias.",
        termOutputValidate:
          "Motor SCRIPE: Ejecutado exitosamente para [Validate]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Env Config",
      },
      envGroup: {
        title: "Entorno y Configuración",
      },
      locEngine: {
        cmdLocaleAdd: "Comando LocaleAdd",
        cmdLocaleAddDesc:
          "Ejecuta el comando empresarial LocaleAdd con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdLocaleExport: "Comando LocaleExport",
        cmdLocaleExportDesc:
          "Ejecuta el comando empresarial LocaleExport con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdLocaleFixUndef: "Comando LocaleFixUndef",
        cmdLocaleFixUndefDesc:
          "Ejecuta el comando empresarial LocaleFixUndef con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdLocaleStats: "Comando LocaleStats",
        cmdLocaleStatsDesc:
          "Ejecuta el comando empresarial LocaleStats con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdLocaleSync: "Comando LocaleSync",
        cmdLocaleSyncDesc:
          "Ejecuta el comando empresarial LocaleSync con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdValidateLocales: "Comando ValidateLocales",
        cmdValidateLocalesDesc:
          "Ejecuta el comando empresarial ValidateLocales con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        description:
          "Referencia arquitectónica y manual operativo completo para locEngine dentro del ecosistema SCRIPE.",
        edgeBackfill: "Transición Backfill",
        edgeCompare: "Transición Compare",
        edgeExtract: "Transición Extract",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para locEngine, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeAst: "Nodo Ast",
        nodeEn: "Nodo En",
        nodeMatrix: "Nodo Matrix",
        nodeSync: "Nodo Sync",
        termOutputFix:
          "Motor SCRIPE: Ejecutado exitosamente para [Fix]. Artefactos generados verificados sin advertencias.",
        termOutputStats:
          "Motor SCRIPE: Ejecutado exitosamente para [Stats]. Artefactos generados verificados sin advertencias.",
        termOutputSync:
          "Motor SCRIPE: Ejecutado exitosamente para [Sync]. Artefactos generados verificados sin advertencias.",
        termOutputValidate:
          "Motor SCRIPE: Ejecutado exitosamente para [Validate]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Loc Engine",
      },
      localesGroup: {
        title: "Motor de Localización",
      },
      packagesEnv: {
        cmdAddPkg: "Comando AddPkg",
        cmdAddPkgDesc:
          "Ejecuta el comando empresarial AddPkg con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdClean: "Comando Clean",
        cmdCleanDesc:
          "Ejecuta el comando empresarial Clean con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdOutdated: "Comando Outdated",
        cmdOutdatedDesc:
          "Ejecuta el comando empresarial Outdated con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdRestore: "Comando Restore",
        cmdRestoreDesc:
          "Ejecuta el comando empresarial Restore con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        description:
          "Referencia arquitectónica y manual operativo completo para packagesEnv dentro del ecosistema SCRIPE.",
        edgeCache: "Transición Cache",
        edgeRestoreBe: "Transición RestoreBe",
        edgeRestoreFe: "Transición RestoreFe",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para packagesEnv, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeCache: "Nodo Cache",
        nodeNuget: "Nodo Nuget",
        nodePnpm: "Nodo Pnpm",
        nodeRoot: "Nodo Root",
        termOutputAdd:
          "Motor SCRIPE: Ejecutado exitosamente para [Add]. Artefactos generados verificados sin advertencias.",
        termOutputClean:
          "Motor SCRIPE: Ejecutado exitosamente para [Clean]. Artefactos generados verificados sin advertencias.",
        termOutputOutdated:
          "Motor SCRIPE: Ejecutado exitosamente para [Outdated]. Artefactos generados verificados sin advertencias.",
        termOutputRestore:
          "Motor SCRIPE: Ejecutado exitosamente para [Restore]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Packages Env",
      },
      platDiag: {
        cmdDoctor: "Comando Doctor",
        cmdDoctorDesc:
          "Ejecuta el comando empresarial Doctor con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdHealth: "Comando Health",
        cmdHealthDesc:
          "Ejecuta el comando empresarial Health con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdInfo: "Comando Info",
        cmdInfoDesc:
          "Ejecuta el comando empresarial Info con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdList: "Comando List",
        cmdListDesc:
          "Ejecuta el comando empresarial List con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdLogs: "Comando Logs",
        cmdLogsDesc:
          "Ejecuta el comando empresarial Logs con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdTheme: "Comando Theme",
        cmdThemeDesc:
          "Ejecuta el comando empresarial Theme con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdTrace: "Comando Trace",
        cmdTraceDesc:
          "Ejecuta el comando empresarial Trace con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdUndo: "Comando Undo",
        cmdUndoDesc:
          "Ejecuta el comando empresarial Undo con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        description:
          "Referencia arquitectónica y manual operativo completo para platDiag dentro del ecosistema SCRIPE.",
        edgeCheckDb: "Transición CheckDb",
        edgeCheckTools: "Transición CheckTools",
        edgeVerify: "Transición Verify",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para platDiag, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeDb: "Nodo Db",
        nodeProbe: "Nodo Probe",
        nodeReady: "Nodo Ready",
        nodeToolchain: "Nodo Toolchain",
        termOutputDoctor:
          "Motor SCRIPE: Ejecutado exitosamente para [Doctor]. Artefactos generados verificados sin advertencias.",
        termOutputHealth:
          "Motor SCRIPE: Ejecutado exitosamente para [Health]. Artefactos generados verificados sin advertencias.",
        termOutputInfo:
          "Motor SCRIPE: Ejecutado exitosamente para [Info]. Artefactos generados verificados sin advertencias.",
        termOutputUndo:
          "Motor SCRIPE: Ejecutado exitosamente para [Undo]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Plat Diag",
      },
      qualityCheck: {
        cmdAnalyze: "Comando Analyze",
        cmdAnalyzeDesc:
          "Ejecuta analizadores de paquetes de Webpack y Vite para visualizar tamaños de fragmentos de JavaScript.",
        cmdCheck: "Comando Check",
        cmdCheckDesc:
          "La puerta de calidad universal: ejecuta linting, formateo, compilación backend, frontend, suite de pruebas y auditoría de locales.",
        cmdFormat: "Comando Format",
        cmdFormatDesc:
          "Formatea todo el código fuente (.cs, .ts, .tsx, .json, .md) según las reglas de estilo del repositorio.",
        cmdLint: "Comando Lint",
        cmdLintDesc:
          "Ejecuta Oxlint (TypeScript) y Roslynator (C#) en el código TypeScript del frontend aplicando accesibilidad y patrones modernos de React.",
        description:
          "Referencia arquitectónica y manual operativo completo para qualityCheck dentro del ecosistema SCRIPE.",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para qualityCheck, detallando flujos de trabajo, parámetros y puertas de verificación.",
        termOutputAnalyze:
          "Motor SCRIPE: Ejecutado exitosamente para [Analyze]. Artefactos generados verificados sin advertencias.",
        termOutputCheck:
          "Motor SCRIPE: Ejecutado exitosamente para [Check]. Artefactos generados verificados sin advertencias.",
        termOutputFormat:
          "Motor SCRIPE: Ejecutado exitosamente para [Format]. Artefactos generados verificados sin advertencias.",
        termOutputLint:
          "Motor SCRIPE: Ejecutado exitosamente para [Lint]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Quality Check",
      },
      qualityGroup: {
        title: "Puertas de Calidad y Pruebas",
      },
      qualityTests: {
        cmdE2e: "Comando E2e",
        cmdE2eDesc:
          "Ejecuta el comando empresarial E2e con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdStorybook: "Comando Storybook",
        cmdStorybookDesc:
          "Ejecuta el comando empresarial Storybook con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdTest: "Comando Test",
        cmdTestDesc:
          "Ejecuta el comando empresarial Test con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        description:
          "Referencia arquitectónica y manual operativo completo para qualityTests dentro del ecosistema SCRIPE.",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para qualityTests, detallando flujos de trabajo, parámetros y puertas de verificación.",
        termOutputE2e:
          "Motor SCRIPE: Ejecutado exitosamente para [E2e]. Artefactos generados verificados sin advertencias.",
        termOutputSb:
          "Motor SCRIPE: Ejecutado exitosamente para [Sb]. Artefactos generados verificados sin advertencias.",
        termOutputTestAll:
          "Motor SCRIPE: Ejecutado exitosamente para [TestAll]. Artefactos generados verificados sin advertencias.",
        termOutputTestBe:
          "Motor SCRIPE: Ejecutado exitosamente para [TestBe]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Quality Tests",
      },
      scaffBlueprint: {
        cmdInit: "Comando Init",
        cmdInitDesc:
          "Ejecuta el comando empresarial Init con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdRebrand: "Comando Rebrand",
        cmdRebrandDesc:
          "Ejecuta el comando empresarial Rebrand con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdValidate: "Comando Validate",
        cmdValidateDesc:
          "Ejecuta el comando empresarial Validate con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdVerify: "Comando Verify",
        cmdVerifyDesc:
          "Ejecuta el comando empresarial Verify con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        description:
          "Referencia arquitectónica y manual operativo completo para scaffBlueprint dentro del ecosistema SCRIPE.",
        edgeCompile: "Transición Compile",
        edgeEmit: "Transición Emit",
        edgeValidate: "Transición Validate",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para scaffBlueprint, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeAst: "Nodo Ast",
        nodeBp: "Nodo Bp",
        nodeDisk: "Nodo Disk",
        nodeSchema: "Nodo Schema",
        termOutputInit:
          "Motor SCRIPE: Ejecutado exitosamente para [Init]. Artefactos generados verificados sin advertencias.",
        termOutputRebrand:
          "Motor SCRIPE: Ejecutado exitosamente para [Rebrand]. Artefactos generados verificados sin advertencias.",
        termOutputVal:
          "Motor SCRIPE: Ejecutado exitosamente para [Val]. Artefactos generados verificados sin advertencias.",
        termOutputVerify:
          "Motor SCRIPE: Ejecutado exitosamente para [Verify]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Scaff Blueprint",
      },
      scaffModule: {
        cmdAddBgService: "Comando AddBgService",
        cmdAddBgServiceDesc:
          "Agrega un servicio en segundo plano IAutoRegisteredJob de limpieza de eliminación suave a un módulo existente.",
        cmdNewFeature: "Comando NewFeature",
        cmdNewFeatureDesc:
          "Genera un slice CRUD vertical completo: Entidad, Repositorio, manejadores AstraFlow CQRS, Controlador y Vista React + Vite.",
        cmdNewModule: "Comando NewModule",
        cmdNewModuleDesc:
          "Genera un módulo completo de Arquitectura Limpia: Dominio, Aplicación, Infraestructura, WebAPI y submódulo React + Vite.",
        cmdRemoveBgService: "Comando RemoveBgService",
        cmdRemoveBgServiceDesc:
          "Elimina de forma segura el servicio en segundo plano y desvincula sus registros DI del módulo.",
        cmdRemoveFeature: "Comando RemoveFeature",
        cmdRemoveFeatureDesc:
          "Elimina de forma segura una entidad y sus manejadores, repositorio, controlador y vista frontend asociados.",
        cmdRemoveModule: "Comando RemoveModule",
        cmdRemoveModuleDesc:
          "Elimina directorios de módulos y desvincula de forma segura las referencias de proyectos de .slnx, API y contenedor DI.",
        cmdScaffoldFull: "Comando ScaffoldFull",
        cmdScaffoldFullDesc:
          "Genera un módulo empresarial integral con entidades, sembradores, tareas en segundo plano, webhooks y pruebas.",
        description:
          "Referencia arquitectónica y manual operativo completo para scaffModule dentro del ecosistema SCRIPE.",
        edgeDdd: "Transición Ddd",
        edgeMvvm: "Transición Mvvm",
        edgeWire: "Transición Wire",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para scaffModule, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeBackend: "Nodo Backend",
        nodeCli: "Nodo Cli",
        nodeDi: "Nodo Di",
        nodeFrontend: "Nodo Frontend",
        termOutputDry:
          "Motor SCRIPE: Ejecutado exitosamente para [Dry]. Artefactos generados verificados sin advertencias.",
        termOutputFeat:
          "Motor SCRIPE: Ejecutado exitosamente para [Feat]. Artefactos generados verificados sin advertencias.",
        termOutputFull:
          "Motor SCRIPE: Ejecutado exitosamente para [Full]. Artefactos generados verificados sin advertencias.",
        termOutputRemove:
          "Motor SCRIPE: Ejecutado exitosamente para [Remove]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Scaff Module",
      },
      scaffoldingGroup: {
        title: "Andamiaje y Arquitectura",
      },
      secAudit: {
        cmdAudit: "Comando Audit",
        cmdAuditDesc:
          "Ejecuta el comando empresarial Audit con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdCors: "Comando Cors",
        cmdCorsDesc:
          "Ejecuta el comando empresarial Cors con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdLicense: "Comando License",
        cmdLicenseDesc:
          "Ejecuta el comando empresarial License con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdPermAudit: "Comando PermAudit",
        cmdPermAuditDesc:
          "Ejecuta el comando empresarial PermAudit con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdSecretScan: "Comando SecretScan",
        cmdSecretScanDesc:
          "Ejecuta el comando empresarial SecretScan con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdSecretsGen: "Comando SecretsGen",
        cmdSecretsGenDesc:
          "Ejecuta el comando empresarial SecretsGen con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        description:
          "Referencia arquitectónica y manual operativo completo para secAudit dentro del ecosistema SCRIPE.",
        edgeDepScan: "Transición DepScan",
        edgeScan: "Transición Scan",
        edgeValidate: "Transición Validate",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para secAudit, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeAst: "Nodo Ast",
        nodeGate: "Nodo Gate",
        nodeSource: "Nodo Source",
        nodeTrivy: "Nodo Trivy",
        termOutputAudit:
          "Motor SCRIPE: Ejecutado exitosamente para [Audit]. Artefactos generados verificados sin advertencias.",
        termOutputPerm:
          "Motor SCRIPE: Ejecutado exitosamente para [Perm]. Artefactos generados verificados sin advertencias.",
        termOutputScan:
          "Motor SCRIPE: Ejecutado exitosamente para [Scan]. Artefactos generados verificados sin advertencias.",
        termOutputSecrets:
          "Motor SCRIPE: Ejecutado exitosamente para [Secrets]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Sec Audit",
      },
      secGroup: {
        title: "Criptografía y Seguridad Empresarial",
      },
      tenantMgmt: {
        cmdTenantClone: "Comando TenantClone",
        cmdTenantCloneDesc:
          "Ejecuta el comando empresarial TenantClone con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdTenantExport: "Comando TenantExport",
        cmdTenantExportDesc:
          "Ejecuta el comando empresarial TenantExport con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdTenantList: "Comando TenantList",
        cmdTenantListDesc:
          "Ejecuta el comando empresarial TenantList con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        cmdTenantVerify: "Comando TenantVerify",
        cmdTenantVerifyDesc:
          "Ejecuta el comando empresarial TenantVerify con parámetros de tipos seguros, puertas de seguridad y vista previa.",
        description:
          "Referencia arquitectónica y manual operativo completo para tenantMgmt dentro del ecosistema SCRIPE.",
        edgeIsolate: "Transición Isolate",
        edgeResolve: "Transición Resolve",
        edgeScope: "Transición Scope",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para tenantMgmt, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeDb: "Nodo Db",
        nodeFilter: "Nodo Filter",
        nodeGate: "Nodo Gate",
        nodeReq: "Nodo Req",
        termOutputClone:
          "Motor SCRIPE: Ejecutado exitosamente para [Clone]. Artefactos generados verificados sin advertencias.",
        termOutputExport:
          "Motor SCRIPE: Ejecutado exitosamente para [Export]. Artefactos generados verificados sin advertencias.",
        termOutputList:
          "Motor SCRIPE: Ejecutado exitosamente para [List]. Artefactos generados verificados sin advertencias.",
        termOutputVerify:
          "Motor SCRIPE: Ejecutado exitosamente para [Verify]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Tenant Mgmt",
      },
      tenantsGroup: {
        title: "Multi-Inquilino y Rendimiento",
      },
      title: "Herramientas de CLI",
    },
    studio: {
      catalog: {
        title: "Sincronización de Catálogo",
        description:
          "Reconciliación visual (/catalog) de permisos, roles, funciones, ediciones, espacios de trabajo y menús frente a la base de datos.",
        intro:
          "La página Catalog Sync (/catalog) envuelve `scripe catalog discover`, `diff` y `sync` para detectar registros faltantes, modificados, renombrados o huérfanos.",
        nDiscover: "Descubrimiento",
        nDiff: "Diferencias BD",
        nReview: "Filtro de Dominio",
        nSync: "Sincronizar",
        eCompare: "Comparar",
        eFilter: "Filtrar",
        eApply: "Aplicar",
        hControls: "Controles de Página",
        thControl: "Control",
        thBehavior: "Comportamiento",
        cEnv: "Selector de Entorno",
        cEnvD: "Alterna entre development, local y production.",
        cDomains: "Pestañas de Dominio",
        cDomainsD:
          "Inspecciona Permissions, Roles, Features, Editions, Workspaces, Menus y salud del tenant interno.",
        cFilter: "Filtro de Deriva",
        cFilterD: "Filtra por all, missing, modified, renamed u orphaned.",
        cPrune: "Protección contra Purga",
        cPruneD: "Protegido mediante diálogo de confirmación crítico en producción.",
        cDryRun: "Simulación y Sync",
        cDryRunD: "Previsualiza cambios antes de escribir en la base de datos.",
        hApi: "API del Motor",
        thMethod: "Método",
        thPath: "Endpoint",
        aDiscover: "Descubre catálogos base definidos en código.",
        aDiff: "Calcula diferencias entre código y estado en BD.",
        aSync: "Ejecuta `scripe catalog sync` con `--prune-orphans` y `--dry-run` opcionales.",
        warnTitle: "Seguridad en Producción",
        warnBody:
          "La limpieza de huérfanos en producción exige confirmación explícita y `--confirm`.",
      },
      crypto: {
        title: "Estudio de Criptografía",
        description:
          "Monitorización de keyring, Magic Frame v2, rotación de claves y rewrap sin tiempo de inactividad (/crypto).",
        intro:
          "La página de Criptografía (/crypto) muestra el estado del keyring (`AES-256-GCM + HKDF-SHA256`), versiones activas y controles de rewrap.",
        nKeyring: "Keyring",
        nRotate: "Rotación",
        nRewrap: "Rewrap por Lotes",
        nVerify: "Verificación",
        eRotate: "Rotar",
        eRewrap: "Re-cifrar",
        eVerify: "Verificar",
        hSurface: "Componentes",
        thControl: "Componente",
        thBehavior: "Comportamiento",
        sMetrics: "Tarjetas de Resumen",
        sMetricsD:
          "Muestra el ID de clave activa, `Magic Frame v2`, total de registros y proveedor BD.",
        sKeyring: "KeyringTable",
        sKeyringD: "Lista cada versión de clave, estado, algoritmo y huella enmascarada.",
        sRotate: "Rotar Clave de Plataforma",
        sRotateD: "Ejecuta `scripe crypto rotate --platform`.",
        sRewrap: "RewrapJobMonitor",
        sRewrapD: "Ejecuta `scripe crypto rewrap --batch 500` sin interrupciones.",
        noteTitle: "Cero Exposición de Claves",
        noteBody:
          "El material de clave siempre se enmascara (`materialMasked`) en las respuestas de la API.",
      },
      documentation: {
        title: "Centro de Documentación",
        description:
          "Explora, busca, puntúa, valida y exporta la documentación de SCRIPE en los 7 idiomas desde Studio (/documentation).",
        intro:
          "El centro (/documentation) integra `scripe docs` en Studio: conteo de palabras, puntuación de salud (0–100), detección de páginas obsoletas, árbol Markdown y búsqueda.",
        nPortal: "Fuente Portal TS",
        nSync: "Docs Sync",
        nHealth: "Índice de Salud",
        nExport: "Libro / PDF / DOCX",
        eCompile: "Compilar",
        eScore: "Auditar",
        eBundle: "Exportar",
        hTabs: "Pestañas y Flujos",
        thControl: "Control",
        thBehavior: "Comportamiento",
        tOverview: "Resumen",
        tOverviewD: "Muestra total de páginas, palabras, salud media e indicadores por idioma.",
        tHealth: "Salud y Obsolescencia",
        tHealthD:
          "Clasifica páginas de 0 a 100 con sugerencias y detecta documentación desactualizada.",
        tBrowser: "Árbol y Lector Markdown",
        tBrowserD: "Explorador de archivos con resaltado de sintaxis GFM.",
        tSearch: "Búsqueda de Texto Completo",
        tSearchD: "Busca en todos los archivos Markdown con línea y contexto.",
        tActions: "Acciones del Motor Docs",
        tActionsD: "Ejecuta `docs sync`, `validate`, `coverage`, `diff`, `export` y `ci`.",
        hApi: "API del Motor",
        thMethod: "Método",
        thPath: "Endpoint",
        aRead: "Consulta el árbol, archivos, estadísticas y búsqueda.",
        aAudit: "Inspecciona cobertura, obsolescencia, salud y paridad de 7 idiomas.",
        aSync: "Reconcilia e ingiere metadatos en Studio SQLite (`docs_pages`).",
        aActions: "Lanza acciones CLI de documentación con streaming en terminal.",
        tipTitle: "Fuente Única de Verdad",
        tipBody:
          "Edita en `SCRIPE-Docs-Portal` y ejecuta `scripe docs sync --lang all` para regenerar Markdown.",
      },
      themes: {
        title: "Laboratorio de Temas (20)",
        description:
          "Galería interactiva y selector para las 20 direcciones visuales de SCRIPE CLI y Studio (/themes).",
        intro:
          "Theme Lab (/themes) muestra los 20 estilos visuales de SCRIPE con banners ASCII y paletas, guardando la selección con `scripe theme set`.",
        nCatalog: "20 Temas",
        nPreview: "Vista Previa",
        nPersist: "scripe.config.json",
        eSelect: "Elegir",
        eApply: "Guardar",
        hCategories: "Categorías de Temas",
        thCategory: "Categoría",
        thDetails: "Estilos Incluidos",
        cFlagship: "Flagship",
        cFlagshipD: "Incluye `tri-material` con Signal Lime (#C6FF00) y Graphite Slate.",
        cEnterprise: "Enterprise",
        cEnterpriseD: "Paletas de alto contraste como `titanium-cyber`.",
        cCyber: "Cyber",
        cCyberD: "Paletas neón como `hyper-neon`.",
        cSports: "Sports",
        cSportsD: "Paletas temáticas para Football Academy OS.",
        cMinimal: "Minimal",
        cMinimalD: "Paletas sobrias de bajo deslumbramiento.",
        noteTitle: "Estado Compartido",
        noteBody: "Guardar un tema actualiza `scripe.config.json` para CLI y Studio.",
      },
      astraflow: {
        aBaseline: "Guardar una línea base.",
        aBaselineGet: "Obtener una línea base por nombre (JSON).",
        aBaselines: "Listar las líneas base guardadas.",
        aCommands: "Catálogo de comandos disponibles usado para construir los formularios.",
        aCompare: "Comparar el código actual con una línea base.",
        aDoctor: "Ejecutar las comprobaciones de doctor.",
        aExport: "Escribir el paquete de exportación.",
        aInstall: "Restaurar las herramientas del manifiesto del proyecto.",
        aPreview: "Previsualizar la línea CLI exacta sin ejecutarla.",
        aRun: "Ejecutar un comando; la salida se transmite al terminal de Studio.",
        aStatus: "Versión instalada frente a fijada de AstraFlow CLI.",
        aUninstall:
          "Elimina la herramienta global solo en modo independiente. Quitar una herramienta del proyecto requiere revisar el cambio en el manifiesto.",
        aUpdate: "Restaurar las herramientas del proyecto tras actualizar ambos manifiestos.",
        apiIntro:
          "La página de Studio habla con el motor de Studio mediante endpoints autenticados bajo /api. Envuelven la misma funcionalidad de la CLI, así que también puede automatizarlos.",
        bCompare: "Comparar ahora",
        bCompareD:
          "Genera un informe del código actual y lo compara con la línea base seleccionada, listando lo añadido y lo eliminado.",
        bDownload: "Descargar JSON",
        bDownloadD: "Descarga el informe de línea base almacenado como archivo JSON.",
        bIntro:
          "La pestaña Baselines es la interfaz visual de baseline, baselines y compare. Las líneas base se guardan en .scripe/astraflow/baselines.",
        bList: "Lista",
        bListD: "Muestra cada línea base guardada.",
        bNote:
          "Como los ids de elemento contienen números de línea, una sola línea insertada puede aparecer como una entrada eliminada y otra añadida. Guarde una línea base nueva tras ediciones grandes.",
        bSave: "Guardar",
        bSaveD:
          "Guarda una nueva línea base del código actual con el nombre que elija (letras, dígitos, punto, guion, guion bajo; máx. 64).",
        dChecks: "Comprobaciones realizadas",
        dChecksD:
          "SDK de .NET; CLI instalada y sincronizada; sincronía de la familia de paquetes; gestión central de paquetes sin versiones fijas en código; aislamiento de generadores (PrivateAssets=all); referencias heredadas a MediatR/AutoMapper.",
        dIntro:
          "La pestaña Doctor ejecuta las mismas comprobaciones que scripe astraflow doctor y lista cada una como pass, warn o fail. Donde existe una reparación automática, la comprobación ofrece Run fix.",
        dReal:
          "En este repositorio todas las comprobaciones pasan salvo una advertencia: 1 file(s) still reference MediatR or AutoMapper.",
        description:
          "Recorrido por la página AstraFlow de SCRIPE Studio: pestañas Workbench, visor de Graph, Baselines y Doctor, y la API del motor que las respalda.",
        eTab: "Pestaña",
        flowTitle: "Estructura de la página",
        gCap: "Límite de elementos por sección",
        gCapD:
          "Elija 100, 250, 500 o 1000 elementos por sección para mantener fluidos los grafos grandes.",
        gDownloads: "Descargas",
        gDownloadsD:
          "SVG, PNG, Mermaid (filtrado a lo mostrado), el .mmd completo, DOT y un botón de copiar.",
        gGen: "Generar",
        gGenD:
          "Entradas: ruta, dirección (TB o LR) y clúster. Ejecuta el comando graph y carga el resultado en el visor.",
        gIntro:
          "La pestaña Graph genera el grafo de handlers y mapeos y lo muestra en un visor interactivo que sigue el tema activo de Studio. En SCRIPE-Backend/src el grafo tiene unas 972 líneas, por lo que el visor puede limitar cuántos elementos dibuja cada sección.",
        gNav: "Zoom, desplazamiento, ajustar, pantalla completa",
        gNavD:
          "Navegue por grafos grandes con zoom, desplazamiento, botón de ajuste y modo de pantalla completa.",
        gTheme: "Visor que sigue el tema",
        gThemeD:
          "Los colores siguen el tema activo de Studio, así que tanto el claro como el oscuro son legibles.",
        gToggles: "Interruptores de sección",
        gTogglesD: "Muestra u oculta cada sección del grafo de forma independiente.",
        groupTitle: "AstraFlow",
        hApi: "API del motor",
        hBaselines: "Pestaña Baselines",
        hDoctor: "Pestaña Doctor",
        hGraph: "Pestaña Graph",
        hResult: "Vista de resultados estructurada",
        hSteps: "Recorrido rápido",
        hWorkbench: "Pestaña Workbench",
        intro:
          "En SCRIPE Studio, abre Infraestructura > AstraFlow en /astraflow. Las cuatro pestañas son Workbench, Graph, Baselines y Doctor.",
        introVersions:
          "Workbench muestra las versiones de los paquetes del backend. Ejecuta scripe astraflow status desde la raíz del repositorio para verificar la herramienta del proyecto.",
        nBaselines: "Baselines",
        nDoctor: "Doctor",
        nGraph: "Graph",
        nPage: "/astraflow",
        nWarn:
          "Studio no añade análisis propio. Límites como los ids con números de línea, el escaneo por tokens de texto y el escaneo de unos 25 segundos en SCRIPE-Backend/src se aplican aquí exactamente como se describe en la página AstraFlow CLI.",
        nWarnTitle: "Mismos resultados que en el terminal",
        nWorkbench: "Workbench",
        rCards: "Tarjetas de sección",
        rCardsD:
          "Una tarjeta por sección del informe (handlers, notificaciones, mapeos, proyecciones) con su número de elementos.",
        rCsv: "Descarga CSV",
        rCsvD: "Exporta los elementos filtrados actualmente como archivo CSV.",
        rFilters: "Filtros de tipo y módulo",
        rFiltersD: "Limita la lista a un tipo de elemento o a un módulo.",
        rFindings: "Hallazgos por severidad",
        rFindingsD: "Los hallazgos (código, severidad, asunto, mensaje) se agrupan por severidad.",
        rIntro:
          "Los resultados con forma de informe (secciones de elementos más hallazgos) se muestran como tarjetas en lugar de JSON sin procesar, y la salida sin procesar está siempre a un clic.",
        rPaging: "Paginación",
        rPagingD:
          "Los conjuntos de resultados grandes (el backend tiene cientos de handlers) se paginan.",
        rRaw: "Vista sin procesar y descarga",
        rRawD: "Cambia a la salida sin procesar y la descarga como archivo.",
        rSearch: "Búsqueda",
        rSearchD: "Búsqueda de texto libre en ids, orígenes y detalles de los elementos.",
        s1c: "Elija Infraestructura > AstraFlow en la barra lateral de Studio (ruta /astraflow). Si falta la CLI, instálela desde Workbench.",
        s1t: "Abra la página",
        s2c: "En Workbench elija report, deje la ruta predeterminada, pulse Run y filtre las tarjetas de sección.",
        s2t: "Ejecute un informe",
        s3c: "Abra Baselines, nómbrela before-refactor y guarde. Cambie código y pulse Compare now.",
        s3t: "Guarde una línea base",
        s4c: "Abra Graph, elija dirección y clúster, genere y baje el límite por sección si la vista está saturada.",
        s4t: "Mire el grafo",
        thBehavior: "Comportamiento",
        thControl: "Control",
        thMethod: "Método",
        thPath: "Ruta",
        thPurpose: "Propósito",
        title: "AstraFlow",
        wExport: "Tarjeta de paquete de exportación",
        wExportD:
          "Ejecuta export y escribe todos los archivos de informe, grafo, scan y validate en una carpeta (por defecto reports/astraflow/<timestamp>).",
        wForm: "Formulario de comando",
        wFormD:
          "Un formulario por comando con los mismos parámetros que la CLI (ruta, formato de salida, detalle, --out, etc.).",
        wIntro:
          "Workbench ejecuta cualquier comando scripe astraflow desde un formulario. Cada comando tiene su formulario y una línea en vivo muestra el comando CLI exacto para copiarlo a un terminal o script.",
        wLive: "Línea CLI en vivo",
        wLiveD: "Muestra el comando tal como se ejecutará y se copia con un clic.",
        wPinned: "Familia de paquetes fijada",
        wPinnedD:
          "Lista las versiones de paquetes AstraFlow fijadas en Directory.Packages.props, los mismos datos que scripe astraflow versions.",
        wRun: "Ejecutar",
        wRunD:
          "Ejecuta el comando y muestra debajo la vista de resultados estructurada. La salida también se transmite al terminal de Studio.",
        wTerm: "Abrir en terminal",
        wTermD: "Abre el terminal de Studio con el comando para ejecutarlo o editarlo allí.",
      },
      codegenGroup: {
        title: "Catálogo de Generadores y Artefactos",
      },
      configGroup: {
        title: "Explorador de Entornos y Paquetes",
      },
      coreGroup: {
        title: "Núcleo y Arquitectura de Studio",
      },
      dashboard: {
        description:
          "Referencia arquitectónica y manual operativo completo para dashboard dentro del ecosistema SCRIPE.",
        edgePoll: "Transición Poll",
        edgeProbe: "Transición Probe",
        edgeStream: "Transición Stream",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para dashboard, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeHealth: "Nodo Health",
        nodeHub: "Nodo Hub",
        nodeMetrics: "Nodo Metrics",
        nodeWorkers: "Nodo Workers",
        termOutputHealth:
          "Motor SCRIPE: Ejecutado exitosamente para [Health]. Artefactos generados verificados sin advertencias.",
        termOutputTelemetry:
          "Motor SCRIPE: Ejecutado exitosamente para [Telemetry]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Dashboard",
      },
      database: {
        description:
          "Referencia arquitectónica y manual operativo completo para database dentro del ecosistema SCRIPE.",
        edgeMigrate: "Transición Migrate",
        edgePlan: "Transición Plan",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para database, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeEf: "Nodo Ef",
        nodePg: "Nodo Pg",
        nodeSqlServer: "Nodo SqlServer",
        nodeUi: "Nodo Ui",
        termOutputMig:
          "Motor SCRIPE: Ejecutado exitosamente para [Mig]. Artefactos generados verificados sin advertencias.",
        termOutputSeed:
          "Motor SCRIPE: Ejecutado exitosamente para [Seed]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Database",
      },
      designGroup: {
        title: "Diseño Visual de Dominios y Esquemas",
      },
      docker: {
        description:
          "Referencia arquitectónica y manual operativo completo para docker dentro del ecosistema SCRIPE.",
        edgeApi: "Transición Api",
        edgeDeploy: "Transición Deploy",
        edgeOrch: "Transición Orch",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para docker, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeCompose: "Nodo Compose",
        nodeSocket: "Nodo Socket",
        nodeStudio: "Nodo Studio",
        nodeSwarm: "Nodo Swarm",
        termOutputTopology:
          "Motor SCRIPE: Ejecutado exitosamente para [Topology]. Artefactos generados verificados sin advertencias.",
        termOutputVolumes:
          "Motor SCRIPE: Ejecutado exitosamente para [Volumes]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Docker",
      },
      engineApi: {
        description:
          "Referencia arquitectónica y manual operativo completo para engineApi dentro del ecosistema SCRIPE.",
        edgeBidirectional: "Transición Bidirectional",
        edgeHandle: "Transición Handle",
        edgeHttp: "Transición Http",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para engineApi, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeClient: "Nodo Client",
        nodeDispatcher: "Nodo Dispatcher",
        nodeRest: "Nodo Rest",
        nodeWs: "Nodo Ws",
        termOutputRest:
          "Motor SCRIPE: Ejecutado exitosamente para [Rest]. Artefactos generados verificados sin advertencias.",
        termOutputWs:
          "Motor SCRIPE: Ejecutado exitosamente para [Ws]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Engine Api",
      },
      enterpriseCrypto: {
        description:
          "Referencia arquitectónica y manual operativo completo para enterpriseCrypto dentro del ecosistema SCRIPE.",
        edgeEncrypt: "Transición Encrypt",
        edgeWrapDek: "Transición WrapDek",
        edgeWrapKek: "Transición WrapKek",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para enterpriseCrypto, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeDek: "Nodo Dek",
        nodeFields: "Nodo Fields",
        nodeKek: "Nodo Kek",
        nodeMaster: "Nodo Master",
        termOutputKeystore:
          "Motor SCRIPE: Ejecutado exitosamente para [Keystore]. Artefactos generados verificados sin advertencias.",
        termOutputRotate:
          "Motor SCRIPE: Ejecutado exitosamente para [Rotate]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Enterprise Crypto",
      },
      environment: {
        description:
          "Referencia arquitectónica y manual operativo completo para environment dentro del ecosistema SCRIPE.",
        edgeDecrypt: "Transición Decrypt",
        edgeMerge: "Transición Merge",
        edgeValidate: "Transición Validate",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para environment, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeAppSettings: "Nodo AppSettings",
        nodeEnv: "Nodo Env",
        nodeSchema: "Nodo Schema",
        nodeVault: "Nodo Vault",
        termOutputMask:
          "Motor SCRIPE: Ejecutado exitosamente para [Mask]. Artefactos generados verificados sin advertencias.",
        termOutputMatrix:
          "Motor SCRIPE: Ejecutado exitosamente para [Matrix]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Environment",
      },
      generators: {
        description:
          "Referencia arquitectónica y manual operativo completo para generators dentro del ecosistema SCRIPE.",
        edgeCompile: "Transición Compile",
        edgeEmit: "Transición Emit",
        edgeSelect: "Transición Select",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para generators, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeArtifacts: "Nodo Artifacts",
        nodeGenerator: "Nodo Generator",
        nodeTemplates: "Nodo Templates",
        nodeWizard: "Nodo Wizard",
        termOutputCatalog:
          "Motor SCRIPE: Ejecutado exitosamente para [Catalog]. Artefactos generados verificados sin advertencias.",
        termOutputEvolve:
          "Motor SCRIPE: Ejecutado exitosamente para [Evolve]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Generators",
      },
      internalsGroup: {
        title: "Aspectos Internos y Protocolo API",
      },
      liveIde: {
        description:
          "Referencia arquitectónica y manual operativo completo para liveIde dentro del ecosistema SCRIPE.",
        edgePersist: "Transición Persist",
        edgeStream: "Transición Stream",
        edgeTransform: "Transición Transform",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para liveIde, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeAst: "Nodo Ast",
        nodeCanvas: "Nodo Canvas",
        nodeDisk: "Nodo Disk",
        nodeMonaco: "Nodo Monaco",
        termOutputDiff:
          "Motor SCRIPE: Ejecutado exitosamente para [Diff]. Artefactos generados verificados sin advertencias.",
        termOutputPreview:
          "Motor SCRIPE: Ejecutado exitosamente para [Preview]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Live Ide",
      },
      localization: {
        description:
          "Referencia arquitectónica y manual operativo completo para localization dentro del ecosistema SCRIPE.",
        edgeSeed: "Transición Seed",
        edgeSync: "Transición Sync",
        edgeValidate: "Transición Validate",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para localization, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeEditor: "Nodo Editor",
        nodeEn: "Nodo En",
        nodeLocales: "Nodo Locales",
        nodeParity: "Nodo Parity",
        termOutputEditor:
          "Motor SCRIPE: Ejecutado exitosamente para [Editor]. Artefactos generados verificados sin advertencias.",
        termOutputMatrix:
          "Motor SCRIPE: Ejecutado exitosamente para [Matrix]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Localization",
      },
      modules: {
        description:
          "Referencia arquitectónica y manual operativo completo para modules dentro del ecosistema SCRIPE.",
        edgeDdd: "Transición Ddd",
        edgeDispatch: "Transición Dispatch",
        edgeImpl: "Transición Impl",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para modules, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeApp: "Nodo App",
        nodeDomain: "Nodo Domain",
        nodeInfra: "Nodo Infra",
        nodeWeb: "Nodo Web",
        termOutputGraph:
          "Motor SCRIPE: Ejecutado exitosamente para [Graph]. Artefactos generados verificados sin advertencias.",
        termOutputScaff:
          "Motor SCRIPE: Ejecutado exitosamente para [Scaff]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Modules",
      },
      monitoring: {
        description:
          "Referencia arquitectónica y manual operativo completo para monitoring dentro del ecosistema SCRIPE.",
        edgeEmit: "Transición Emit",
        edgeExport: "Transición Export",
        edgeRender: "Transición Render",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para monitoring, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeCollector: "Nodo Collector",
        nodeDashboard: "Nodo Dashboard",
        nodeOtel: "Nodo Otel",
        nodeService: "Nodo Service",
        termOutputMetrics:
          "Motor SCRIPE: Ejecutado exitosamente para [Metrics]. Artefactos generados verificados sin advertencias.",
        termOutputTrace:
          "Motor SCRIPE: Ejecutado exitosamente para [Trace]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Monitoring",
      },
      opsGroup: {
        title: "Servidores y Operaciones de Contenedores",
      },
      overview: {
        description:
          "Referencia arquitectónica y manual operativo completo para overview dentro del ecosistema SCRIPE.",
        edgeFs: "Transición Fs",
        edgeRpc: "Transición Rpc",
        edgeWs: "Transición Ws",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para overview, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeEngine: "Nodo Engine",
        nodeIpc: "Nodo Ipc",
        nodeMonorepo: "Nodo Monorepo",
        nodeUi: "Nodo Ui",
        termOutputBuild:
          "Motor SCRIPE: Ejecutado exitosamente para [Build]. Artefactos generados verificados sin advertencias.",
        termOutputDaemon:
          "Motor SCRIPE: Ejecutado exitosamente para [Daemon]. Artefactos generados verificados sin advertencias.",
        termOutputStart:
          "Motor SCRIPE: Ejecutado exitosamente para [Start]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Overview",
      },
      packages: {
        description:
          "Referencia arquitectónica y manual operativo completo para packages dentro del ecosistema SCRIPE.",
        edgeAudit: "Transición Audit",
        edgeResolveDotnet: "Transición ResolveDotnet",
        edgeResolveNode: "Transición ResolveNode",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para packages, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeManifest: "Nodo Manifest",
        nodeNuget: "Nodo Nuget",
        nodePnpm: "Nodo Pnpm",
        nodeSbom: "Nodo Sbom",
        termOutputCve:
          "Motor SCRIPE: Ejecutado exitosamente para [Cve]. Artefactos generados verificados sin advertencias.",
        termOutputDeps:
          "Motor SCRIPE: Ejecutado exitosamente para [Deps]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Packages",
      },
      persistGroup: {
        title: "Gestión de Base de Datos y Multi-BD",
      },
      propBuilder: {
        description:
          "Referencia arquitectónica y manual operativo completo para propBuilder dentro del ecosistema SCRIPE.",
        edgeEmit: "Transición Emit",
        edgeInfer: "Transición Infer",
        edgeParse: "Transición Parse",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para propBuilder, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeDsl: "Nodo Dsl",
        nodeEntity: "Nodo Entity",
        nodeInput: "Nodo Input",
        nodeValidators: "Nodo Validators",
        termOutputBitwise:
          "Motor SCRIPE: Ejecutado exitosamente para [Bitwise]. Artefactos generados verificados sin advertencias.",
        termOutputDsl:
          "Motor SCRIPE: Ejecutado exitosamente para [Dsl]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Prop Builder",
      },
      qualityArch: {
        description:
          "Referencia arquitectónica y manual operativo completo para qualityArch dentro del ecosistema SCRIPE.",
        edgeEnforce: "Transición Enforce",
        edgeLint: "Transición Lint",
        edgeMap: "Transición Map",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para qualityArch, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeGate: "Nodo Gate",
        nodeParser: "Nodo Parser",
        nodeReport: "Nodo Report",
        nodeRules: "Nodo Rules",
        termOutputAst:
          "Motor SCRIPE: Ejecutado exitosamente para [Ast]. Artefactos generados verificados sin advertencias.",
        termOutputHeat:
          "Motor SCRIPE: Ejecutado exitosamente para [Heat]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Quality Arch",
      },
      qualityGroup: {
        title: "Gobernanza de Arquitectura y Pruebas",
      },
      schemaDesigner: {
        description:
          "Referencia arquitectónica y manual operativo completo para schemaDesigner dentro del ecosistema SCRIPE.",
        edgeAst: "Transición Ast",
        edgeCard: "Transición Card",
        edgeSync: "Transición Sync",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para schemaDesigner, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeCanvas: "Nodo Canvas",
        nodeCodegen: "Nodo Codegen",
        nodeEfCore: "Nodo EfCore",
        nodeRelations: "Nodo Relations",
        termOutputDiff:
          "Motor SCRIPE: Ejecutado exitosamente para [Diff]. Artefactos generados verificados sin advertencias.",
        termOutputErd:
          "Motor SCRIPE: Ejecutado exitosamente para [Erd]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Schema Designer",
      },
      secGroup: {
        title: "Seguridad, Inquilinos e Idiomas",
      },
      secTenants: {
        description:
          "Referencia arquitectónica y manual operativo completo para secTenants dentro del ecosistema SCRIPE.",
        edgeAuthorize: "Transición Authorize",
        edgeBind: "Transición Bind",
        edgeEnforce: "Transición Enforce",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para secTenants, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodePerms: "Nodo Perms",
        nodeQueryFilter: "Nodo QueryFilter",
        nodeRoles: "Nodo Roles",
        nodeTenant: "Nodo Tenant",
        termOutputIsolation:
          "Motor SCRIPE: Ejecutado exitosamente para [Isolation]. Artefactos generados verificados sin advertencias.",
        termOutputPbac:
          "Motor SCRIPE: Ejecutado exitosamente para [Pbac]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Sec Tenants",
      },
      servers: {
        description:
          "Referencia arquitectónica y manual operativo completo para servers dentro del ecosistema SCRIPE.",
        edgeWatch: "Transición Watch",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para servers, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeApi: "Nodo Api",
        nodeDocs: "Nodo Docs",
        nodeSuper: "Nodo Super",
        nodeWeb: "Nodo Web",
        termOutputRestart:
          "Motor SCRIPE: Ejecutado exitosamente para [Restart]. Artefactos generados verificados sin advertencias.",
        termOutputSuper:
          "Motor SCRIPE: Ejecutado exitosamente para [Super]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Servers",
      },
      termPalette: {
        description:
          "Referencia arquitectónica y manual operativo completo para termPalette dentro del ecosistema SCRIPE.",
        edgeDispatch: "Transición Dispatch",
        edgeSearch: "Transición Search",
        edgeTrigger: "Transición Trigger",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para termPalette, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeExec: "Nodo Exec",
        nodeFuzzy: "Nodo Fuzzy",
        nodeHotkey: "Nodo Hotkey",
        nodePalette: "Nodo Palette",
        termOutputMacro:
          "Motor SCRIPE: Ejecutado exitosamente para [Macro]. Artefactos generados verificados sin advertencias.",
        termOutputPalette:
          "Motor SCRIPE: Ejecutado exitosamente para [Palette]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Term Palette",
      },
      terminalGroup: {
        title: "Paleta de Comandos y Monitoreo",
      },
      testing: {
        description:
          "Referencia arquitectónica y manual operativo completo para testing dentro del ecosistema SCRIPE.",
        edgeE2e: "Transición E2e",
        edgeReport: "Transición Report",
        edgeUnit: "Transición Unit",
        intro:
          "Inmersión arquitectónica profunda y guía de desarrollo para testing, detallando flujos de trabajo, parámetros y puertas de verificación.",
        nodeCoverage: "Nodo Coverage",
        nodePlaywright: "Nodo Playwright",
        nodeRunner: "Nodo Runner",
        nodeVitest: "Nodo Vitest",
        termOutputE2e:
          "Motor SCRIPE: Ejecutado exitosamente para [E2e]. Artefactos generados verificados sin advertencias.",
        termOutputRun:
          "Motor SCRIPE: Ejecutado exitosamente para [Run]. Artefactos generados verificados sin advertencias.",
        termTitle: "Simulación Interactiva de CLI y Terminal",
        title: "Documentación de Testing",
      },
      title: "SCRIPE Studio",
    },
  },
};
