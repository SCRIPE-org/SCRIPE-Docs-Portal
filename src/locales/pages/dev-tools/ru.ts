/**
 * Docs page locale — RU
 * Developer Tools & Studio Documentation
 */
export const ru = {
  devTools: {
    cli: {
      astraflow: {
        ciIntro:
          "Два типичных шлюза: проваливать конвейер при неожиданном изменении набора обработчиков и публиковать SARIF, чтобы замечания появлялись в code scanning.",
        ciNote:
          "Файл базовой линии лежит в .scripe/astraflow/baselines/. Закоммитьте его (или восстанавливайте как артефакт CI), чтобы compare было с чем сравнивать.",
        dBaseline:
          "Формирует JSON-отчёт и сохраняет его как именованную базовую линию в .scripe/astraflow/baselines/<name>.json.",
        dBaselines: "Показывает сохранённые базовые линии.",
        dCompare:
          "Формирует новый отчёт и сравнивает его с сохранённой базовой линией. С --fail-on-change становится CI-шлюзом и завершается с кодом 1 при любом добавлении или удалении.",
        dDiff:
          "Сравнивает два JSON-отчёта по наборам section:id и перечисляет добавленное и удалённое.",
        dDoctor:
          "Проверяет .NET SDK, установлена ли CLI и синхронизирована ли она, согласованность семейства пакетов, централизованное управление пакетами без жёстко прописанных версий, изоляцию генераторов (PrivateAssets=all) и устаревшие ссылки на MediatR/AutoMapper.",
        dExport:
          "Записывает все форматы отчёта (json, md, sarif, txt), оба формата графа (mmd, dot), scan.json и validate.json в одну папку, по умолчанию reports/astraflow/<timestamp>.",
        dGraph: "Экспортирует граф обработчиков и маппингов в Mermaid (по умолчанию) или DOT.",
        dInspect:
          "Анализирует обработчики, уведомления, маппинги или проекции. Передайте один из четырёх видов и/или путь; без вида выводятся все разделы.",
        dInstall:
          "Восстанавливает локальные инструменты по корневому манифесту. Если версии пакетов и CLI различаются, команда останавливается без перехода к глобальному инструменту.",
        dReport:
          "Формирует полный отчёт AstraFlow: обработчики, уведомления, маппинги, проекции и замечания.",
        dRun: "Выполняет любую «сырую» команду AstraFlow CLI. Всё после -- передаётся astraflow без изменений.",
        dScan:
          "Сканирует файлы .cs и .csproj на использование MediatR и AutoMapper, которое можно перенести на AstraFlow.",
        dStatus: "Показывает установленную версию AstraFlow CLI рядом с закреплённой.",
        dUninstall:
          "Удаляет глобальный инструмент только в автономном режиме. Для удаления инструмента проекта требуется проверка изменений манифеста.",
        dUpdate:
          "Обновите оба манифеста, восстановите инструменты проекта и проверьте результат командой scripe astraflow status. Автономное обновление запрещает понижение версии и замену неизвестной версии.",
        dValidate:
          "Проверяет регистрации AstraFlow и планы маппинга. Код завершения равен 1 только если путь не существует или цель .json содержит некорректный JSON.",
        dVersions: "Перечисляет закреплённые версии семейства пакетов AstraFlow.",
        description:
          "Установка, вызов и автоматизация dotnet-инструмента AstraFlow.Cli через scripe astraflow: inspect, validate, report, diff, graph, scan, базовые линии, CI-шлюз compare, пакет экспорта и doctor.",
        eAstra: "Любая passthrough-команда: код завершения astraflow передаётся без изменений.",
        eBaseline: "baseline / compare: неверное имя базовой линии или сбой базового отчёта.",
        eBaselineChange: "Снимок сохранён",
        eChangeCompare: "Добавлено / удалено",
        eCompare:
          "compare --fail-on-change: отчёт отличается от базовой линии. Также при неверном имени или отсутствии файла базовой линии.",
        eCompareExport: "Пакет доказательств",
        eDoctor:
          "doctor: хотя бы одна проверка имеет статус fail. Предупреждения не влияют на код завершения.",
        eExport: "export: хотя бы один элемент экспорта завершился ошибкой.",
        eInstallBaseline: "Закреплённая версия",
        eOk: "Успех.",
        eValidate: "validate: только если путь не существует или цель .json некорректна.",
        fAfter: "Более поздний JSON-отчёт (обязательно).",
        fBefore: "Более ранний JSON-отчёт (обязательно).",
        fCluster: "Группирует узлы графа в кластеры по модулям.",
        fDetail: "Добавляет подробные строки в вывод инспекции.",
        fDirection: "Направление раскладки: TB (сверху вниз) или LR (слева направо).",
        fDry: "Выводит исходную команду вместо её выполнения.",
        fFail:
          "Завершается с кодом 1, если по сравнению с базовой линией что-то добавлено или удалено (CI-шлюз).",
        fFormat: "Формат графа: mermaid или dot. По умолчанию в AstraFlow: mermaid.",
        fJson: "Выводит JSON для машинной обработки.",
        fKind: "handlers, notifications, mappings или projections, при желании за ними путь.",
        fName:
          "Имя базовой линии. Буквы, цифры, точка, дефис или подчёркивание (до 64). По умолчанию: baseline.",
        fNone: "У этой команды нет параметров.",
        fOut: "Сохраняет вывод в этот файл.",
        fOutDir: "Папка вывода. По умолчанию: reports/astraflow/<timestamp>.",
        fOutputAll:
          "Формат вывода: json, markdown, sarif или text. По умолчанию в AstraFlow: json.",
        fOutputCompare:
          "Формат вывода: json, markdown или text. Без него выводится краткая сводка.",
        fOutputNoSarif: "Формат вывода: json, markdown или text. По умолчанию в AstraFlow: json.",
        fPath: "Папка или файл для анализа. По умолчанию: SCRIPE-Backend.",
        fRawArgs: "«Сырые» аргументы, передаваемые astraflow (обязательны, после --).",
        fToolVer:
          "В проекте опустите этот параметр или укажите закреплённую версию. Для автономной установки и обновления явно укажите стабильную версию (X.Y.Z).",
        flowIntro:
          "Установите один раз, сохраните базовую линию перед рефакторингом, измените код, сравните — и увидите, какие обработчики, уведомления, маппинги или проекции добавлены или удалены, затем экспортируйте полный пакет доказательств.",
        groupTitle: "AstraFlow",
        hCi: "Рецепты для CI",
        hExit: "Коды завершения",
        hFlow: "Рекомендуемый рабочий процесс",
        hJson: "Структура JSON-отчёта",
        hLifecycle: "Команды жизненного цикла",
        hMap: "Карта команд",
        hPassthrough: "Команды анализа (passthrough)",
        hTerm: "Попробуйте",
        hTrouble: "Особенности и устранение неполадок",
        hWorkflows: "Команды рабочих процессов SCRIPE",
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
          "Команда scripe astraflow проверяет обработчики, уведомления, правила сопоставления и проекции в SCRIPE-Backend. При каждом обновлении закрепляйте одну и ту же последнюю совместимую стабильную версию для всех пакетов AstraFlow в SCRIPE-Backend/Directory.Packages.props и для AstraFlow.Cli в файле .config/dotnet-tools.json в корне репозитория. Чтобы восстановить локальный инструмент, выполните dotnet tool restore в корне репозитория.",
        intro2:
          "Существует три семейства команд: жизненный цикл (install, update, uninstall, status, versions), passthrough (inspect, validate, report, diff, graph, scan, run) и рабочие процессы SCRIPE (baseline, baselines, compare, export, doctor). Всё это также доступно визуально в SCRIPE Studio на странице AstraFlow.",
        jsonIntro:
          "Все JSON-отчёты AstraFlow CLI имеют одинаковую структуру, на ней построены baseline, compare и просмотр результатов в Studio. diff сравнивает идентификаторы элементов как наборы <section>:<id>.",
        kLifecycle: "Жизненный цикл",
        kPassthrough: "Passthrough",
        kWorkflow: "Рабочий процесс",
        nBaseline: "baseline",
        nChange: "Изменение кода",
        nCompare: "compare",
        nExport: "export",
        nInstall: "install",
        tDry: "Параметр --dry-run показывает команду после проверки. Версии пакетов проекта можно узнать командой scripe astraflow versions.",
        tDryTitle: "Предпросмотр перед запуском",
        tIds: "Идентификаторы выглядят как File.cs:42:request-handler. Вставка или удаление строки над обработчиком меняет его идентификатор, поэтому diff и compare показывают его как удалённый плюс добавленный, хотя обработчик не менялся. Небольшие парные добавления/удаления в одном файле считайте шумом, а после крупных правок обновляйте базовую линию.",
        tIdsTitle: "Идентификаторы элементов содержат номера строк",
        tPath:
          "Команды scripe astraflow по умолчанию работают с SCRIPE-Backend, а «сырой» инструмент astraflow (и scripe astraflow run) — с текущей папкой. Указывайте путь явно, если вызываете run из другой рабочей папки.",
        tPathTitle: "Пути по умолчанию различаются",
        tScan:
          "AstraFlow CLI ищет токены IRequestHandler<, IStreamRequestHandler<, INotificationHandler<, IObjectMappingRule и IProjection<. Семантического анализа нет: динамически зарегистрированные обработчики, сгенерированный код и токены в комментариях и строках не распознаются как таковые.",
        tScanTitle: "Инспекция — текстовый поиск, а не Roslyn",
        tTime:
          "На SCRIPE-Backend/src отчёт занимает около 6 секунд, graph — около 4 секунд (972 строки), scan — около 25 секунд. При итерациях сужайте путь до папки модуля, а в CI предпочитайте export или report повторным запускам scan.",
        tTimeTitle: "Долгое сканирование всего бэкенда",
        tVal: "validate завершается с кодом 1 только если целевой путь отсутствует или цель .json содержит некорректный JSON. Замечания в отчёте код завершения не меняют, поэтому читайте массив findings (или используйте SARIF), а не полагайтесь на код выхода как на шлюз качества.",
        tValTitle: "Семантика кода завершения validate",
        termCompare:
          "# 1) Формирует отчёт сейчас. 2) Сравнивает с .scripe/astraflow/baselines/before-refactor.json.\n# С --fail-on-change код завершения равен 1, если что-то добавлено или удалено.\n# В идентификаторах есть номера строк: вставка строки над обработчиком выглядит как удалено + добавлено.",
        termDoctor:
          "# В этом репозитории все проверки проходят, кроме одного предупреждения:\n#   WARN  1 file(s) still reference MediatR or AutoMapper\n# Проверки: .NET SDK, CLI установлена и синхронизирована, согласованность семейства пакетов,\n# централизованное управление пакетами, изоляция генераторов, устаревшие ссылки на MediatR/AutoMapper.",
        termReport:
          "# Измерено на SCRIPE-Backend/src (около 6 секунд):\n#   952 обработчика, 5 уведомлений, 6 маппингов, 3 проекции\n# Вывод в JSON, если не указан -o; --out сохраняет его в файл.",
        termScan:
          "# Находит использование MediatR / AutoMapper в файлах .cs и .csproj.\n# Измерено на SCRIPE-Backend/src: около 25 секунд, 1 кандидат на миграцию.",
        termStatus:
          "# Сравнивает установленный инструмент с версией, закреплённой в SCRIPE-Backend/Directory.Packages.props.\n# --json выводит те же данные для скриптов.",
        termTitle: "Сессия AstraFlow CLI",
        thCode: "Код завершения",
        thCommand: "Команда",
        thDefault: "По умолчанию",
        thDesc: "Описание",
        thFlag: "Параметр / флаг",
        thKind: "Вид",
        thPurpose: "Назначение",
        thType: "Тип",
        thWhen: "Когда",
        title: "AstraFlow CLI",
      },
      archIntel: {
        cmdArchCheck: "Команда ArchCheck",
        cmdArchCheckDesc:
          "Сканирует монорепозиторий на соответствие инвариантам границ Чистой Архитектуры, проверяя отсутствие недопустимых входящих зависимостей из Domain.",
        cmdBenchmark: "Команда Benchmark",
        cmdBenchmarkDesc:
          "Выполняет микро-бенчмарки на критических путях для обнаружения утечек памяти и регрессий.",
        cmdDocsSync: "Команда DocsSync",
        cmdDocsSyncDesc:
          "Синхронизирует документацию Markdown и контракты OpenAPI с моделями клиентов TypeScript и схемами Zod.",
        cmdGraph: "Команда Graph",
        cmdGraphDesc:
          "Создает интерактивный визуальный граф зависимостей всех сборок C# и субмодулей React + Vite в формате Mermaid, текста или JSON.",
        cmdSearch: "Команда Search",
        cmdSearchDesc:
          "Выполняет семантический поиск с учетом AST по всем сущностям, обработчикам CQRS и эндпоинтам без шума сгенерированных файлов.",
        cmdUnused: "Команда Unused",
        cmdUnusedDesc:
          "Сканирует монорепозиторий на наличие мертвого кода, неиспользуемых экспортов, потерянных DTO и неиспользуемых репозиториев.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для archIntel в экосистеме SCRIPE.",
        edgeEnforce: "Переход Enforce",
        edgeEvaluate: "Переход Evaluate",
        edgeParse: "Переход Parse",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для archIntel с описанием рабочих процессов, параметров и проверок.",
        nodeAst: "Узел Ast",
        nodeGate: "Узел Gate",
        nodeMatrix: "Узел Matrix",
        nodeRules: "Узел Rules",
        termOutputArch:
          "Движок SCRIPE: Успешно выполнено для [Arch]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputBench:
          "Движок SCRIPE: Успешно выполнено для [Bench]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputGraph:
          "Движок SCRIPE: Успешно выполнено для [Graph]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputUnused:
          "Движок SCRIPE: Успешно выполнено для [Unused]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Arch Intel",
      },
      buildDevGroup: {
        title: "Серверы сборки и разработки",
      },
      buildServers: {
        cmdBuild: "Команда Build",
        cmdBuildDesc:
          "Компилирует цели монорепозитория (бэкенд .NET 10, фронтенд React + Vite или портал документации) с TreatWarningsAsErrors.",
        cmdDev: "Команда Dev",
        cmdDevDesc:
          "Запускает параллельные серверы разработки с горячей перезагрузкой (dotnet watch для API на :5001, Vite на :3000, docs на :3002).",
        cmdStart: "Команда Start",
        cmdStartDesc:
          "Запускает релизные продакшен-сборки служб бэкенда и приложений фронтенда в автономном режиме, оптимизированном для контейнеров.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для buildServers в экосистеме SCRIPE.",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для buildServers с описанием рабочих процессов, параметров и проверок.",
        termOutputBuildBe:
          "Движок SCRIPE: Успешно выполнено для [BuildBe]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputBuildFe:
          "Движок SCRIPE: Успешно выполнено для [BuildFe]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputDevAll:
          "Движок SCRIPE: Успешно выполнено для [DevAll]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputStart:
          "Движок SCRIPE: Успешно выполнено для [Start]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Build Servers",
      },
      cacheFeat: {
        cmdCacheFlush: "Команда CacheFlush",
        cmdCacheFlushDesc:
          "Очищает ключи L2 Redis для арендатора или глобально, сохраняя системные токены авторизации и распределенные блокировки.",
        cmdCacheStats: "Команда CacheStats",
        cmdCacheStatsDesc:
          "Сообщает в реальном времени об использовании памяти Redis, коэффициентах попаданий/промахов и метриках пула подключений.",
        cmdFeatList: "Команда FeatList",
        cmdFeatListDesc:
          "Выводит список всех функциональных флагов платформы и модулей с текущим состоянием развертывания и квотами.",
        cmdFeatToggle: "Команда FeatToggle",
        cmdFeatToggleDesc:
          "Динамически переключает функциональные флаги с мгновенным распространением через Redis pub/sub без перезапуска.",
        cmdWebhookTest: "Команда WebhookTest",
        cmdWebhookTestDesc:
          "Отправляет тестовый вебхук на зарегистрированные эндпоинты арендатора для проверки подписи HMAC и доставки.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для cacheFeat в экосистеме SCRIPE.",
        edgeCheckL1: "Переход CheckL1",
        edgeCheckRedis: "Переход CheckRedis",
        edgeMissDb: "Переход MissDb",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для cacheFeat с описанием рабочих процессов, параметров и проверок.",
        nodeDb: "Узел Db",
        nodeL1: "Узел L1",
        nodeQuery: "Узел Query",
        nodeRedis: "Узел Redis",
        termOutputFlush:
          "Движок SCRIPE: Успешно выполнено для [Flush]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputStats:
          "Движок SCRIPE: Успешно выполнено для [Stats]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputToggle:
          "Движок SCRIPE: Успешно выполнено для [Toggle]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputWebhook:
          "Движок SCRIPE: Успешно выполнено для [Webhook]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Cache Feat",
      },
      codeApp: {
        cmdNewCtrl: "Команда NewCtrl",
        cmdNewCtrlDesc:
          "Генерирует API-контроллер ASP.NET Core с REST CRUD глаголами, атрибутами авторизации PBAC и диспетчеризацией AstraFlow.",
        cmdNewDto: "Команда NewDto",
        cmdNewDtoDesc:
          "Генерирует записи DTO запросов и ответов с атрибутами System.Text.Json и гарантией неизменяемости.",
        cmdNewJob: "Команда NewJob",
        cmdNewJobDesc:
          "Генерирует фоновый воркер IAutoRegisteredJob с настраиваемым расписанием cron и поддержкой токена отмены.",
        cmdNewMapper: "Команда NewMapper",
        cmdNewMapperDesc:
          "Генерирует функции маппинга с нулевым выделением памяти, преобразующие DTO в сущности домена и обратно.",
        cmdNewMiddleware: "Команда NewMiddleware",
        cmdNewMiddlewareDesc:
          "Создает промежуточное ПО конвейера ASP.NET Core с автоматической регистрацией в контейнере DI в Program.cs.",
        cmdNewRepo: "Команда NewRepo",
        cmdNewRepoDesc:
          "Реализует интерфейс репозитория с использованием EF Core DbSet с кэшированием запросов и фильтрами мягкого удаления.",
        cmdNewSeeder: "Команда NewSeeder",
        cmdNewSeederDesc:
          "Создает сидеры базы данных для эталонных данных продакшена, тестовых выборок или фикстур.",
        cmdNewService: "Команда NewService",
        cmdNewServiceDesc:
          "Создает службу приложений домена, реализующую бизнес-оркестрацию между сущностями и Outbox.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для codeApp в экосистеме SCRIPE.",
        edgePersist: "Переход Persist",
        edgeQuery: "Переход Query",
        edgeSend: "Переход Send",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для codeApp с описанием рабочих процессов, параметров и проверок.",
        nodeCtrl: "Узел Ctrl",
        nodeDb: "Узел Db",
        nodeHandler: "Узел Handler",
        nodeRepo: "Узел Repo",
        termOutputCtrl:
          "Движок SCRIPE: Успешно выполнено для [Ctrl]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputDto:
          "Движок SCRIPE: Успешно выполнено для [Dto]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputJob:
          "Движок SCRIPE: Успешно выполнено для [Job]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputRepo:
          "Движок SCRIPE: Успешно выполнено для [Repo]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Code App",
      },
      codeDomain: {
        cmdEvolveEntity: "Команда EvolveEntity",
        cmdEvolveEntityDesc:
          "Применяет неразрушающие добавления свойств или преобразования типов к существующим сущностям домена.",
        cmdNewContract: "Команда NewContract",
        cmdNewContractDesc:
          "Определяет межмодульные интерфейсные контракты в Core без создания физических проектных зависимостей.",
        cmdNewEnum: "Команда NewEnum",
        cmdNewEnumDesc:
          "Создает строго типизированные перечисления домена с явными целочисленными индексами и строковой JSON-сериализацией.",
        cmdNewEvent: "Команда NewEvent",
        cmdNewEventDesc:
          "Создает запись события домена AstraFlow с фиксацией в транзакционном Outbox и скелетом обработчика событий.",
        cmdNewSpec: "Команда NewSpec",
        cmdNewSpecDesc:
          "Создает переиспользуемые фильтры запросов Ardalis.Specification с предикатами поиска, сортировки и пагинации.",
        cmdNewStateMachine: "Команда NewStateMachine",
        cmdNewStateMachineDesc:
          "Создает конечный автомат, управляющий переходами жизненного цикла сущности с условиями защиты и хуками событий.",
        cmdNewValidator: "Команда NewValidator",
        cmdNewValidatorDesc:
          "Создает классы правил FluentValidation, обеспечивающие соблюдение бизнес-ограничений и лимитов строк.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для codeDomain в экосистеме SCRIPE.",
        edgeCapture: "Переход Capture",
        edgeRaise: "Переход Raise",
        edgeTransition: "Переход Transition",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для codeDomain с описанием рабочих процессов, параметров и проверок.",
        nodeEntity: "Узел Entity",
        nodeEvent: "Узел Event",
        nodeOutbox: "Узел Outbox",
        nodeSm: "Узел Sm",
        termOutputContract:
          "Движок SCRIPE: Успешно выполнено для [Contract]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputEvent:
          "Движок SCRIPE: Успешно выполнено для [Event]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputSm:
          "Движок SCRIPE: Успешно выполнено для [Sm]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputSpec:
          "Движок SCRIPE: Успешно выполнено для [Spec]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Code Domain",
      },
      codeUi: {
        cmdNewComponent: "Команда NewComponent",
        cmdNewComponentDesc:
          "Создает UI-компонент React в строгом соответствии с примитивами общей дизайн-системы @core/ui/*.",
        cmdNewE2e: "Команда NewE2e",
        cmdNewE2eDesc:
          "Создает сквозные браузерные тесты Playwright, проверяющие критические пользовательские сценарии в Chromium, Firefox и WebKit.",
        cmdMobileGen: "Генераторы Flutter BLoC и экранов (new-bloc, new-screen)",
        cmdMobileGenDesc:
          "Генерирует триады SafeBloc и экраны/виджеты Flutter в приложении SCRIPE-Coach-App.",
        cmdNewHook: "Команда NewHook",
        cmdNewHookDesc:
          "Создает хук TanStack React Query (useQuery / useMutation) с автоматической инвалидацией кэша и внедрением зависимостей.",
        cmdNewPage: "Команда NewPage",
        cmdNewPageDesc:
          "Создает страницу маршрута React + Vite с защитой разрешений PBAC, хлебными крошками и адаптивным макетом панели.",
        cmdNewStorybook: "Команда NewStorybook",
        cmdNewStorybookDesc:
          "Выполняет корпоративную команду NewStorybook с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdNewZod: "Команда NewZod",
        cmdNewZodDesc:
          "Выполняет корпоративную команду NewZod с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdNewZustand: "Команда NewZustand",
        cmdNewZustandDesc:
          "Выполняет корпоративную команду NewZustand с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdSyncApi: "Команда SyncApi",
        cmdSyncApiDesc:
          "Регенерирует типы TypeScript, службы клиентов API и схемы Zod напрямую из эндпоинта OpenAPI бэкенда.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для codeUi в экосистеме SCRIPE.",
        edgeGenerate: "Переход Generate",
        edgeRender: "Переход Render",
        edgeValidate: "Переход Validate",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для codeUi с описанием рабочих процессов, параметров и проверок.",
        nodeHook: "Узел Hook",
        nodeSwagger: "Узел Swagger",
        nodeView: "Узел View",
        nodeZod: "Узел Zod",
        termOutputComp:
          "Движок SCRIPE: Успешно выполнено для [Comp]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputHook:
          "Движок SCRIPE: Успешно выполнено для [Hook]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputPage:
          "Движок SCRIPE: Успешно выполнено для [Page]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputSync:
          "Движок SCRIPE: Успешно выполнено для [Sync]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Code Ui",
      },
      codegenGroup: {
        title: "Генерация кода и срезы",
      },
      cryptoEnvelope: {
        cmdCryptoAll: "Команда CryptoAll",
        cmdCryptoAllDesc:
          "Выполняет корпоративную команду CryptoAll с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdCryptoRevoke: "Команда CryptoRevoke",
        cmdCryptoRevokeDesc:
          "Выполняет корпоративную команду CryptoRevoke с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdCryptoRewrap: "Команда CryptoRewrap",
        cmdCryptoRewrapDesc:
          "Выполняет корпоративную команду CryptoRewrap с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdCryptoRotate: "Команда CryptoRotate",
        cmdCryptoRotateDesc:
          "Выполняет корпоративную команду CryptoRotate с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdCryptoStatus: "Команда CryptoStatus",
        cmdCryptoStatusDesc:
          "Выполняет корпоративную команду CryptoStatus с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdCryptoVerify: "Команда CryptoVerify",
        cmdCryptoVerifyDesc:
          "Выполняет корпоративную команду CryptoVerify с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для cryptoEnvelope в экосистеме SCRIPE.",
        edgeEncrypt: "Переход Encrypt",
        edgePersist: "Переход Persist",
        edgeWrap: "Переход Wrap",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для cryptoEnvelope с описанием рабочих процессов, параметров и проверок.",
        nodeCipher: "Узел Cipher",
        nodeData: "Узел Data",
        nodeDek: "Узел Dek",
        nodeKek: "Узел Kek",
        termOutputRewrap:
          "Движок SCRIPE: Успешно выполнено для [Rewrap]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputRotate:
          "Движок SCRIPE: Успешно выполнено для [Rotate]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputStatus:
          "Движок SCRIPE: Успешно выполнено для [Status]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputVerify:
          "Движок SCRIPE: Успешно выполнено для [Verify]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Crypto Envelope",
      },
      dbGroup: {
        title: "Жизненный цикл БД и Multi-DB",
      },
      dbMigrations: {
        cmdAddMigration: "Команда AddMigration",
        cmdAddMigrationDesc:
          "Выполняет корпоративную команду AddMigration с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdDiff: "Команда Diff",
        cmdDiffDesc:
          "Выполняет корпоративную команду Diff с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdRls: "scripe db rls",
        cmdRlsDesc:
          "Проверка, применение, верификация политик RLS и настройка ролей с минимальными привилегиями (scripe_app / scripe_migrator) для SQL Server, PostgreSQL и Oracle.",
        cmdRemoveMigration: "Команда RemoveMigration",
        cmdRemoveMigrationDesc:
          "Выполняет корпоративную команду RemoveMigration с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdReset: "Команда Reset",
        cmdResetDesc:
          "Выполняет корпоративную команду Reset с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdStatus: "Команда Status",
        cmdStatusDesc:
          "Выполняет корпоративную команду Status с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdUpdate: "Команда Update",
        cmdUpdateDesc:
          "Выполняет корпоративную команду Update с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для dbMigrations в экосистеме SCRIPE.",
        edgeOra: "Переход Ora",
        edgePg: "Переход Pg",
        edgeSql: "Переход Sql",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для dbMigrations с описанием рабочих процессов, параметров и проверок.",
        nodeModel: "Узел Model",
        nodeOra: "Узел Ora",
        nodePg: "Узел Pg",
        nodeSql: "Узел Sql",
        termOutputAdd:
          "Движок SCRIPE: Успешно выполнено для [Add]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputDiff:
          "Движок SCRIPE: Успешно выполнено для [Diff]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputStatus:
          "Движок SCRIPE: Успешно выполнено для [Status]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputUpd:
          "Движок SCRIPE: Успешно выполнено для [Upd]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Db Migrations",
      },
      dbOps: {
        cmdAudit: "Команда Audit",
        cmdAuditDesc:
          "Выполняет корпоративную команду Audit с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdBackup: "Команда Backup",
        cmdBackupDesc:
          "Выполняет корпоративную команду Backup с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdManageBackups: "Команда ManageBackups",
        cmdManageBackupsDesc:
          "Выполняет корпоративную команду ManageBackups с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdOutbox: "Команда Outbox",
        cmdOutboxDesc:
          "Выполняет корпоративную команду Outbox с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdSeed: "Команда Seed",
        cmdSeedDesc:
          "Выполняет корпоративную команду Seed с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для dbOps в экосистеме SCRIPE.",
        edgeAtomic: "Переход Atomic",
        edgePoll: "Переход Poll",
        edgePublish: "Переход Publish",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для dbOps с описанием рабочих процессов, параметров и проверок.",
        nodeBus: "Узел Bus",
        nodeDispatcher: "Узел Dispatcher",
        nodeMutation: "Узел Mutation",
        nodeOutbox: "Узел Outbox",
        termOutputBackup:
          "Движок SCRIPE: Успешно выполнено для [Backup]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputOutbox:
          "Движок SCRIPE: Успешно выполнено для [Outbox]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputRestore:
          "Движок SCRIPE: Успешно выполнено для [Restore]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputSeed:
          "Движок SCRIPE: Успешно выполнено для [Seed]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Db Ops",
      },
      diagGroup: {
        title: "Диагностика платформы и архитектурный интеллект",
      },
      dockerCompose: {
        cmdDockerBuild: "Команда DockerBuild",
        cmdDockerBuildDesc:
          "Выполняет корпоративную команду DockerBuild с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdDockerDown: "Команда DockerDown",
        cmdDockerDownDesc:
          "Выполняет корпоративную команду DockerDown с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdDockerLogs: "Команда DockerLogs",
        cmdDockerLogsDesc:
          "Выполняет корпоративную команду DockerLogs с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdDockerStatus: "Команда DockerStatus",
        cmdDockerStatusDesc:
          "Выполняет корпоративную команду DockerStatus с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdDockerUp: "Команда DockerUp",
        cmdDockerUpDesc:
          "Выполняет корпоративную команду DockerUp с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdPublish: "Команда Publish",
        cmdPublishDesc:
          "Выполняет корпоративную команду Publish с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для dockerCompose в экосистеме SCRIPE.",
        edgeDeps: "Переход Deps",
        edgeOrch: "Переход Orch",
        edgeUpstream: "Переход Upstream",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для dockerCompose с описанием рабочих процессов, параметров и проверок.",
        nodeApi: "Узел Api",
        nodeCompose: "Узел Compose",
        nodeInfra: "Узел Infra",
        nodeWeb: "Узел Web",
        termOutputBuild:
          "Движок SCRIPE: Успешно выполнено для [Build]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputPublish:
          "Движок SCRIPE: Успешно выполнено для [Publish]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputStatus:
          "Движок SCRIPE: Успешно выполнено для [Status]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputUp:
          "Движок SCRIPE: Успешно выполнено для [Up]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Docker Compose",
      },
      dockerGroup: {
        title: "Docker и операции с контейнерами",
      },
      envConfig: {
        cmdConfigGet: "Команда ConfigGet",
        cmdConfigGetDesc:
          "Выполняет корпоративную команду ConfigGet с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdConfigReset: "Команда ConfigReset",
        cmdConfigResetDesc:
          "Выполняет корпоративную команду ConfigReset с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdConfigSet: "Команда ConfigSet",
        cmdConfigSetDesc:
          "Выполняет корпоративную команду ConfigSet с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdConfigShow: "Команда ConfigShow",
        cmdConfigShowDesc:
          "Выполняет корпоративную команду ConfigShow с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdEnvGen: "Команда EnvGen",
        cmdEnvGenDesc:
          "Выполняет корпоративную команду EnvGen с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdEnvInit: "Команда EnvInit",
        cmdEnvInitDesc:
          "Выполняет корпоративную команду EnvInit с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdEnvValidate: "Команда EnvValidate",
        cmdEnvValidateDesc:
          "Выполняет корпоративную команду EnvValidate с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для envConfig в экосистеме SCRIPE.",
        edgeInject: "Переход Inject",
        edgeMerge: "Переход Merge",
        edgeSchema: "Переход Schema",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для envConfig с описанием рабочих процессов, параметров и проверок.",
        nodeAppSettings: "Узел AppSettings",
        nodeEnv: "Узел Env",
        nodeRuntime: "Узел Runtime",
        nodeValidator: "Узел Validator",
        termOutputInit:
          "Движок SCRIPE: Успешно выполнено для [Init]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputSet:
          "Движок SCRIPE: Успешно выполнено для [Set]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputShow:
          "Движок SCRIPE: Успешно выполнено для [Show]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputValidate:
          "Движок SCRIPE: Успешно выполнено для [Validate]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Env Config",
      },
      envGroup: {
        title: "Окружение и конфигурация",
      },
      locEngine: {
        cmdLocaleAdd: "Команда LocaleAdd",
        cmdLocaleAddDesc:
          "Выполняет корпоративную команду LocaleAdd с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdLocaleExport: "Команда LocaleExport",
        cmdLocaleExportDesc:
          "Выполняет корпоративную команду LocaleExport с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdLocaleFixUndef: "Команда LocaleFixUndef",
        cmdLocaleFixUndefDesc:
          "Выполняет корпоративную команду LocaleFixUndef с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdLocaleStats: "Команда LocaleStats",
        cmdLocaleStatsDesc:
          "Выполняет корпоративную команду LocaleStats с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdLocaleSync: "Команда LocaleSync",
        cmdLocaleSyncDesc:
          "Выполняет корпоративную команду LocaleSync с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdValidateLocales: "Команда ValidateLocales",
        cmdValidateLocalesDesc:
          "Выполняет корпоративную команду ValidateLocales с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для locEngine в экосистеме SCRIPE.",
        edgeBackfill: "Переход Backfill",
        edgeCompare: "Переход Compare",
        edgeExtract: "Переход Extract",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для locEngine с описанием рабочих процессов, параметров и проверок.",
        nodeAst: "Узел Ast",
        nodeEn: "Узел En",
        nodeMatrix: "Узел Matrix",
        nodeSync: "Узел Sync",
        termOutputFix:
          "Движок SCRIPE: Успешно выполнено для [Fix]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputStats:
          "Движок SCRIPE: Успешно выполнено для [Stats]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputSync:
          "Движок SCRIPE: Успешно выполнено для [Sync]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputValidate:
          "Движок SCRIPE: Успешно выполнено для [Validate]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Loc Engine",
      },
      localesGroup: {
        title: "Движок локализации",
      },
      packagesEnv: {
        cmdAddPkg: "Команда AddPkg",
        cmdAddPkgDesc:
          "Выполняет корпоративную команду AddPkg с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdClean: "Команда Clean",
        cmdCleanDesc:
          "Выполняет корпоративную команду Clean с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdOutdated: "Команда Outdated",
        cmdOutdatedDesc:
          "Выполняет корпоративную команду Outdated с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdRestore: "Команда Restore",
        cmdRestoreDesc:
          "Выполняет корпоративную команду Restore с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для packagesEnv в экосистеме SCRIPE.",
        edgeCache: "Переход Cache",
        edgeRestoreBe: "Переход RestoreBe",
        edgeRestoreFe: "Переход RestoreFe",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для packagesEnv с описанием рабочих процессов, параметров и проверок.",
        nodeCache: "Узел Cache",
        nodeNuget: "Узел Nuget",
        nodePnpm: "Узел Pnpm",
        nodeRoot: "Узел Root",
        termOutputAdd:
          "Движок SCRIPE: Успешно выполнено для [Add]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputClean:
          "Движок SCRIPE: Успешно выполнено для [Clean]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputOutdated:
          "Движок SCRIPE: Успешно выполнено для [Outdated]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputRestore:
          "Движок SCRIPE: Успешно выполнено для [Restore]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Packages Env",
      },
      platDiag: {
        cmdDoctor: "Команда Doctor",
        cmdDoctorDesc:
          "Выполняет корпоративную команду Doctor с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdHealth: "Команда Health",
        cmdHealthDesc:
          "Выполняет корпоративную команду Health с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdInfo: "Команда Info",
        cmdInfoDesc:
          "Выполняет корпоративную команду Info с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdList: "Команда List",
        cmdListDesc:
          "Выполняет корпоративную команду List с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdLogs: "Команда Logs",
        cmdLogsDesc:
          "Выполняет корпоративную команду Logs с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdTheme: "Команда Theme",
        cmdThemeDesc:
          "Выполняет корпоративную команду Theme с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdTrace: "Команда Trace",
        cmdTraceDesc:
          "Выполняет корпоративную команду Trace с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdUndo: "Команда Undo",
        cmdUndoDesc:
          "Выполняет корпоративную команду Undo с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для platDiag в экосистеме SCRIPE.",
        edgeCheckDb: "Переход CheckDb",
        edgeCheckTools: "Переход CheckTools",
        edgeVerify: "Переход Verify",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для platDiag с описанием рабочих процессов, параметров и проверок.",
        nodeDb: "Узел Db",
        nodeProbe: "Узел Probe",
        nodeReady: "Узел Ready",
        nodeToolchain: "Узел Toolchain",
        termOutputDoctor:
          "Движок SCRIPE: Успешно выполнено для [Doctor]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputHealth:
          "Движок SCRIPE: Успешно выполнено для [Health]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputInfo:
          "Движок SCRIPE: Успешно выполнено для [Info]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputUndo:
          "Движок SCRIPE: Успешно выполнено для [Undo]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Plat Diag",
      },
      qualityCheck: {
        cmdAnalyze: "Команда Analyze",
        cmdAnalyzeDesc:
          "Запускает анализаторы пакетов Webpack и Vite для визуализации размеров чанков JavaScript фронтенда.",
        cmdCheck: "Команда Check",
        cmdCheckDesc:
          "Универсальный шлюз качества: выполняет линтинг, форматирование, сборку бэкенда и фронтенда, тесты и аудит локалей.",
        cmdFormat: "Команда Format",
        cmdFormatDesc:
          "Форматирует весь исходный код (.cs, .ts, .tsx, .json, .md) в соответствии с правилами стиля репозитория.",
        cmdLint: "Команда Lint",
        cmdLintDesc:
          "Запускает Oxlint (TypeScript) и Roslynator (C#) для кода TypeScript фронтенда, обеспечивая доступность и современные паттерны React.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для qualityCheck в экосистеме SCRIPE.",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для qualityCheck с описанием рабочих процессов, параметров и проверок.",
        termOutputAnalyze:
          "Движок SCRIPE: Успешно выполнено для [Analyze]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputCheck:
          "Движок SCRIPE: Успешно выполнено для [Check]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputFormat:
          "Движок SCRIPE: Успешно выполнено для [Format]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputLint:
          "Движок SCRIPE: Успешно выполнено для [Lint]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Quality Check",
      },
      qualityGroup: {
        title: "Гейты качества и тестирование",
      },
      qualityTests: {
        cmdE2e: "Команда E2e",
        cmdE2eDesc:
          "Выполняет корпоративную команду E2e с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdStorybook: "Команда Storybook",
        cmdStorybookDesc:
          "Выполняет корпоративную команду Storybook с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdTest: "Команда Test",
        cmdTestDesc:
          "Выполняет корпоративную команду Test с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для qualityTests в экосистеме SCRIPE.",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для qualityTests с описанием рабочих процессов, параметров и проверок.",
        termOutputE2e:
          "Движок SCRIPE: Успешно выполнено для [E2e]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputSb:
          "Движок SCRIPE: Успешно выполнено для [Sb]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputTestAll:
          "Движок SCRIPE: Успешно выполнено для [TestAll]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputTestBe:
          "Движок SCRIPE: Успешно выполнено для [TestBe]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Quality Tests",
      },
      scaffBlueprint: {
        cmdInit: "Команда Init",
        cmdInitDesc:
          "Выполняет корпоративную команду Init с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdRebrand: "Команда Rebrand",
        cmdRebrandDesc:
          "Выполняет корпоративную команду Rebrand с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdValidate: "Команда Validate",
        cmdValidateDesc:
          "Выполняет корпоративную команду Validate с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdVerify: "Команда Verify",
        cmdVerifyDesc:
          "Выполняет корпоративную команду Verify с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для scaffBlueprint в экосистеме SCRIPE.",
        edgeCompile: "Переход Compile",
        edgeEmit: "Переход Emit",
        edgeValidate: "Переход Validate",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для scaffBlueprint с описанием рабочих процессов, параметров и проверок.",
        nodeAst: "Узел Ast",
        nodeBp: "Узел Bp",
        nodeDisk: "Узел Disk",
        nodeSchema: "Узел Schema",
        termOutputInit:
          "Движок SCRIPE: Успешно выполнено для [Init]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputRebrand:
          "Движок SCRIPE: Успешно выполнено для [Rebrand]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputVal:
          "Движок SCRIPE: Успешно выполнено для [Val]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputVerify:
          "Движок SCRIPE: Успешно выполнено для [Verify]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Scaff Blueprint",
      },
      scaffModule: {
        cmdAddBgService: "Команда AddBgService",
        cmdAddBgServiceDesc:
          "Добавляет фоновую службу очистки IAutoRegisteredJob в существующий модуль.",
        cmdNewFeature: "Команда NewFeature",
        cmdNewFeatureDesc:
          "Создает полный вертикальный срез CRUD: сущность, репозиторий, обработчики AstraFlow CQRS, контроллер и представление React + Vite.",
        cmdNewModule: "Команда NewModule",
        cmdNewModuleDesc:
          "Генерирует полный модуль Чистой Архитектуры: Domain, Application, Infrastructure, WebAPI и субмодуль React + Vite.",
        cmdRemoveBgService: "Команда RemoveBgService",
        cmdRemoveBgServiceDesc:
          "Безопасно удаляет фоновую службу и отменяет ее регистрации внедрения зависимостей в модуле.",
        cmdRemoveFeature: "Команда RemoveFeature",
        cmdRemoveFeatureDesc:
          "Безопасно удаляет сущность и связанные с ней обработчики, репозиторий, контроллер и представление фронтенда.",
        cmdRemoveModule: "Команда RemoveModule",
        cmdRemoveModuleDesc:
          "Удаляет каталоги модуля и безопасно отвязывает ссылки на проекты из .slnx, API и DI-контейнера.",
        cmdScaffoldFull: "Команда ScaffoldFull",
        cmdScaffoldFullDesc:
          "Создает комплексный корпоративный модуль с сущностями, сидерами, фоновыми задачами, вебхуками и тестами.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для scaffModule в экосистеме SCRIPE.",
        edgeDdd: "Переход Ddd",
        edgeMvvm: "Переход Mvvm",
        edgeWire: "Переход Wire",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для scaffModule с описанием рабочих процессов, параметров и проверок.",
        nodeBackend: "Узел Backend",
        nodeCli: "Узел Cli",
        nodeDi: "Узел Di",
        nodeFrontend: "Узел Frontend",
        termOutputDry:
          "Движок SCRIPE: Успешно выполнено для [Dry]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputFeat:
          "Движок SCRIPE: Успешно выполнено для [Feat]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputFull:
          "Движок SCRIPE: Успешно выполнено для [Full]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputRemove:
          "Движок SCRIPE: Успешно выполнено для [Remove]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Scaff Module",
      },
      scaffoldingGroup: {
        title: "Скаффолдинг и архитектура",
      },
      secAudit: {
        cmdAudit: "Команда Audit",
        cmdAuditDesc:
          "Выполняет корпоративную команду Audit с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdCors: "Команда Cors",
        cmdCorsDesc:
          "Выполняет корпоративную команду Cors с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdLicense: "Команда License",
        cmdLicenseDesc:
          "Выполняет корпоративную команду License с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdPermAudit: "Команда PermAudit",
        cmdPermAuditDesc:
          "Выполняет корпоративную команду PermAudit с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdSecretScan: "Команда SecretScan",
        cmdSecretScanDesc:
          "Выполняет корпоративную команду SecretScan с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdSecretsGen: "Команда SecretsGen",
        cmdSecretsGenDesc:
          "Выполняет корпоративную команду SecretsGen с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для secAudit в экосистеме SCRIPE.",
        edgeDepScan: "Переход DepScan",
        edgeScan: "Переход Scan",
        edgeValidate: "Переход Validate",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для secAudit с описанием рабочих процессов, параметров и проверок.",
        nodeAst: "Узел Ast",
        nodeGate: "Узел Gate",
        nodeSource: "Узел Source",
        nodeTrivy: "Узел Trivy",
        termOutputAudit:
          "Движок SCRIPE: Успешно выполнено для [Audit]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputPerm:
          "Движок SCRIPE: Успешно выполнено для [Perm]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputScan:
          "Движок SCRIPE: Успешно выполнено для [Scan]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputSecrets:
          "Движок SCRIPE: Успешно выполнено для [Secrets]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Sec Audit",
      },
      secGroup: {
        title: "Корпоративная криптография и безопасность",
      },
      tenantMgmt: {
        cmdTenantClone: "Команда TenantClone",
        cmdTenantCloneDesc:
          "Выполняет корпоративную команду TenantClone с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdTenantExport: "Команда TenantExport",
        cmdTenantExportDesc:
          "Выполняет корпоративную команду TenantExport с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdTenantList: "Команда TenantList",
        cmdTenantListDesc:
          "Выполняет корпоративную команду TenantList с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        cmdTenantVerify: "Команда TenantVerify",
        cmdTenantVerifyDesc:
          "Выполняет корпоративную команду TenantVerify с типобезопасными параметрами, проверками безопасности и режимом симуляции.",
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для tenantMgmt в экосистеме SCRIPE.",
        edgeIsolate: "Переход Isolate",
        edgeResolve: "Переход Resolve",
        edgeScope: "Переход Scope",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для tenantMgmt с описанием рабочих процессов, параметров и проверок.",
        nodeDb: "Узел Db",
        nodeFilter: "Узел Filter",
        nodeGate: "Узел Gate",
        nodeReq: "Узел Req",
        termOutputClone:
          "Движок SCRIPE: Успешно выполнено для [Clone]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputExport:
          "Движок SCRIPE: Успешно выполнено для [Export]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputList:
          "Движок SCRIPE: Успешно выполнено для [List]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputVerify:
          "Движок SCRIPE: Успешно выполнено для [Verify]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Tenant Mgmt",
      },
      tenantsGroup: {
        title: "Мультитенантность и производительность",
      },
      title: "Инструменты CLI",
    },
    studio: {
      catalog: {
        title: "Синхронизация каталогов",
        description:
          "Визуальная сверка (/catalog) разрешений, ролей, фич, редакций, рабочих пространств и меню с базой данных.",
        intro:
          "Страница Catalog Sync (/catalog) предоставляет интерфейс для `scripe catalog discover`, `diff` и `sync`, выявляя отсутствующие, изменённые и устаревшие записи.",
        nDiscover: "Поиск в коде",
        nDiff: "Сверка с БД",
        nReview: "Фильтр доменов",
        nSync: "Синхронизация",
        eCompare: "Сравнить",
        eFilter: "Отобрать",
        eApply: "Применить",
        hControls: "Элементы управления",
        thControl: "Элемент",
        thBehavior: "Поведение",
        cEnv: "Выбор окружения",
        cEnvD: "Переключение между development, local и production.",
        cDomains: "Вкладки доменов",
        cDomainsD:
          "Проверка Permissions, Roles, Features, Editions, Workspaces, Menus и внутреннего тенанта.",
        cFilter: "Фильтр расхождений",
        cFilterD: "Фильтрация по all, missing, modified, renamed и orphaned.",
        cPrune: "Защита удаления",
        cPruneD: "Защищено критическим диалогом подтверждения в production.",
        cDryRun: "Dry-Run и Sync",
        cDryRunD: "Предпросмотр изменений до записи в БД.",
        hApi: "API движка",
        thMethod: "Метод",
        thPath: "Эндпоинт",
        aDiscover: "Обнаружение определений каталогов в коде.",
        aDiff: "Вычисление расхождений между кодом и БД.",
        aSync: "Запуск `scripe catalog sync` с `--prune-orphans` и `--dry-run`.",
        warnTitle: "Безопасность в Production",
        warnBody:
          "Удаление устаревших записей в production требует явного подтверждения и `--confirm`.",
      },
      crypto: {
        title: "Студия криптографии",
        description:
          "Мониторинг keyring, статус Magic Frame v2, ротация ключей и rewrap без простоя (/crypto).",
        intro:
          "Страница криптографии (/crypto) отображает состояние keyring (`AES-256-GCM + HKDF-SHA256`), активную версию ключа и управление перешифрованием.",
        nKeyring: "Keyring",
        nRotate: "Ротация",
        nRewrap: "Пакетный Rewrap",
        nVerify: "Проверка",
        eRotate: "Ротировать",
        eRewrap: "Перешифровать",
        eVerify: "Проверить",
        hSurface: "Элементы страницы",
        thControl: "Компонент",
        thBehavior: "Поведение",
        sMetrics: "Карточки метрик",
        sMetricsD: "Показывают активный ID ключа, `Magic Frame v2`, число записей и провайдер БД.",
        sKeyring: "KeyringTable",
        sKeyringD: "Таблица версий ключей, статусов, алгоритмов и маскированных отпечатков.",
        sRotate: "Ротация ключа платформы",
        sRotateD: "Выполняет `scripe crypto rotate --platform`.",
        sRewrap: "RewrapJobMonitor",
        sRewrapD: "Выполняет `scripe crypto rewrap --batch 500` без простоя.",
        noteTitle: "Без открытых ключей",
        noteBody: "Материал ключей всегда маскируется (`materialMasked`) в ответах API.",
      },
      documentation: {
        title: "Центр документации",
        description:
          "Просмотр, поиск, оценка качества, проверка и экспорт документации SCRIPE на 7 языках (/documentation).",
        intro:
          "Страница (/documentation) объединяет команды `scripe docs` в Studio: статистика слов, оценка здоровья (0–100), устаревшие страницы, дерево файлов и полнотекстовый поиск.",
        nPortal: "Исходник портала",
        nSync: "Docs Sync",
        nHealth: "Оценка качества",
        nExport: "Книга / PDF / DOCX",
        eCompile: "Сборка",
        eScore: "Аудит",
        eBundle: "Экспорт",
        hTabs: "Вкладки и процессы",
        thControl: "Элемент",
        thBehavior: "Поведение",
        tOverview: "Вкладка Обзор",
        tOverviewD: "Показывает количество страниц, слов, средний балл и статус языков.",
        tHealth: "Здоровье и устаревание",
        tHealthD: "Ранжирует страницы по шкале 0–100 с советами и помечает устаревшие.",
        tBrowser: "Дерево и Markdown",
        tBrowserD: "Интерактивное дерево файлов с подсветкой GFM Markdown.",
        tSearch: "Полнотекстовый поиск",
        tSearchD: "Поиск по Markdown-файлам с номером строки и контекстом.",
        tActions: "Действия движка Docs",
        tActionsD: "Запуск `docs sync`, `validate`, `coverage`, `diff`, `export` и `ci`.",
        hApi: "API движка",
        thMethod: "Метод",
        thPath: "Эндпоинт",
        aRead: "Чтение дерева, файлов, статистики и поиск.",
        aAudit: "Проверка покрытия, устаревания, здоровья и паритета 7 языков.",
        aSync: "Индексация метаданных в SQLite (`docs_pages`).",
        aActions: "Запуск CLI-команд документации с выводом в терминал.",
        tipTitle: "Единый источник истины",
        tipBody:
          "Редактируйте контент в `SCRIPE-Docs-Portal` и выполняйте `scripe docs sync --lang all`.",
      },
      themes: {
        title: "Лаборатория тем (20)",
        description:
          "Интерактивный просмотр и выбор 20 визуальных тем для SCRIPE CLI и Studio (/themes).",
        intro:
          "Theme Lab (/themes) демонстрирует 20 тем SCRIPE с ASCII-баннерами и палитрами, сохраняя выбор через `scripe theme set`.",
        nCatalog: "20 тем",
        nPreview: "Предпросмотр",
        nPersist: "scripe.config.json",
        eSelect: "Выбрать",
        eApply: "Сохранить",
        hCategories: "Категории тем",
        thCategory: "Категория",
        thDetails: "Описание",
        cFlagship: "Flagship",
        cFlagshipD: "Включает `tri-material` на базе Signal Lime (#C6FF00) и Graphite Slate.",
        cEnterprise: "Enterprise",
        cEnterpriseD: "Контрастные корпоративные палитры, включая `titanium-cyber`.",
        cCyber: "Cyber",
        cCyberD: "Неоновые темы, например `hyper-neon`.",
        cSports: "Sports",
        cSportsD: "Темы для платформы Football Academy OS.",
        cMinimal: "Minimal",
        cMinimalD: "Спокойные палитры с низким контрастом бликов.",
        noteTitle: "Общие настройки",
        noteBody: "Выбор темы обновляет `scripe.config.json` для CLI и Studio.",
      },
      astraflow: {
        aBaseline: "Сохранить базовую линию.",
        aBaselineGet: "Получить одну базовую линию по имени (JSON).",
        aBaselines: "Список сохранённых базовых линий.",
        aCommands: "Каталог доступных команд, из которого строятся формы.",
        aCompare: "Сравнить текущий код с базовой линией.",
        aDoctor: "Запустить проверки doctor.",
        aExport: "Записать пакет экспорта.",
        aInstall: "Восстановить инструменты из манифеста проекта.",
        aPreview: "Показать точную строку CLI без выполнения.",
        aRun: "Выполнить команду; вывод транслируется в терминал Studio.",
        aStatus: "Установленная и закреплённая версии AstraFlow CLI.",
        aUninstall:
          "Удаляет глобальный инструмент только в автономном режиме. Для удаления инструмента проекта требуется проверка изменений манифеста.",
        aUpdate: "Восстановить инструменты проекта после обновления обоих манифестов.",
        apiIntro:
          "Страница Studio общается с движком Studio через аутентифицированные эндпоинты под /api. Они оборачивают ту же функциональность CLI, поэтому их можно использовать и в скриптах.",
        bCompare: "Сравнить сейчас",
        bCompareD:
          "Формирует отчёт по текущему коду и сравнивает с выбранной базовой линией, перечисляя добавленное и удалённое.",
        bDownload: "Скачать JSON",
        bDownloadD: "Скачивает сохранённый отчёт базовой линии как JSON-файл.",
        bIntro:
          "Вкладка Baselines — визуальная оболочка для baseline, baselines и compare. Базовые линии хранятся в .scripe/astraflow/baselines.",
        bList: "Список",
        bListD: "Показывает все сохранённые базовые линии.",
        bNote:
          "Поскольку идентификаторы содержат номера строк, одна вставленная строка может выглядеть как одна удалённая и одна добавленная запись. После крупных правок сохраняйте новую базовую линию.",
        bSave: "Сохранить",
        bSaveD:
          "Сохраняет новую базовую линию текущего кода под выбранным именем (буквы, цифры, точка, дефис, подчёркивание; до 64).",
        dChecks: "Выполняемые проверки",
        dChecksD:
          ".NET SDK; CLI установлена и синхронизирована; согласованность семейства пакетов; централизованное управление пакетами без жёстко прописанных версий; изоляция генераторов (PrivateAssets=all); устаревшие ссылки на MediatR/AutoMapper.",
        dIntro:
          "Вкладка Doctor выполняет те же проверки, что и scripe astraflow doctor, и показывает каждую как pass, warn или fail. Если есть автоматическое исправление, у проверки появляется Run fix.",
        dReal:
          "В этом репозитории все проверки проходят, кроме одного предупреждения: 1 file(s) still reference MediatR or AutoMapper.",
        description:
          "Обзор страницы AstraFlow в SCRIPE Studio: вкладки Workbench, просмотр Graph, Baselines и Doctor, а также API движка, на которой они построены.",
        eTab: "Вкладка",
        flowTitle: "Структура страницы",
        gCap: "Лимит элементов на раздел",
        gCapD:
          "Выберите 100, 250, 500 или 1000 элементов на раздел, чтобы большие графы оставались отзывчивыми.",
        gDownloads: "Скачивание",
        gDownloadsD:
          "SVG, PNG, Mermaid (отфильтрованный по видимому), полный .mmd, DOT и кнопка копирования.",
        gGen: "Генерация",
        gGenD:
          "Параметры: путь, направление (TB или LR) и кластеризация. Запускает команду graph и загружает результат в просмотрщик.",
        gIntro:
          "Вкладка Graph формирует граф обработчиков и маппингов и показывает его в интерактивном просмотрщике, следующем активной теме Studio. На SCRIPE-Backend/src граф занимает около 972 строк, поэтому просмотрщик может ограничивать число элементов в каждом разделе.",
        gNav: "Масштаб, перемещение, вписать, полный экран",
        gNavD:
          "Перемещайтесь по большим графам с помощью масштаба, панорамирования, кнопки «вписать» и полноэкранного режима.",
        gTheme: "Просмотрщик с учётом темы",
        gThemeD:
          "Цвета следуют активной теме Studio, поэтому и светлая, и тёмная остаются читаемыми.",
        gToggles: "Переключатели разделов",
        gTogglesD: "Показывает или скрывает каждый раздел графа независимо.",
        groupTitle: "AstraFlow",
        hApi: "API движка",
        hBaselines: "Вкладка Baselines",
        hDoctor: "Вкладка Doctor",
        hGraph: "Вкладка Graph",
        hResult: "Структурированный просмотр результатов",
        hSteps: "Быстрый обзор",
        hWorkbench: "Вкладка Workbench",
        intro:
          "В SCRIPE Studio откройте раздел «Инфраструктура > AstraFlow» по адресу /astraflow. На странице четыре вкладки — Workbench, Graph, Baselines и Doctor.",
        introVersions:
          "Workbench показывает версии пакетов бэкенда. Для проверки инструмента проекта выполните scripe astraflow status в корне репозитория.",
        nBaselines: "Baselines",
        nDoctor: "Doctor",
        nGraph: "Graph",
        nPage: "/astraflow",
        nWarn:
          "Studio не добавляет собственного анализа. Ограничения — идентификаторы с номерами строк, текстовый поиск по токенам и сканирование около 25 секунд на SCRIPE-Backend/src — действуют здесь точно так же, как описано на странице AstraFlow CLI.",
        nWarnTitle: "Те же результаты, что и в терминале",
        nWorkbench: "Workbench",
        rCards: "Карточки разделов",
        rCardsD:
          "Одна карточка на раздел отчёта (обработчики, уведомления, маппинги, проекции) с числом элементов.",
        rCsv: "Скачивание CSV",
        rCsvD: "Экспортирует текущие отфильтрованные элементы в CSV-файл.",
        rFilters: "Фильтры по типу и модулю",
        rFiltersD: "Сужает список до одного типа элементов или одного модуля.",
        rFindings: "Замечания по серьёзности",
        rFindingsD: "Замечания (код, серьёзность, объект, сообщение) группируются по серьёзности.",
        rIntro:
          "Результаты в форме отчёта (разделы с элементами и замечания) отображаются карточками вместо сырого JSON, а исходный вывод всегда доступен в один щелчок.",
        rPaging: "Постраничный вывод",
        rPagingD:
          "Большие наборы результатов (в бэкенде сотни обработчиков) разбиваются на страницы.",
        rRaw: "Исходный вид и скачивание",
        rRawD: "Переключает на необработанный вывод и скачивает его как файл.",
        rSearch: "Поиск",
        rSearchD: "Полнотекстовый поиск по идентификаторам, источникам и деталям элементов.",
        s1c: "Выберите Инфраструктура > AstraFlow в боковой панели Studio (маршрут /astraflow). Если CLI отсутствует, установите её из Workbench.",
        s1t: "Откройте страницу",
        s2c: "В Workbench выберите report, оставьте путь по умолчанию, нажмите Run и отфильтруйте карточки разделов.",
        s2t: "Запустите отчёт",
        s3c: "Откройте Baselines, назовите её before-refactor и сохраните. Измените код, затем нажмите Compare now.",
        s3t: "Сохраните базовую линию",
        s4c: "Откройте Graph, выберите направление и кластеризацию, сгенерируйте и уменьшите лимит на раздел, если вид перегружен.",
        s4t: "Посмотрите граф",
        thBehavior: "Поведение",
        thControl: "Элемент управления",
        thMethod: "Метод",
        thPath: "Путь",
        thPurpose: "Назначение",
        title: "AstraFlow",
        wExport: "Карточка пакета экспорта",
        wExportD:
          "Запускает export и записывает все файлы отчёта, графа, scan и validate в одну папку (по умолчанию reports/astraflow/<timestamp>).",
        wForm: "Форма команды",
        wFormD:
          "Одна форма на команду с теми же параметрами, что и в CLI (путь, формат вывода, детали, --out и т. д.).",
        wIntro:
          "Workbench запускает любую команду scripe astraflow из формы. У каждой команды своя форма, а «живая» строка показывает точную CLI-команду, которую можно скопировать в терминал или скрипт.",
        wLive: "«Живая» строка CLI",
        wLiveD:
          "Показывает команду в точности так, как она будет выполнена; копируется одним щелчком.",
        wPinned: "Закреплённое семейство пакетов",
        wPinnedD:
          "Перечисляет версии пакетов AstraFlow, закреплённые в Directory.Packages.props, — те же данные, что и scripe astraflow versions.",
        wRun: "Запуск",
        wRunD:
          "Выполняет команду и показывает ниже структурированный результат. Вывод также транслируется в терминал Studio.",
        wTerm: "Открыть в терминале",
        wTermD:
          "Открывает терминал Studio с этой командой, чтобы запустить или отредактировать её там.",
      },
      codegenGroup: {
        title: "Каталог генераторов и артефактов",
      },
      configGroup: {
        title: "Обозреватель пакетов и окружения",
      },
      coreGroup: {
        title: "Ядро и архитектура Studio",
      },
      dashboard: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для dashboard в экосистеме SCRIPE.",
        edgePoll: "Переход Poll",
        edgeProbe: "Переход Probe",
        edgeStream: "Переход Stream",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для dashboard с описанием рабочих процессов, параметров и проверок.",
        nodeHealth: "Узел Health",
        nodeHub: "Узел Hub",
        nodeMetrics: "Узел Metrics",
        nodeWorkers: "Узел Workers",
        termOutputHealth:
          "Движок SCRIPE: Успешно выполнено для [Health]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputTelemetry:
          "Движок SCRIPE: Успешно выполнено для [Telemetry]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Dashboard",
      },
      database: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для database в экосистеме SCRIPE.",
        edgeMigrate: "Переход Migrate",
        edgePlan: "Переход Plan",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для database с описанием рабочих процессов, параметров и проверок.",
        nodeEf: "Узел Ef",
        nodePg: "Узел Pg",
        nodeSqlServer: "Узел SqlServer",
        nodeUi: "Узел Ui",
        termOutputMig:
          "Движок SCRIPE: Успешно выполнено для [Mig]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputSeed:
          "Движок SCRIPE: Успешно выполнено для [Seed]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Database",
      },
      designGroup: {
        title: "Визуальное проектирование доменов и схем",
      },
      docker: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для docker в экосистеме SCRIPE.",
        edgeApi: "Переход Api",
        edgeDeploy: "Переход Deploy",
        edgeOrch: "Переход Orch",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для docker с описанием рабочих процессов, параметров и проверок.",
        nodeCompose: "Узел Compose",
        nodeSocket: "Узел Socket",
        nodeStudio: "Узел Studio",
        nodeSwarm: "Узел Swarm",
        termOutputTopology:
          "Движок SCRIPE: Успешно выполнено для [Topology]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputVolumes:
          "Движок SCRIPE: Успешно выполнено для [Volumes]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Docker",
      },
      engineApi: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для engineApi в экосистеме SCRIPE.",
        edgeBidirectional: "Переход Bidirectional",
        edgeHandle: "Переход Handle",
        edgeHttp: "Переход Http",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для engineApi с описанием рабочих процессов, параметров и проверок.",
        nodeClient: "Узел Client",
        nodeDispatcher: "Узел Dispatcher",
        nodeRest: "Узел Rest",
        nodeWs: "Узел Ws",
        termOutputRest:
          "Движок SCRIPE: Успешно выполнено для [Rest]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputWs:
          "Движок SCRIPE: Успешно выполнено для [Ws]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Engine Api",
      },
      enterpriseCrypto: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для enterpriseCrypto в экосистеме SCRIPE.",
        edgeEncrypt: "Переход Encrypt",
        edgeWrapDek: "Переход WrapDek",
        edgeWrapKek: "Переход WrapKek",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для enterpriseCrypto с описанием рабочих процессов, параметров и проверок.",
        nodeDek: "Узел Dek",
        nodeFields: "Узел Fields",
        nodeKek: "Узел Kek",
        nodeMaster: "Узел Master",
        termOutputKeystore:
          "Движок SCRIPE: Успешно выполнено для [Keystore]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputRotate:
          "Движок SCRIPE: Успешно выполнено для [Rotate]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Enterprise Crypto",
      },
      environment: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для environment в экосистеме SCRIPE.",
        edgeDecrypt: "Переход Decrypt",
        edgeMerge: "Переход Merge",
        edgeValidate: "Переход Validate",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для environment с описанием рабочих процессов, параметров и проверок.",
        nodeAppSettings: "Узел AppSettings",
        nodeEnv: "Узел Env",
        nodeSchema: "Узел Schema",
        nodeVault: "Узел Vault",
        termOutputMask:
          "Движок SCRIPE: Успешно выполнено для [Mask]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputMatrix:
          "Движок SCRIPE: Успешно выполнено для [Matrix]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Environment",
      },
      generators: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для generators в экосистеме SCRIPE.",
        edgeCompile: "Переход Compile",
        edgeEmit: "Переход Emit",
        edgeSelect: "Переход Select",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для generators с описанием рабочих процессов, параметров и проверок.",
        nodeArtifacts: "Узел Artifacts",
        nodeGenerator: "Узел Generator",
        nodeTemplates: "Узел Templates",
        nodeWizard: "Узел Wizard",
        termOutputCatalog:
          "Движок SCRIPE: Успешно выполнено для [Catalog]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputEvolve:
          "Движок SCRIPE: Успешно выполнено для [Evolve]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Generators",
      },
      internalsGroup: {
        title: "Внутренности движка и протокол API",
      },
      liveIde: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для liveIde в экосистеме SCRIPE.",
        edgePersist: "Переход Persist",
        edgeStream: "Переход Stream",
        edgeTransform: "Переход Transform",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для liveIde с описанием рабочих процессов, параметров и проверок.",
        nodeAst: "Узел Ast",
        nodeCanvas: "Узел Canvas",
        nodeDisk: "Узел Disk",
        nodeMonaco: "Узел Monaco",
        termOutputDiff:
          "Движок SCRIPE: Успешно выполнено для [Diff]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputPreview:
          "Движок SCRIPE: Успешно выполнено для [Preview]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Live Ide",
      },
      localization: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для localization в экосистеме SCRIPE.",
        edgeSeed: "Переход Seed",
        edgeSync: "Переход Sync",
        edgeValidate: "Переход Validate",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для localization с описанием рабочих процессов, параметров и проверок.",
        nodeEditor: "Узел Editor",
        nodeEn: "Узел En",
        nodeLocales: "Узел Locales",
        nodeParity: "Узел Parity",
        termOutputEditor:
          "Движок SCRIPE: Успешно выполнено для [Editor]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputMatrix:
          "Движок SCRIPE: Успешно выполнено для [Matrix]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Localization",
      },
      modules: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для modules в экосистеме SCRIPE.",
        edgeDdd: "Переход Ddd",
        edgeDispatch: "Переход Dispatch",
        edgeImpl: "Переход Impl",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для modules с описанием рабочих процессов, параметров и проверок.",
        nodeApp: "Узел App",
        nodeDomain: "Узел Domain",
        nodeInfra: "Узел Infra",
        nodeWeb: "Узел Web",
        termOutputGraph:
          "Движок SCRIPE: Успешно выполнено для [Graph]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputScaff:
          "Движок SCRIPE: Успешно выполнено для [Scaff]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Modules",
      },
      monitoring: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для monitoring в экосистеме SCRIPE.",
        edgeEmit: "Переход Emit",
        edgeExport: "Переход Export",
        edgeRender: "Переход Render",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для monitoring с описанием рабочих процессов, параметров и проверок.",
        nodeCollector: "Узел Collector",
        nodeDashboard: "Узел Dashboard",
        nodeOtel: "Узел Otel",
        nodeService: "Узел Service",
        termOutputMetrics:
          "Движок SCRIPE: Успешно выполнено для [Metrics]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputTrace:
          "Движок SCRIPE: Успешно выполнено для [Trace]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Monitoring",
      },
      opsGroup: {
        title: "Серверы и контейнерные операции",
      },
      overview: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для overview в экосистеме SCRIPE.",
        edgeFs: "Переход Fs",
        edgeRpc: "Переход Rpc",
        edgeWs: "Переход Ws",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для overview с описанием рабочих процессов, параметров и проверок.",
        nodeEngine: "Узел Engine",
        nodeIpc: "Узел Ipc",
        nodeMonorepo: "Узел Monorepo",
        nodeUi: "Узел Ui",
        termOutputBuild:
          "Движок SCRIPE: Успешно выполнено для [Build]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputDaemon:
          "Движок SCRIPE: Успешно выполнено для [Daemon]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputStart:
          "Движок SCRIPE: Успешно выполнено для [Start]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Overview",
      },
      packages: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для packages в экосистеме SCRIPE.",
        edgeAudit: "Переход Audit",
        edgeResolveDotnet: "Переход ResolveDotnet",
        edgeResolveNode: "Переход ResolveNode",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для packages с описанием рабочих процессов, параметров и проверок.",
        nodeManifest: "Узел Manifest",
        nodeNuget: "Узел Nuget",
        nodePnpm: "Узел Pnpm",
        nodeSbom: "Узел Sbom",
        termOutputCve:
          "Движок SCRIPE: Успешно выполнено для [Cve]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputDeps:
          "Движок SCRIPE: Успешно выполнено для [Deps]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Packages",
      },
      persistGroup: {
        title: "Управление БД и Multi-DB",
      },
      propBuilder: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для propBuilder в экосистеме SCRIPE.",
        edgeEmit: "Переход Emit",
        edgeInfer: "Переход Infer",
        edgeParse: "Переход Parse",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для propBuilder с описанием рабочих процессов, параметров и проверок.",
        nodeDsl: "Узел Dsl",
        nodeEntity: "Узел Entity",
        nodeInput: "Узел Input",
        nodeValidators: "Узел Validators",
        termOutputBitwise:
          "Движок SCRIPE: Успешно выполнено для [Bitwise]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputDsl:
          "Движок SCRIPE: Успешно выполнено для [Dsl]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Prop Builder",
      },
      qualityArch: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для qualityArch в экосистеме SCRIPE.",
        edgeEnforce: "Переход Enforce",
        edgeLint: "Переход Lint",
        edgeMap: "Переход Map",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для qualityArch с описанием рабочих процессов, параметров и проверок.",
        nodeGate: "Узел Gate",
        nodeParser: "Узел Parser",
        nodeReport: "Узел Report",
        nodeRules: "Узел Rules",
        termOutputAst:
          "Движок SCRIPE: Успешно выполнено для [Ast]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputHeat:
          "Движок SCRIPE: Успешно выполнено для [Heat]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Quality Arch",
      },
      qualityGroup: {
        title: "Архитектурный надзор и тестирование",
      },
      schemaDesigner: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для schemaDesigner в экосистеме SCRIPE.",
        edgeAst: "Переход Ast",
        edgeCard: "Переход Card",
        edgeSync: "Переход Sync",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для schemaDesigner с описанием рабочих процессов, параметров и проверок.",
        nodeCanvas: "Узел Canvas",
        nodeCodegen: "Узел Codegen",
        nodeEfCore: "Узел EfCore",
        nodeRelations: "Узел Relations",
        termOutputDiff:
          "Движок SCRIPE: Успешно выполнено для [Diff]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputErd:
          "Движок SCRIPE: Успешно выполнено для [Erd]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Schema Designer",
      },
      secGroup: {
        title: "Безопасность, тенанты и языки",
      },
      secTenants: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для secTenants в экосистеме SCRIPE.",
        edgeAuthorize: "Переход Authorize",
        edgeBind: "Переход Bind",
        edgeEnforce: "Переход Enforce",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для secTenants с описанием рабочих процессов, параметров и проверок.",
        nodePerms: "Узел Perms",
        nodeQueryFilter: "Узел QueryFilter",
        nodeRoles: "Узел Roles",
        nodeTenant: "Узел Tenant",
        termOutputIsolation:
          "Движок SCRIPE: Успешно выполнено для [Isolation]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputPbac:
          "Движок SCRIPE: Успешно выполнено для [Pbac]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Sec Tenants",
      },
      servers: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для servers в экосистеме SCRIPE.",
        edgeWatch: "Переход Watch",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для servers с описанием рабочих процессов, параметров и проверок.",
        nodeApi: "Узел Api",
        nodeDocs: "Узел Docs",
        nodeSuper: "Узел Super",
        nodeWeb: "Узел Web",
        termOutputRestart:
          "Движок SCRIPE: Успешно выполнено для [Restart]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputSuper:
          "Движок SCRIPE: Успешно выполнено для [Super]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Servers",
      },
      termPalette: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для termPalette в экосистеме SCRIPE.",
        edgeDispatch: "Переход Dispatch",
        edgeSearch: "Переход Search",
        edgeTrigger: "Переход Trigger",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для termPalette с описанием рабочих процессов, параметров и проверок.",
        nodeExec: "Узел Exec",
        nodeFuzzy: "Узел Fuzzy",
        nodeHotkey: "Узел Hotkey",
        nodePalette: "Узел Palette",
        termOutputMacro:
          "Движок SCRIPE: Успешно выполнено для [Macro]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputPalette:
          "Движок SCRIPE: Успешно выполнено для [Palette]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Term Palette",
      },
      terminalGroup: {
        title: "Командная палитра и мониторинг",
      },
      testing: {
        description:
          "Полное архитектурное руководство и руководство по эксплуатации для testing в экосистеме SCRIPE.",
        edgeE2e: "Переход E2e",
        edgeReport: "Переход Report",
        edgeUnit: "Переход Unit",
        intro:
          "Глубокий архитектурный анализ и руководство разработчика для testing с описанием рабочих процессов, параметров и проверок.",
        nodeCoverage: "Узел Coverage",
        nodePlaywright: "Узел Playwright",
        nodeRunner: "Узел Runner",
        nodeVitest: "Узел Vitest",
        termOutputE2e:
          "Движок SCRIPE: Успешно выполнено для [E2e]. Сгенерированные артефакты проверены без предупреждений.",
        termOutputRun:
          "Движок SCRIPE: Успешно выполнено для [Run]. Сгенерированные артефакты проверены без предупреждений.",
        termTitle: "Интерактивная симуляция CLI и терминала",
        title: "Документация Testing",
      },
      title: "SCRIPE Studio",
    },
  },
};
