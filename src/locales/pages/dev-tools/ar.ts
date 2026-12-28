/**
 * Docs page locale — AR
 * Developer Tools & Studio Documentation
 */
export const ar = {
  devTools: {
    cli: {
      astraflow: {
        ciIntro:
          "بوابتان شائعتان: إفشال خط الإنتاج عندما يتغير سطح المعالجات بشكل غير متوقع، ونشر SARIF لتظهر النتائج في فحص الشيفرة.",
        ciNote:
          "يوجد ملف خط الأساس في .scripe/astraflow/baselines/. أودِعه في المستودع (أو استعده كأثر CI) ليجد compare ما يقارن به.",
        dBaseline:
          "ينفّذ تقرير JSON ويحفظه كخط أساس مسمّى في .scripe/astraflow/baselines/<name>.json.",
        dBaselines: "يسرد خطوط الأساس المحفوظة.",
        dCompare:
          "ينتج تقريراً جديداً ويقارنه بخط أساس محفوظ. مع --fail-on-change يصبح بوابة CI تخرج برمز 1 عند إضافة أو إزالة أي عنصر.",
        dDiff: "يقارن تقريرَي JSON عبر مجموعات section:id ويسرد ما أُضيف وما أُزيل.",
        dDoctor:
          "يفحص حزمة .NET SDK، وما إذا كانت الأداة مثبّتة ومتزامنة، وتطابق إصدارات عائلة الحزم، وإدارة الحزم المركزية دون إصدارات مكتوبة يدوياً، وعزل المولّدات (PrivateAssets=all)، ومراجع MediatR/AutoMapper القديمة.",
        dExport:
          "يكتب كل صيغ التقرير (json وmd وsarif وtxt) وصيغتَي الرسم (mmd وdot) وscan.json وvalidate.json في مجلد واحد، افتراضياً reports/astraflow/<timestamp>.",
        dGraph: "يصدّر رسم المعالجات والتعيينات البياني بصيغة Mermaid (افتراضياً) أو DOT.",
        dInspect:
          "يفحص المعالجات والإشعارات والتعيينات والإسقاطات. مرّر نوعاً من الأنواع الأربعة و/أو مساراً؛ وبدون نوع تُعرض كل الأقسام.",
        dInstall:
          "يستعيد الأدوات المحلية من ملف الأدوات في جذر المستودع. إذا اختلف إصدار الحزم عن إصدار أداة سطر الأوامر، يتوقف الأمر دون اللجوء إلى الأداة العامة.",
        dReport: "يولّد تقرير AstraFlow الكامل: المعالجات والإشعارات والتعيينات والإسقاطات والنتائج.",
        dRun: "يشغّل أي أمر خام من AstraFlow CLI. كل ما بعد -- يُمرَّر إلى astraflow دون تغيير.",
        dScan:
          "يمسح ملفات .cs و.csproj بحثاً عن استخدام MediatR وAutoMapper القابل للترحيل إلى AstraFlow.",
        dStatus: "يعرض إصدار AstraFlow CLI المثبّت بجانب الإصدار المحدد في المشروع.",
        dUninstall:
          "يزيل الأداة العامة في الوضع المستقل فقط. تتطلب إزالة أداة من المشروع مراجعة تعديل ملف الأدوات.",
        dUpdate:
          "بعد تحديث الملفين، استعد أدوات المشروع وتحقق من حالتها باستخدام scripe astraflow status. يرفض التحديث المستقل الرجوع إلى إصدار أقدم أو استبدال إصدار غير معروف.",
        dValidate:
          "يتحقق من تسجيلات AstraFlow وخطط التعيين. رمز الخروج 1 فقط عندما لا يوجد المسار أو يكون هدف .json غير صالح.",
        dVersions: "يسرد إصدارات عائلة حزم AstraFlow المثبّتة.",
        description:
          "ثبّت أداة AstraFlow.Cli واستدعِها وأتمتها عبر scripe astraflow: الفحص والتحقق والتقارير والمقارنة والرسم البياني والمسح وخطوط الأساس وبوابة المقارنة في CI وحزمة التصدير والتشخيص.",
        eAstra: "أي أمر تمرير مباشر: يُنقل رمز خروج astraflow كما هو.",
        eBaseline: "baseline / compare: اسم خط أساس غير صالح أو فشل التقرير الأساسي.",
        eBaselineChange: "حُفظت اللقطة",
        eChangeCompare: "مضاف / محذوف",
        eCompare:
          "compare --fail-on-change: التقرير يختلف عن خط الأساس. وكذلك عند اسم خط أساس غير صالح أو ملف غير موجود.",
        eCompareExport: "حزمة الأدلة",
        eDoctor: "doctor: فشل فحص واحد على الأقل. التحذيرات لا تغيّر رمز الخروج.",
        eExport: "export: فشل إدخال تصدير واحد على الأقل.",
        eInstallBaseline: "الإصدار المثبّت",
        eOk: "نجاح.",
        eValidate: "validate: فقط عندما لا يوجد المسار أو يكون هدف .json غير صالح.",
        fAfter: "تقرير JSON الأحدث (مطلوب).",
        fBefore: "تقرير JSON الأقدم (مطلوب).",
        fCluster: "يجمّع عقد الرسم في مجموعات حسب الوحدة.",
        fDetail: "يضمّن صفوفاً تفصيلية في مخرجات الفحص.",
        fDirection: "اتجاه التخطيط: TB (من الأعلى للأسفل) أو LR (من اليسار لليمين).",
        fDry: "يطبع الأمر الأساسي بدلاً من تنفيذه.",
        fFail: "يخرج برمز 1 عند إضافة أو إزالة أي عنصر مقارنةً بخط الأساس (بوابة CI).",
        fFormat: "صيغة الرسم: mermaid أو dot. الافتراضي في AstraFlow: mermaid.",
        fJson: "يُخرج JSON قابلاً للقراءة آلياً.",
        fKind: "handlers أو notifications أو mappings أو projections، ويليها مسار اختيارياً.",
        fName: "اسم خط الأساس. أحرف وأرقام ونقطة وشرطة وشرطة سفلية (حتى 64). الافتراضي: baseline.",
        fNone: "لا يقبل هذا الأمر أي معاملات.",
        fOut: "يحفظ المخرجات في هذا الملف.",
        fOutDir: "مجلد المخرجات. الافتراضي: reports/astraflow/<timestamp>.",
        fOutputAll:
          "صيغة المخرجات: json أو markdown أو sarif أو text. الافتراضي في AstraFlow: json.",
        fOutputCompare: "صيغة المخرجات: json أو markdown أو text. بدونها تُطبع خلاصة.",
        fOutputNoSarif: "صيغة المخرجات: json أو markdown أو text. الافتراضي في AstraFlow: json.",
        fPath: "المجلد أو الملف المراد تحليله. الافتراضي: SCRIPE-Backend.",
        fRawArgs: "وسائط خام تُمرَّر إلى astraflow (مطلوبة، بعد --).",
        fToolVer:
          "داخل المشروع، احذف هذا الخيار أو حدّد الإصدار المثبّت في الملف. في الوضع المستقل، يتطلب التثبيت والتحديث تحديد إصدار مستقر صراحةً (X.Y.Z).",
        flowIntro:
          "ثبّت مرة واحدة، واحفظ خط أساس قبل إعادة الهيكلة، ثم غيّر الشيفرة، وقارن لترى بالضبط أي معالجات أو إشعارات أو تعيينات أو إسقاطات أُضيفت أو أُزيلت، ثم صدّر حزمة الأدلة الكاملة.",
        groupTitle: "AstraFlow",
        hCi: "وصفات CI",
        hExit: "رموز الخروج",
        hFlow: "سير العمل الموصى به",
        hJson: "بنية تقرير JSON",
        hLifecycle: "أوامر دورة الحياة",
        hMap: "خريطة الأوامر",
        hPassthrough: "أوامر التحليل (تمرير مباشر)",
        hTerm: "جرّبها",
        hTrouble: "تنبيهات واستكشاف الأخطاء",
        hWorkflows: "أوامر سير عمل SCRIPE",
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
          "استخدم scripe astraflow لفحص المعالجات والإشعارات وقواعد التحويل والإسقاطات في SCRIPE-Backend. عند كل ترقية، ثبّت جميع حزم AstraFlow في SCRIPE-Backend/Directory.Packages.props وأداة AstraFlow.Cli في ملف .config/dotnet-tools.json الموجود في جذر المستودع على الإصدار نفسه، وهو أحدث إصدار مستقر متوافق. شغّل dotnet tool restore من جذر المستودع لاستعادة الأداة المحلية.",
        intro2:
          "هناك ثلاث عائلات من الأوامر: دورة الحياة (install وupdate وuninstall وstatus وversions)، والتمرير المباشر (inspect وvalidate وreport وdiff وgraph وscan وrun)، وسير عمل SCRIPE (baseline وbaselines وcompare وexport وdoctor). كما يتوفر كل ذلك بصرياً في SCRIPE Studio ضمن صفحة AstraFlow.",
        jsonIntro:
          "لكل تقرير JSON من AstraFlow CLI البنية نفسها، وعليها تعتمد baseline وcompare وعرض النتائج في Studio. معرّفات العناصر هي ما يقارنه diff كمجموعات <section>:<id>.",
        kLifecycle: "دورة الحياة",
        kPassthrough: "تمرير مباشر",
        kWorkflow: "سير عمل",
        nBaseline: "baseline",
        nChange: "تغيير الشيفرة",
        nCompare: "compare",
        nExport: "export",
        nInstall: "install",
        tDry: "استخدم --dry-run لمعاينة الأمر بعد التحقق من المدخلات. يعرض scripe astraflow versions إصدارات المشروع.",
        tDryTitle: "عاين قبل التنفيذ",
        tIds: "تبدو المعرّفات مثل File.cs:42:request-handler. إدراج أو حذف سطر فوق معالج يغيّر معرّفه، فيعرضه diff وcompare كمُزال ومُضاف رغم أن المعالج لم يتغير. اعتبر أزواج الإضافة/الإزالة الصغيرة في الملف نفسه ضوضاء، وحدّث خط الأساس بعد التعديلات الكبيرة.",
        tIdsTitle: "معرّفات العناصر تتضمن أرقام الأسطر",
        tPath:
          "تعمل أوامر scripe astraflow افتراضياً على SCRIPE-Backend، بينما تعمل أداة astraflow الخام (و scripe astraflow run) افتراضياً على المجلد الحالي. مرّر مساراً صريحاً عند استدعاء run من مجلد عمل مختلف.",
        tPathTitle: "المسارات الافتراضية مختلفة",
        tScan:
          "يبحث AstraFlow CLI عن الرموز IRequestHandler< وIStreamRequestHandler< وINotificationHandler< وIObjectMappingRule وIProjection<. ولا يجري تحليلاً دلالياً: المعالجات المسجلة ديناميكياً أو الشيفرة المولّدة أو الرموز داخل التعليقات والنصوص لا تُفهم على حقيقتها.",
        tScanTitle: "الفحص نصي وليس تحليلاً دلالياً عبر Roslyn",
        tTime:
          "على SCRIPE-Backend/src يستغرق التقرير حوالي 6 ثوانٍ، والرسم البياني حوالي 4 ثوانٍ (972 سطراً)، والمسح حوالي 25 ثانية. ضيّق المسار إلى مجلد وحدة أثناء التطوير، وفضّل export أو report في CI على تكرار scan.",
        tTimeTitle: "عمليات مسح طويلة على الواجهة الخلفية الكاملة",
        tVal: "يخرج validate برمز 1 فقط عندما يكون المسار الهدف مفقوداً أو يكون هدف .json غير صالح. نتائج التقرير لا تغيّر رمز الخروج، لذا اقرأ مصفوفة findings (أو استخدم SARIF) بدلاً من الاعتماد على رمز الخروج لضبط الجودة.",
        tValTitle: "دلالة رمز خروج validate",
        termCompare:
          "# 1) ينتج تقريراً الآن. 2) يقارنه بـ .scripe/astraflow/baselines/before-refactor.json.\n# مع --fail-on-change يكون رمز الخروج 1 عند إضافة أو إزالة أي عنصر.\n# تتضمن معرّفات العناصر أرقام الأسطر، لذا فإدراج سطر فوق معالج يظهر كإزالة + إضافة.",
        termDoctor:
          "# في هذا المستودع تنجح كل الفحوص عدا تحذير واحد:\n#   WARN  1 file(s) still reference MediatR or AutoMapper\n# الفحوص: .NET SDK، الأداة مثبّتة ومتزامنة، تطابق عائلة الحزم،\n# إدارة الحزم المركزية، عزل المولّدات، مراجع MediatR/AutoMapper القديمة.",
        termReport:
          "# قيس على SCRIPE-Backend/src (حوالي 6 ثوانٍ):\n#   952 معالجاً، 5 إشعارات، 6 تعيينات، 3 إسقاطات\n# المخرجات JSON ما لم يُحدَّد -o؛ ويحفظها --out في ملف.",
        termScan:
          "# يجد استخدام MediatR / AutoMapper في ملفات .cs و.csproj.\n# قيس على SCRIPE-Backend/src: حوالي 25 ثانية، مرشح ترحيل واحد.",
        termStatus:
          "# يقارن الأداة المثبّتة بالإصدار المحدد في SCRIPE-Backend/Directory.Packages.props.\n# يطبع --json البيانات نفسها للسكربتات.",
        termTitle: "جلسة AstraFlow CLI",
        thCode: "رمز الخروج",
        thCommand: "الأمر",
        thDefault: "الافتراضي",
        thDesc: "الوصف",
        thFlag: "المعامل / الخيار",
        thKind: "النوع",
        thPurpose: "الغرض",
        thType: "النوع",
        thWhen: "متى",
        title: "واجهة AstraFlow CLI",
      },
      archIntel: {
        cmdArchCheck: "أمر ArchCheck",
        cmdArchCheckDesc:
          "يفحص المشروع الشامل مقابل ثوابت حدود الهندسة النظيفة، متحققا من عدم وجود أي تبعيات داخلية غير قانونية من النطاق إلى الطبقات الخارجية.",
        cmdBenchmark: "أمر Benchmark",
        cmdBenchmarkDesc:
          "ينفذ اختبارات أداء دقيقة على المسارات الحرجة (مثل وسيط AstraFlow، وتسلسل JSON، وتخزين L2 المؤقت) لاكتشاف تراجعات الذاكرة.",
        cmdDocsSync: "أمر DocsSync",
        cmdDocsSyncDesc:
          "يزامن توثيق markdown وعقود OpenAPI مع نماذج عميل TypeScript ومخططات التحقق Zod.",
        cmdGraph: "أمر Graph",
        cmdGraphDesc:
          "يولد رسما بيانيا مرئيا وتفاعليا لجميع تجميعات C# ووحدات React + Vite الفرعية الأمامية بتنسيق Mermaid أو text أو JSON.",
        cmdSearch: "أمر Search",
        cmdSearchDesc:
          "ينفذ بحثا دلاليا واعيا بـ AST عبر جميع الكيانات ومعالجات CQRS ونقاط النهاية دون ضوضاء من الملفات المولدة.",
        cmdUnused: "أمر Unused",
        cmdUnusedDesc:
          "يفحص المشروع بحثا عن الكود الميت، والصادرات غير المستخدمة، وDTOs المهملة، ومستودعات قواعد البيانات غير المشار إليها.",
        description: "مرجع معماري ودليل تشغيلي شامل لـ archIntel ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeEnforce: "انتقال Enforce",
        edgeEvaluate: "انتقال Evaluate",
        edgeParse: "انتقال Parse",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ archIntel، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeAst: "عقدة Ast",
        nodeGate: "عقدة Gate",
        nodeMatrix: "عقدة Matrix",
        nodeRules: "عقدة Rules",
        termOutputArch:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Arch]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputBench:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Bench]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputGraph:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Graph]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputUnused:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Unused]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Arch Intel",
      },
      buildDevGroup: {
        title: "خوادم البناء والتطوير",
      },
      buildServers: {
        cmdBuild: "أمر Build",
        cmdBuildDesc:
          "يبني أهداف المشروع الشامل (الواجهة الخلفية .NET 10، الواجهة الأمامية React + Vite، أو بوابة التوثيق) مع تفعيل معالجة التحذيرات كأخطاء.",
        cmdDev: "أمر Dev",
        cmdDevDesc:
          "يشغل خوادم التطوير المتزامنة مع التحديث الساخن (dotnet watch للواجهة الخلفية على 5001، وVite لـ React + Vite على 3000، والتوثيق على 3002).",
        cmdStart: "أمر Start",
        cmdStartDesc:
          "يشغل إصدارات الإنتاج لخدمات الواجهة الخلفية وتطبيقات الواجهة الأمامية في وضع مستقل ومحسن للحاويات.",
        description:
          "مرجع معماري ودليل تشغيلي شامل لـ buildServers ضمن بيئة منصة SCRIPE المتكاملة.",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ buildServers، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        termOutputBuildBe:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [BuildBe]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputBuildFe:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [BuildFe]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputDevAll:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [DevAll]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputStart:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Start]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Build Servers",
      },
      cacheFeat: {
        cmdCacheFlush: "أمر CacheFlush",
        cmdCacheFlushDesc:
          "يمسح مفاتيح ذاكرة التخزين المؤقت L2 في Redis الخاصة بالمستأجر أو العامة، مع الحفاظ على رموز المصادقة والأقفال الموزعة النشطة.",
        cmdCacheStats: "أمر CacheStats",
        cmdCacheStatsDesc:
          "يقدم تقارير في الوقت الفعلي عن استهلاك ذاكرة Redis، ونسب الإصابة/الفقد، وعدد المفاتيح، وتشبع تجمع الاتصالات.",
        cmdFeatList: "أمر FeatList",
        cmdFeatListDesc:
          "يسرد جميع ميزات المنصة والوحدات مع حالة النشر الحالية وتجاوزات المستأجرين وقيود الحصص.",
        cmdFeatToggle: "أمر FeatToggle",
        cmdFeatToggleDesc:
          "يبدل تشغيل ميزات المنصة ديناميكيا مع نشر فوري أثناء التشغيل عبر Redis pub/sub دون الحاجة لإعادة التشغيل.",
        cmdWebhookTest: "أمر WebhookTest",
        cmdWebhookTestDesc:
          "يرسل حمولة ويب هوك اختبارية إلى نقاط نهاية المستأجر المسجلة لاختبار التحقق من توقيع HMAC والتسليم.",
        description: "مرجع معماري ودليل تشغيلي شامل لـ cacheFeat ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeCheckL1: "انتقال CheckL1",
        edgeCheckRedis: "انتقال CheckRedis",
        edgeMissDb: "انتقال MissDb",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ cacheFeat، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeDb: "عقدة Db",
        nodeL1: "عقدة L1",
        nodeQuery: "عقدة Query",
        nodeRedis: "عقدة Redis",
        termOutputFlush:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Flush]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputStats:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Stats]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputToggle:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Toggle]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputWebhook:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Webhook]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Cache Feat",
      },
      codeApp: {
        cmdNewCtrl: "أمر NewCtrl",
        cmdNewCtrlDesc:
          "ينشئ متحكم ASP.NET Core API مع أفعال REST CRUD وسمات ترخيص PBAC وتوجيه AstraFlow.",
        cmdNewDto: "أمر NewDto",
        cmdNewDtoDesc:
          "يولد سجلات DTO للطلب والاستجابة مع سمات System.Text.Json وضمانات عدم القابلية للتغيير.",
        cmdNewJob: "أمر NewJob",
        cmdNewJobDesc:
          "يصدر عاملا خلفيا متكررا بنمط IAutoRegisteredJob مع جدول زمني cron قابل للتكوين ودعم لرمز الإلغاء.",
        cmdNewMapper: "أمر NewMapper",
        cmdNewMapperDesc:
          "يولد دوال تحويل منعدمة التخصيص تحول كائنات DTO إلى كيانات نطاق غنية والعكس صحيح.",
        cmdNewMiddleware: "أمر NewMiddleware",
        cmdNewMiddlewareDesc:
          "ينشئ برمجية وسيطة لخط أنابيب ASP.NET Core مع تسجيل تلقائي في حاوية حقن التبعيات في Program.cs.",
        cmdNewRepo: "أمر NewRepo",
        cmdNewRepoDesc:
          "ينفذ واجهة المستودع باستخدام DbSet في EF Core مع التخزين المؤقت للاستعلامات المجمعة وفلاتر الحذف المرن.",
        cmdNewSeeder: "أمر NewSeeder",
        cmdNewSeederDesc:
          "ينشئ بذور قواعد البيانات للبيانات المرجعية للإنتاج، أو بيانات العينة للتطوير، أو أدوات الاختبار.",
        cmdNewService: "أمر NewService",
        cmdNewServiceDesc:
          "يولد خدمة تطبيق النطاق التي تنفذ التنسيق التجاري النظيف بين الكيانات وصندوق الصادر.",
        description: "مرجع معماري ودليل تشغيلي شامل لـ codeApp ضمن بيئة منصة SCRIPE المتكاملة.",
        edgePersist: "انتقال Persist",
        edgeQuery: "انتقال Query",
        edgeSend: "انتقال Send",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ codeApp، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeCtrl: "عقدة Ctrl",
        nodeDb: "عقدة Db",
        nodeHandler: "عقدة Handler",
        nodeRepo: "عقدة Repo",
        termOutputCtrl:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Ctrl]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputDto:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Dto]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputJob:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Job]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputRepo:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Repo]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Code App",
      },
      codeDomain: {
        cmdEvolveEntity: "أمر EvolveEntity",
        cmdEvolveEntityDesc:
          "يطبق إضافات الخصائص غير الكاسرة أو تحويلات الأنواع على كيانات النطاق الحالية مع تلميحات الترحيل.",
        cmdNewContract: "أمر NewContract",
        cmdNewContractDesc:
          "يحدد عقود الواجهات عبر الوحدات في Core دون تقديم تبعيات فعلية بين المشاريع.",
        cmdNewEnum: "أمر NewEnum",
        cmdNewEnumDesc:
          "يولد تعدادات نطاق قوية الأنواع مع مؤشرات عددية صريحة وسمات تسلسل JSON كنصوص.",
        cmdNewEvent: "أمر NewEvent",
        cmdNewEventDesc:
          "ينشئ سجل حدث نطاق AstraFlow مع التقاط معاملات صندوق الصادر وهيكل معالج الأحداث.",
        cmdNewSpec: "أمر NewSpec",
        cmdNewSpecDesc:
          "ينشئ فلاتر استعلام Ardalis.Specification قابلة لإعادة الاستخدام مع شروط البحث والفرز متعدد الأعمدة وترقيم الصفحات.",
        cmdNewStateMachine: "أمر NewStateMachine",
        cmdNewStateMachineDesc:
          "ينشئ آلة حالات منتهية تدير انتقالات دورة حياة الكيان مع شروط الحماية وخطافات الأحداث.",
        cmdNewValidator: "أمر NewValidator",
        cmdNewValidatorDesc:
          "يولد فئات قواعد FluentValidation لفرض القيود التجارية وحدود النصوص وأنماط الفشل المتعاقب.",
        description: "مرجع معماري ودليل تشغيلي شامل لـ codeDomain ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeCapture: "انتقال Capture",
        edgeRaise: "انتقال Raise",
        edgeTransition: "انتقال Transition",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ codeDomain، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeEntity: "عقدة Entity",
        nodeEvent: "عقدة Event",
        nodeOutbox: "عقدة Outbox",
        nodeSm: "عقدة Sm",
        termOutputContract:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Contract]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputEvent:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Event]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputSm:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Sm]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputSpec:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Spec]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Code Domain",
      },
      codeUi: {
        cmdNewComponent: "أمر NewComponent",
        cmdNewComponentDesc:
          "ينشئ مكون React UI يلتزم بشكل صارم بالبدائيات المشتركة لنظام التصميم في @core/ui/*.",
        cmdNewE2e: "أمر NewE2e",
        cmdNewE2eDesc:
          "يولد اختبارات رحلة المتصفح الشاملة عبر Playwright للتحقق من تدفقات المستخدم الحرجة عبر Chromium وFirefox وWebKit.",
        cmdMobileGen: "مولدات Flutter BLoC والشاشات (new-bloc, new-screen)",
        cmdMobileGenDesc:
          "توليد حزم SafeBloc لإدارة الحالة وشاشات Flutter داخل تطبيق المدرب SCRIPE-Coach-App.",
        cmdNewHook: "أمر NewHook",
        cmdNewHookDesc:
          "ينشئ خطاف TanStack React Query (useQuery / useMutation) مع إبطال تلقائي للتخزين المؤقت وحقن التبعيات.",
        cmdNewPage: "أمر NewPage",
        cmdNewPageDesc:
          "ينشئ صفحة مسار React + Vite مع حراسة أذونات PBAC، وفتات الخبز، وتخطيط حاوية لوحة التحكم المستجيب.",
        cmdNewStorybook: "أمر NewStorybook",
        cmdNewStorybookDesc:
          "تنفيذ الأمر المؤسسي NewStorybook مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdNewZod: "أمر NewZod",
        cmdNewZodDesc:
          "تنفيذ الأمر المؤسسي NewZod مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdNewZustand: "أمر NewZustand",
        cmdNewZustandDesc:
          "تنفيذ الأمر المؤسسي NewZustand مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdSyncApi: "أمر SyncApi",
        cmdSyncApiDesc:
          "يعيد توليد أنواع TypeScript وخدمات عميل API ومخططات Zod مباشرة من نقطة نهاية OpenAPI الخلفية.",
        description: "مرجع معماري ودليل تشغيلي شامل لـ codeUi ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeGenerate: "انتقال Generate",
        edgeRender: "انتقال Render",
        edgeValidate: "انتقال Validate",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ codeUi، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeHook: "عقدة Hook",
        nodeSwagger: "عقدة Swagger",
        nodeView: "عقدة View",
        nodeZod: "عقدة Zod",
        termOutputComp:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Comp]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputHook:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Hook]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputPage:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Page]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputSync:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Sync]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Code Ui",
      },
      codegenGroup: {
        title: "توليد الكود والشرائح الرأسية",
      },
      cryptoEnvelope: {
        cmdCryptoAll: "أمر CryptoAll",
        cmdCryptoAllDesc:
          "تنفيذ الأمر المؤسسي CryptoAll مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdCryptoRevoke: "أمر CryptoRevoke",
        cmdCryptoRevokeDesc:
          "تنفيذ الأمر المؤسسي CryptoRevoke مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdCryptoRewrap: "أمر CryptoRewrap",
        cmdCryptoRewrapDesc:
          "تنفيذ الأمر المؤسسي CryptoRewrap مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdCryptoRotate: "أمر CryptoRotate",
        cmdCryptoRotateDesc:
          "تنفيذ الأمر المؤسسي CryptoRotate مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdCryptoStatus: "أمر CryptoStatus",
        cmdCryptoStatusDesc:
          "تنفيذ الأمر المؤسسي CryptoStatus مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdCryptoVerify: "أمر CryptoVerify",
        cmdCryptoVerifyDesc:
          "تنفيذ الأمر المؤسسي CryptoVerify مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        description:
          "مرجع معماري ودليل تشغيلي شامل لـ cryptoEnvelope ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeEncrypt: "انتقال Encrypt",
        edgePersist: "انتقال Persist",
        edgeWrap: "انتقال Wrap",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ cryptoEnvelope، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeCipher: "عقدة Cipher",
        nodeData: "عقدة Data",
        nodeDek: "عقدة Dek",
        nodeKek: "عقدة Kek",
        termOutputRewrap:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Rewrap]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputRotate:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Rotate]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputStatus:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Status]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputVerify:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Verify]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Crypto Envelope",
      },
      dbGroup: {
        title: "دورة حياة قواعد البيانات المتعددة",
      },
      dbMigrations: {
        cmdAddMigration: "أمر AddMigration",
        cmdAddMigrationDesc:
          "تنفيذ الأمر المؤسسي AddMigration مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdDiff: "أمر Diff",
        cmdDiffDesc:
          "تنفيذ الأمر المؤسسي Diff مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdRls: "scripe db rls",
        cmdRlsDesc:
          "فحص وتطبيق والتحقق من سياسات أمان مستوى الصفوف (RLS) وتهيئة أدوار التشغيل الأقل امتيازاً (scripe_app / scripe_migrator) عبر قواعد البيانات الثلاث.",
        cmdRemoveMigration: "أمر RemoveMigration",
        cmdRemoveMigrationDesc:
          "تنفيذ الأمر المؤسسي RemoveMigration مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdReset: "أمر Reset",
        cmdResetDesc:
          "تنفيذ الأمر المؤسسي Reset مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdStatus: "أمر Status",
        cmdStatusDesc:
          "تنفيذ الأمر المؤسسي Status مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdUpdate: "أمر Update",
        cmdUpdateDesc:
          "تنفيذ الأمر المؤسسي Update مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        description:
          "مرجع معماري ودليل تشغيلي شامل لـ dbMigrations ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeOra: "انتقال Ora",
        edgePg: "انتقال Pg",
        edgeSql: "انتقال Sql",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ dbMigrations، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeModel: "عقدة Model",
        nodeOra: "عقدة Ora",
        nodePg: "عقدة Pg",
        nodeSql: "عقدة Sql",
        termOutputAdd:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Add]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputDiff:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Diff]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputStatus:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Status]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputUpd:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Upd]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Db Migrations",
      },
      dbOps: {
        cmdAudit: "أمر Audit",
        cmdAuditDesc:
          "تنفيذ الأمر المؤسسي Audit مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdBackup: "أمر Backup",
        cmdBackupDesc:
          "تنفيذ الأمر المؤسسي Backup مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdManageBackups: "أمر ManageBackups",
        cmdManageBackupsDesc:
          "تنفيذ الأمر المؤسسي ManageBackups مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdOutbox: "أمر Outbox",
        cmdOutboxDesc:
          "تنفيذ الأمر المؤسسي Outbox مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdSeed: "أمر Seed",
        cmdSeedDesc:
          "تنفيذ الأمر المؤسسي Seed مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        description: "مرجع معماري ودليل تشغيلي شامل لـ dbOps ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeAtomic: "انتقال Atomic",
        edgePoll: "انتقال Poll",
        edgePublish: "انتقال Publish",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ dbOps، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeBus: "عقدة Bus",
        nodeDispatcher: "عقدة Dispatcher",
        nodeMutation: "عقدة Mutation",
        nodeOutbox: "عقدة Outbox",
        termOutputBackup:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Backup]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputOutbox:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Outbox]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputRestore:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Restore]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputSeed:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Seed]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Db Ops",
      },
      diagGroup: {
        title: "التشخيصات والذكاء المعماري",
      },
      dockerCompose: {
        cmdDockerBuild: "أمر DockerBuild",
        cmdDockerBuildDesc:
          "تنفيذ الأمر المؤسسي DockerBuild مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdDockerDown: "أمر DockerDown",
        cmdDockerDownDesc:
          "تنفيذ الأمر المؤسسي DockerDown مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdDockerLogs: "أمر DockerLogs",
        cmdDockerLogsDesc:
          "تنفيذ الأمر المؤسسي DockerLogs مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdDockerStatus: "أمر DockerStatus",
        cmdDockerStatusDesc:
          "تنفيذ الأمر المؤسسي DockerStatus مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdDockerUp: "أمر DockerUp",
        cmdDockerUpDesc:
          "تنفيذ الأمر المؤسسي DockerUp مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdPublish: "أمر Publish",
        cmdPublishDesc:
          "تنفيذ الأمر المؤسسي Publish مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        description:
          "مرجع معماري ودليل تشغيلي شامل لـ dockerCompose ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeDeps: "انتقال Deps",
        edgeOrch: "انتقال Orch",
        edgeUpstream: "انتقال Upstream",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ dockerCompose، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeApi: "عقدة Api",
        nodeCompose: "عقدة Compose",
        nodeInfra: "عقدة Infra",
        nodeWeb: "عقدة Web",
        termOutputBuild:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Build]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputPublish:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Publish]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputStatus:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Status]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputUp:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Up]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Docker Compose",
      },
      dockerGroup: {
        title: "عمليات الحاويات ودوكر",
      },
      envConfig: {
        cmdConfigGet: "أمر ConfigGet",
        cmdConfigGetDesc:
          "تنفيذ الأمر المؤسسي ConfigGet مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdConfigReset: "أمر ConfigReset",
        cmdConfigResetDesc:
          "تنفيذ الأمر المؤسسي ConfigReset مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdConfigSet: "أمر ConfigSet",
        cmdConfigSetDesc:
          "تنفيذ الأمر المؤسسي ConfigSet مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdConfigShow: "أمر ConfigShow",
        cmdConfigShowDesc:
          "تنفيذ الأمر المؤسسي ConfigShow مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdEnvGen: "أمر EnvGen",
        cmdEnvGenDesc:
          "تنفيذ الأمر المؤسسي EnvGen مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdEnvInit: "أمر EnvInit",
        cmdEnvInitDesc:
          "تنفيذ الأمر المؤسسي EnvInit مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdEnvValidate: "أمر EnvValidate",
        cmdEnvValidateDesc:
          "تنفيذ الأمر المؤسسي EnvValidate مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        description: "مرجع معماري ودليل تشغيلي شامل لـ envConfig ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeInject: "انتقال Inject",
        edgeMerge: "انتقال Merge",
        edgeSchema: "انتقال Schema",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ envConfig، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeAppSettings: "عقدة AppSettings",
        nodeEnv: "عقدة Env",
        nodeRuntime: "عقدة Runtime",
        nodeValidator: "عقدة Validator",
        termOutputInit:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Init]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputSet:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Set]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputShow:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Show]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputValidate:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Validate]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Env Config",
      },
      envGroup: {
        title: "إدارة البيئات والإعدادات",
      },
      locEngine: {
        cmdLocaleAdd: "أمر LocaleAdd",
        cmdLocaleAddDesc:
          "تنفيذ الأمر المؤسسي LocaleAdd مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdLocaleExport: "أمر LocaleExport",
        cmdLocaleExportDesc:
          "تنفيذ الأمر المؤسسي LocaleExport مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdLocaleFixUndef: "أمر LocaleFixUndef",
        cmdLocaleFixUndefDesc:
          "تنفيذ الأمر المؤسسي LocaleFixUndef مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdLocaleStats: "أمر LocaleStats",
        cmdLocaleStatsDesc:
          "تنفيذ الأمر المؤسسي LocaleStats مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdLocaleSync: "أمر LocaleSync",
        cmdLocaleSyncDesc:
          "تنفيذ الأمر المؤسسي LocaleSync مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdValidateLocales: "أمر ValidateLocales",
        cmdValidateLocalesDesc:
          "تنفيذ الأمر المؤسسي ValidateLocales مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        description: "مرجع معماري ودليل تشغيلي شامل لـ locEngine ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeBackfill: "انتقال Backfill",
        edgeCompare: "انتقال Compare",
        edgeExtract: "انتقال Extract",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ locEngine، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeAst: "عقدة Ast",
        nodeEn: "عقدة En",
        nodeMatrix: "عقدة Matrix",
        nodeSync: "عقدة Sync",
        termOutputFix:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Fix]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputStats:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Stats]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputSync:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Sync]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputValidate:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Validate]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Loc Engine",
      },
      localesGroup: {
        title: "محرك الترجمة والتدويل",
      },
      packagesEnv: {
        cmdAddPkg: "أمر AddPkg",
        cmdAddPkgDesc:
          "تنفيذ الأمر المؤسسي AddPkg مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdClean: "أمر Clean",
        cmdCleanDesc:
          "تنفيذ الأمر المؤسسي Clean مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdOutdated: "أمر Outdated",
        cmdOutdatedDesc:
          "تنفيذ الأمر المؤسسي Outdated مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdRestore: "أمر Restore",
        cmdRestoreDesc:
          "تنفيذ الأمر المؤسسي Restore مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        description: "مرجع معماري ودليل تشغيلي شامل لـ packagesEnv ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeCache: "انتقال Cache",
        edgeRestoreBe: "انتقال RestoreBe",
        edgeRestoreFe: "انتقال RestoreFe",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ packagesEnv، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeCache: "عقدة Cache",
        nodeNuget: "عقدة Nuget",
        nodePnpm: "عقدة Pnpm",
        nodeRoot: "عقدة Root",
        termOutputAdd:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Add]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputClean:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Clean]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputOutdated:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Outdated]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputRestore:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Restore]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Packages Env",
      },
      platDiag: {
        cmdDoctor: "أمر Doctor",
        cmdDoctorDesc:
          "تنفيذ الأمر المؤسسي Doctor مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdHealth: "أمر Health",
        cmdHealthDesc:
          "تنفيذ الأمر المؤسسي Health مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdInfo: "أمر Info",
        cmdInfoDesc:
          "تنفيذ الأمر المؤسسي Info مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdList: "أمر List",
        cmdListDesc:
          "تنفيذ الأمر المؤسسي List مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdLogs: "أمر Logs",
        cmdLogsDesc:
          "تنفيذ الأمر المؤسسي Logs مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdTheme: "أمر Theme",
        cmdThemeDesc:
          "تنفيذ الأمر المؤسسي Theme مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdTrace: "أمر Trace",
        cmdTraceDesc:
          "تنفيذ الأمر المؤسسي Trace مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdUndo: "أمر Undo",
        cmdUndoDesc:
          "تنفيذ الأمر المؤسسي Undo مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        description: "مرجع معماري ودليل تشغيلي شامل لـ platDiag ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeCheckDb: "انتقال CheckDb",
        edgeCheckTools: "انتقال CheckTools",
        edgeVerify: "انتقال Verify",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ platDiag، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeDb: "عقدة Db",
        nodeProbe: "عقدة Probe",
        nodeReady: "عقدة Ready",
        nodeToolchain: "عقدة Toolchain",
        termOutputDoctor:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Doctor]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputHealth:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Health]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputInfo:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Info]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputUndo:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Undo]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Plat Diag",
      },
      qualityCheck: {
        cmdAnalyze: "أمر Analyze",
        cmdAnalyzeDesc:
          "يشغل محللات حزم Webpack وVite لتصور أحجام كتل JavaScript للواجهة الأمامية ونقاط التقسيم.",
        cmdCheck: "أمر Check",
        cmdCheckDesc:
          "بوابة الجودة الشاملة: تنفذ فحص التنسيق، والبناء الخلفي والأمامي، ومجموعة الاختبارات، وتدقيق تطابق اللغات.",
        cmdFormat: "أمر Format",
        cmdFormatDesc: "ينسق جميع ملفات الكود المصدري وفقا لقواعد التنسيق المعتمدة للمستودع.",
        cmdLint: "أمر Lint",
        cmdLintDesc:
          "يشغل Oxlint (TypeScript) وRoslynator (C#) عبر كود TypeScript الأمامي لفرض إمكانية الوصول وأنماط React الحديثة.",
        description:
          "مرجع معماري ودليل تشغيلي شامل لـ qualityCheck ضمن بيئة منصة SCRIPE المتكاملة.",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ qualityCheck، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        termOutputAnalyze:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Analyze]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputCheck:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Check]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputFormat:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Format]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputLint:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Lint]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Quality Check",
      },
      qualityGroup: {
        title: "بوابات الجودة والاختبارات",
      },
      qualityTests: {
        cmdE2e: "أمر E2e",
        cmdE2eDesc:
          "تنفيذ الأمر المؤسسي E2e مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdStorybook: "أمر Storybook",
        cmdStorybookDesc:
          "تنفيذ الأمر المؤسسي Storybook مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdTest: "أمر Test",
        cmdTestDesc:
          "تنفيذ الأمر المؤسسي Test مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        description:
          "مرجع معماري ودليل تشغيلي شامل لـ qualityTests ضمن بيئة منصة SCRIPE المتكاملة.",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ qualityTests، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        termOutputE2e:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [E2e]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputSb:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Sb]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputTestAll:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [TestAll]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputTestBe:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [TestBe]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Quality Tests",
      },
      scaffBlueprint: {
        cmdInit: "أمر Init",
        cmdInitDesc:
          "تنفيذ الأمر المؤسسي Init مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdRebrand: "أمر Rebrand",
        cmdRebrandDesc:
          "تنفيذ الأمر المؤسسي Rebrand مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdValidate: "أمر Validate",
        cmdValidateDesc:
          "تنفيذ الأمر المؤسسي Validate مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdVerify: "أمر Verify",
        cmdVerifyDesc:
          "تنفيذ الأمر المؤسسي Verify مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        description:
          "مرجع معماري ودليل تشغيلي شامل لـ scaffBlueprint ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeCompile: "انتقال Compile",
        edgeEmit: "انتقال Emit",
        edgeValidate: "انتقال Validate",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ scaffBlueprint، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeAst: "عقدة Ast",
        nodeBp: "عقدة Bp",
        nodeDisk: "عقدة Disk",
        nodeSchema: "عقدة Schema",
        termOutputInit:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Init]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputRebrand:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Rebrand]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputVal:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Val]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputVerify:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Verify]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Scaff Blueprint",
      },
      scaffModule: {
        cmdAddBgService: "أمر AddBgService",
        cmdAddBgServiceDesc:
          "إضافة خدمة تنظيف خلفية IAutoRegisteredJob إلى وحدة نمطية موجودة وربطها بحاوية التبعيات.",
        cmdNewFeature: "أمر NewFeature",
        cmdNewFeatureDesc:
          "ينشئ شريحة CRUD عمودية متكاملة: الكيان، والمستودع، ومعالجات AstraFlow CQRS، والمتحكم، وواجهة React + Vite.",
        cmdNewModule: "أمر NewModule",
        cmdNewModuleDesc:
          "يولد وحدة هندسة نظيفة كاملة: النطاق، والتطبيق، والبنية التحتية، وWebAPI، والوحدة الفرعية لـ React + Vite.",
        cmdRemoveBgService: "أمر RemoveBgService",
        cmdRemoveBgServiceDesc:
          "إزالة خدمة العمل في الخلفية بأمان وإلغاء تسجيلات حقن التبعية من الوحدة النمطية.",
        cmdRemoveFeature: "أمر RemoveFeature",
        cmdRemoveFeatureDesc:
          "يحذف كيانا ومعالجاته المرتبطة والمستودع والمتحكم وواجهة العرض الأمامية بأمان تام.",
        cmdRemoveModule: "أمر RemoveModule",
        cmdRemoveModuleDesc:
          "يحذف مجلدات الوحدة ويفك ارتباط مراجع المشروع بأمان من slnx وAPI وحاوية حقن التبعيات.",
        cmdScaffoldFull: "أمر ScaffoldFull",
        cmdScaffoldFullDesc:
          "ينشئ وحدة مؤسسية شاملة مع الكيانات، والبذور، والوظائف الخلفية، والويب هوك، والاختبارات.",
        description: "مرجع معماري ودليل تشغيلي شامل لـ scaffModule ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeDdd: "انتقال Ddd",
        edgeMvvm: "انتقال Mvvm",
        edgeWire: "انتقال Wire",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ scaffModule، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeBackend: "عقدة Backend",
        nodeCli: "عقدة Cli",
        nodeDi: "عقدة Di",
        nodeFrontend: "عقدة Frontend",
        termOutputDry:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Dry]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputFeat:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Feat]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputFull:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Full]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputRemove:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Remove]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Scaff Module",
      },
      scaffoldingGroup: {
        title: "الهيكلة والتصميم المعماري",
      },
      secAudit: {
        cmdAudit: "أمر Audit",
        cmdAuditDesc:
          "تنفيذ الأمر المؤسسي Audit مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdCors: "أمر Cors",
        cmdCorsDesc:
          "تنفيذ الأمر المؤسسي Cors مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdLicense: "أمر License",
        cmdLicenseDesc:
          "تنفيذ الأمر المؤسسي License مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdPermAudit: "أمر PermAudit",
        cmdPermAuditDesc:
          "تنفيذ الأمر المؤسسي PermAudit مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdSecretScan: "أمر SecretScan",
        cmdSecretScanDesc:
          "تنفيذ الأمر المؤسسي SecretScan مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdSecretsGen: "أمر SecretsGen",
        cmdSecretsGenDesc:
          "تنفيذ الأمر المؤسسي SecretsGen مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        description: "مرجع معماري ودليل تشغيلي شامل لـ secAudit ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeDepScan: "انتقال DepScan",
        edgeScan: "انتقال Scan",
        edgeValidate: "انتقال Validate",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ secAudit، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeAst: "عقدة Ast",
        nodeGate: "عقدة Gate",
        nodeSource: "عقدة Source",
        nodeTrivy: "عقدة Trivy",
        termOutputAudit:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Audit]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputPerm:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Perm]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputScan:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Scan]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputSecrets:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Secrets]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Sec Audit",
      },
      secGroup: {
        title: "التشفير المؤسسي وأمن المنصة",
      },
      tenantMgmt: {
        cmdTenantClone: "أمر TenantClone",
        cmdTenantCloneDesc:
          "تنفيذ الأمر المؤسسي TenantClone مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdTenantExport: "أمر TenantExport",
        cmdTenantExportDesc:
          "تنفيذ الأمر المؤسسي TenantExport مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdTenantList: "أمر TenantList",
        cmdTenantListDesc:
          "تنفيذ الأمر المؤسسي TenantList مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        cmdTenantVerify: "أمر TenantVerify",
        cmdTenantVerifyDesc:
          "تنفيذ الأمر المؤسسي TenantVerify مع معاملات آمنة الأنواع، وحواجز أمان، ودعم المعاينة قبل التطبيق.",
        description: "مرجع معماري ودليل تشغيلي شامل لـ tenantMgmt ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeIsolate: "انتقال Isolate",
        edgeResolve: "انتقال Resolve",
        edgeScope: "انتقال Scope",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ tenantMgmt، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeDb: "عقدة Db",
        nodeFilter: "عقدة Filter",
        nodeGate: "عقدة Gate",
        nodeReq: "عقدة Req",
        termOutputClone:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Clone]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputExport:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Export]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputList:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [List]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputVerify:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Verify]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Tenant Mgmt",
      },
      tenantsGroup: {
        title: "تعدد المستأجرين والأداء المتقدم",
      },
      title: "أدوات سطر الأوامر",
    },
    studio: {
      catalog: {
        title: "مزامنة الكتالوج",
        description:
          "مقارنة ومزامنة كتالوجات الصلاحيات والأدوار والميزات والباقات ومساحات العمل والقوائم من Studio (/catalog).",
        intro:
          "توفر صفحة مزامنة الكتالوج (/catalog) واجهة بصرية لأوامر `scripe catalog discover` و`diff` و`sync` لاكتشاف الفروقات بين الكود وقاعدة البيانات.",
        nDiscover: "اكتشاف الكود",
        nDiff: "مقارنة القاعدة",
        nReview: "تصفية النطاق",
        nSync: "مزامنة الكتالوج",
        eCompare: "فحص",
        eFilter: "تصنيف",
        eApply: "تطبيق",
        hControls: "عناصر التحكم",
        thControl: "العنصر",
        thBehavior: "السلوك",
        cEnv: "محدد البيئة",
        cEnvD: "التبديل بين بيئات development وlocal وproduction.",
        cDomains: "تبويبات النطاقات",
        cDomainsD:
          "فحص الصلاحيات والأدوار والميزات والباقات ومساحات العمل والقوائم وصحة المستأجر الداخلي.",
        cFilter: "مرشح الفروقات",
        cFilterD: "تصفية السجلات حسب الكل أو المفقود أو المعدل أو المعاد تسميته أو اليتيم.",
        cPrune: "حماية حذف اليتامى",
        cPruneD: "خيار محمي بنافذة تأكيد حرجة عند استهداف الإنتاج.",
        cDryRun: "المعاينة والتنفيذ",
        cDryRunD: "معاينة التغييرات قبل كتابتها في قاعدة البيانات.",
        hApi: "واجهة المحرك",
        thMethod: "الطريقة",
        thPath: "المسار",
        aDiscover: "اكتشاف تعريفات الكتالوج في الكود.",
        aDiff: "حساب الفروقات بين الكود وحالة قاعدة البيانات.",
        aSync: "تنفيذ `scripe catalog sync` مع خيارات المعاينة وحذف اليتامى.",
        warnTitle: "أمان الإنتاج",
        warnBody: "يتطلب حذف السجلات اليتيمة في بيئة الإنتاج تأكيداً صريحاً وعلامة `--confirm`.",
      },
      crypto: {
        title: "استوديو التشفير",
        description:
          "مراقبة حلقة المفاتيح وحالة Magic Frame v2 وتدوير المفاتيح وإعادة التغليف دون توقف (/crypto).",
        intro:
          "تعرض صفحة التشفير (/crypto) حالة حلقة المفاتيح (`AES-256-GCM + HKDF-SHA256`) وإصدار المفتاح النشط وأدوات التدوير وإعادة تغليف البيانات.",
        nKeyring: "حلقة المفاتيح",
        nRotate: "تدوير المفتاح",
        nRewrap: "إعادة التغليف",
        nVerify: "التحقق",
        eRotate: "تدوير",
        eRewrap: "إعادة تشفير",
        eVerify: "تحقق",
        hSurface: "مكونات الصفحة",
        thControl: "المكون",
        thBehavior: "الوظيفة",
        sMetrics: "بطاقات الملخص",
        sMetricsD: "تعرض معرف المفتاح النشط وصيغة `Magic Frame v2` وعدد السجلات ومزود القاعدة.",
        sKeyring: "جدول حلقة المفاتيح (KeyringTable)",
        sKeyringD: "يعرض جميع إصدارات المفاتيح وحالتها والخوارزمية والبصمة المقنّعة.",
        sRotate: "تدوير مفتاح المنصة",
        sRotateD: "ينفّذ `scripe crypto rotate --platform` ويحدّث الحالة.",
        sRewrap: "مراقب إعادة التغليف (RewrapJobMonitor)",
        sRewrapD: "ينفّذ `scripe crypto rewrap --batch 500` لترحيل النصوص المشفرة دون توقف.",
        noteTitle: "عدم كشف المفاتيح الخام",
        noteBody:
          "يتم تقنيع مادة المفاتيح دائماً في استجابات API ولا تظهر المفاتيح الخام في الواجهة أبداً.",
      },
      documentation: {
        title: "مركز التوثيق",
        description:
          "تصفح وبحث وتقييم وتصدير توثيق SCRIPE بجميع اللغات السبع من Studio (/documentation).",
        intro:
          "يدمج مركز التوثيق (/documentation) قدرات `scripe docs` داخل Studio لعرض الإحصائيات وجودة الصفحات (0–100) والصفحات القديمة وشجرة الملفات والبحث.",
        nPortal: "مصدر البوابة",
        nSync: "مزامنة التوثيق",
        nHealth: "مقياس الجودة",
        nExport: "تصدير PDF / DOCX",
        eCompile: "تحويل",
        eScore: "تدقيق",
        eBundle: "تصدير",
        hTabs: "التبويبات والأدوات",
        thControl: "الأداة",
        thBehavior: "السلوك",
        tOverview: "تبويب النظرة العامة",
        tOverviewD: "يعرض عدد الصفحات والكلمات ومتوسط الصحة وحالة مزامنة اللغات.",
        tHealth: "تبويب الصحة والتقادم",
        tHealthD: "يرتب الصفحات حسب درجة الجودة مع اقتراحات التحسين وكشف الصفحات القديمة.",
        tBrowser: "مستعرض الشجرة وMarkdown",
        tBrowserD: "شجرة ملفات تفاعلية مع عرض Markdown وتلوين الأكواد.",
        tSearch: "البحث النصي الكامل",
        tSearchD: "بحث عبر ملفات Markdown مع رقم السطر والسياق.",
        tActions: "إجراءات محرك التوثيق",
        tActionsD: "تشغيل أوامر `docs sync` و`validate` و`export` و`ci` مع بث مباشر.",
        hApi: "واجهة المحرك",
        thMethod: "الطريقة",
        thPath: "المسار",
        aRead: "قراءة شجرة التوثيق والملفات والإحصائيات والبحث.",
        aAudit: "فحص التغطية والتقادم ودرجات الصحة وتكافؤ اللغات السبع.",
        aSync: "مزامنة وفهرسة بيانات الصفحات داخل SQLite.",
        aActions: "تنفيذ إجراءات التوثيق عبر CLI.",
        tipTitle: "مصدر الحقيقة الواحد",
        tipBody:
          "عدّل المحتوى في `SCRIPE-Docs-Portal` ثم نفّذ `scripe docs sync --lang all` لتحديث ملفات Markdown.",
      },
      themes: {
        title: "مختبر السمات (20)",
        description: "استعراض وتبديل 20 اتجاهاً بصرياً لـ SCRIPE CLI وStudio (/themes).",
        intro:
          "يعرض مختبر السمات (/themes) 20 هوية بصرية مخصصة مع معاينة شعار ASCII والألوان وحفظ الاختيار عبر `scripe theme set`.",
        nCatalog: "20 سمة",
        nPreview: "معاينة حية",
        nPersist: "scripe.config.json",
        eSelect: "اختيار",
        eApply: "حفظ",
        hCategories: "فئات السمات",
        thCategory: "الفئة",
        thDetails: "الوصف والأمثلة",
        cFlagship: "الرئيسية (Flagship)",
        cFlagshipD: "تشمل `tri-material` المستندة إلى ألوان هوية SCRIPE الأساسية.",
        cEnterprise: "المؤسسية (Enterprise)",
        cEnterpriseD: "سمات عالية التباين مثل `titanium-cyber` لبيئات العمل الهندسي.",
        cCyber: "الرقمية (Cyber)",
        cCyberD: "سمات ساطعة مثل `hyper-neon` بلمسات نيون.",
        cSports: "الرياضية (Sports)",
        cSportsD: "سمات موجهة لمنصة الأكاديميات الرياضية.",
        cMinimal: "البسيطة (Minimal)",
        cMinimalD: "سمات هادئة قليلة التشتيت لجلسات التصحيح الطويلة.",
        noteTitle: "تزامن CLI وStudio",
        noteBody: "حفظ السمة يحدّث `scripe.config.json` ليبقى مظهر الطرفية وStudio متناسقين.",
      },
      astraflow: {
        aBaseline: "حفظ خط أساس.",
        aBaselineGet: "جلب خط أساس واحد بالاسم (JSON).",
        aBaselines: "سرد خطوط الأساس المحفوظة.",
        aCommands: "فهرس الأوامر المتاحة المستخدم لبناء النماذج.",
        aCompare: "مقارنة الشيفرة الحالية بخط أساس.",
        aDoctor: "تشغيل فحوص doctor.",
        aExport: "كتابة حزمة التصدير.",
        aInstall: "استعادة الأدوات المسجّلة في ملف أدوات المشروع.",
        aPreview: "معاينة سطر CLI الدقيق دون تنفيذه.",
        aRun: "تنفيذ أمر؛ تُبَث المخرجات إلى طرفية Studio.",
        aStatus: "إصدار AstraFlow CLI المثبّت مقابل المحدد.",
        aUninstall:
          "يزيل الأداة العامة في الوضع المستقل فقط. تتطلب إزالة أداة من المشروع مراجعة تعديل ملف الأدوات.",
        aUpdate: "استعادة أدوات المشروع بعد تحديث الملفين.",
        apiIntro:
          "تتحدث صفحة Studio مع محرك Studio عبر نقاط نهاية موثّقة تحت /api. وهي تغلّف وظائف CLI نفسها، فيمكنك برمجتها كذلك.",
        bCompare: "قارن الآن",
        bCompareD: "ينتج تقريراً بالشيفرة الحالية ويقارنه بخط الأساس المحدد، ويسرد ما أُضيف وما أُزيل.",
        bDownload: "تنزيل JSON",
        bDownloadD: "ينزّل تقرير خط الأساس المخزَّن كملف JSON.",
        bIntro:
          "تبويب Baselines هو الواجهة المرئية لـ baseline وbaselines وcompare. تُخزَّن خطوط الأساس في .scripe/astraflow/baselines.",
        bList: "قائمة",
        bListD: "يعرض كل خطوط الأساس المحفوظة.",
        bNote:
          "لأن معرّفات العناصر تحتوي على أرقام الأسطر، فقد يظهر سطر واحد مُدرج كعنصر مُزال وآخر مُضاف. احفظ خط أساس جديداً بعد التعديلات الكبيرة.",
        bSave: "حفظ",
        bSaveD:
          "يحفظ خط أساس جديداً من الشيفرة الحالية باسم تختاره (أحرف وأرقام ونقطة وشرطة وشرطة سفلية؛ حتى 64).",
        dChecks: "الفحوص المنفّذة",
        dChecksD:
          "حزمة .NET SDK؛ الأداة مثبّتة ومتزامنة؛ تطابق عائلة الحزم؛ إدارة الحزم المركزية دون إصدارات مكتوبة يدوياً؛ عزل المولّدات (PrivateAssets=all)؛ مراجع MediatR/AutoMapper القديمة.",
        dIntro:
          "يشغّل تبويب Doctor الفحوص نفسها كما في scripe astraflow doctor ويسرد كلاً منها بحالة نجاح أو تحذير أو فشل. وحيث يتوفر إصلاح تلقائي يعرض الفحص زر Run fix.",
        dReal:
          "في هذا المستودع تنجح كل الفحوص عدا تحذير واحد: 1 file(s) still reference MediatR or AutoMapper.",
        description:
          "جولة في صفحة AstraFlow داخل SCRIPE Studio: تبويبات منصة العمل والرسم البياني وخطوط الأساس والتشخيص، إضافة إلى واجهة المحرك البرمجية التي تقف خلفها.",
        eTab: "تبويب",
        flowTitle: "بنية الصفحة",
        gCap: "حد العناصر لكل قسم",
        gCapD:
          "اختر 100 أو 250 أو 500 أو 1000 عنصر لكل قسم للحفاظ على سرعة استجابة الرسوم الكبيرة.",
        gDownloads: "التنزيلات",
        gDownloadsD: "SVG وPNG وMermaid (مرشّح بحسب ما يظهر) وملف .mmd الكامل وDOT وزر نسخ.",
        gGen: "توليد",
        gGenD:
          "المدخلات: المسار والاتجاه (TB أو LR) والتجميع. ينفّذ أمر graph ويحمّل النتيجة في العارض.",
        gIntro:
          "يولّد تبويب Graph رسم المعالجات والتعيينات ويعرضه في عارض تفاعلي يتبع سمة Studio الحالية. في SCRIPE-Backend/src يبلغ الرسم حوالي 972 سطراً، لذا يمكن للعارض تحديد عدد العناصر المرسومة لكل قسم.",
        gNav: "تكبير وتحريك وملاءمة وملء الشاشة",
        gNavD: "تنقّل في الرسوم الكبيرة بالتكبير والتحريك وزر الملاءمة ووضع ملء الشاشة.",
        gTheme: "عارض يتبع السمة",
        gThemeD: "تتبع الألوان سمة Studio الحالية، فيبقى الفاتح والداكن مقروءين.",
        gToggles: "مفاتيح الأقسام",
        gTogglesD: "إظهار أو إخفاء كل قسم من الرسم بشكل مستقل.",
        groupTitle: "AstraFlow",
        hApi: "واجهة المحرك البرمجية",
        hBaselines: "تبويب Baselines",
        hDoctor: "تبويب Doctor",
        hGraph: "تبويب Graph",
        hResult: "عرض النتائج المنظّم",
        hSteps: "جولة سريعة",
        hWorkbench: "تبويب Workbench",
        intro:
          "افتح صفحة AstraFlow ضمن البنية التحتية في SCRIPE Studio عبر /astraflow. تضم الصفحة أربع علامات تبويب هي مساحة العمل والرسم البياني وخطوط الأساس والتشخيص.",
        introVersions:
          "تعرض مساحة العمل إصدارات حزم الواجهة الخلفية. شغّل scripe astraflow status من جذر المستودع للتحقق من أداة المشروع.",
        nBaselines: "Baselines",
        nDoctor: "Doctor",
        nGraph: "Graph",
        nPage: "/astraflow",
        nWarn:
          "لا تضيف Studio أي تحليل خاص بها. القيود مثل معرّفات أرقام الأسطر والفحص بالرموز النصية ومسح SCRIPE-Backend/src الذي يستغرق حوالي 25 ثانية تنطبق هنا تماماً كما في صفحة AstraFlow CLI.",
        nWarnTitle: "نتائج مطابقة للطرفية",
        nWorkbench: "Workbench",
        rCards: "بطاقات الأقسام",
        rCardsD:
          "بطاقة لكل قسم من التقرير (المعالجات، الإشعارات، التعيينات، الإسقاطات) مع عدد عناصره.",
        rCsv: "تنزيل CSV",
        rCsvD: "يصدّر العناصر المرشّحة حالياً كملف CSV.",
        rFilters: "مرشحات النوع والوحدة",
        rFiltersD: "تضييق القائمة إلى نوع عنصر واحد أو وحدة واحدة.",
        rFindings: "النتائج حسب الخطورة",
        rFindingsD: "تُجمَّع النتائج (الرمز، الخطورة، الموضوع، الرسالة) حسب الخطورة.",
        rIntro:
          "تُعرض النتائج ذات شكل التقرير (أقسام من العناصر مع النتائج) كبطاقات بدلاً من JSON الخام، ويبقى المخرج الخام على بعد نقرة واحدة.",
        rPaging: "الترقيم",
        rPagingD: "تُقسَّم مجموعات النتائج الكبيرة (فالواجهة الخلفية فيها مئات المعالجات) إلى صفحات.",
        rRaw: "العرض الخام والتنزيل",
        rRawD: "التبديل إلى المخرجات غير المعالجة وتنزيلها كملف.",
        rSearch: "البحث",
        rSearchD: "بحث نصي حر عبر معرّفات العناصر ومصادرها وتفاصيلها.",
        s1c: "اختر البنية التحتية > AstraFlow في الشريط الجانبي لـ Studio (المسار /astraflow). إن كانت الأداة مفقودة فثبّتها من Workbench.",
        s1t: "افتح الصفحة",
        s2c: "في Workbench اختر report واترك المسار الافتراضي واضغط Run ثم صفِّ بطاقات الأقسام.",
        s2t: "شغّل تقريراً",
        s3c: "افتح Baselines وسمِّه before-refactor واحفظ. غيّر الشيفرة ثم اضغط Compare now.",
        s3t: "احفظ خط أساس",
        s4c: "افتح Graph واختر الاتجاه والتجميع ثم ولّد، وخفّض حد كل قسم إن كان العرض مزدحماً.",
        s4t: "اطّلع على الرسم البياني",
        thBehavior: "السلوك",
        thControl: "عنصر التحكم",
        thMethod: "الطريقة",
        thPath: "المسار",
        thPurpose: "الغرض",
        title: "AstraFlow",
        wExport: "بطاقة حزمة التصدير",
        wExportD:
          "ينفّذ export ويكتب كل ملفات التقرير والرسم والمسح والتحقق في مجلد واحد (reports/astraflow/<timestamp> افتراضياً).",
        wForm: "نموذج الأمر",
        wFormD:
          "نموذج لكل أمر بالمعاملات نفسها كما في CLI (المسار، صيغة المخرجات، التفصيل، --out وغيرها).",
        wIntro:
          "تشغّل Workbench أي أمر من scripe astraflow عبر نموذج. لكل أمر نموذجه، ويعرض سطر مباشر الأمر الدقيق الجاري بناؤه لتنسخه إلى طرفية أو سكربت.",
        wLive: "سطر CLI المباشر",
        wLiveD: "تعرض الأمر تماماً كما سيُنفَّذ ويمكن نسخها بنقرة واحدة.",
        wPinned: "عائلة الحزم المثبّتة",
        wPinnedD:
          "تسرد إصدارات حزم AstraFlow المثبّتة في Directory.Packages.props، وهي البيانات نفسها لـ scripe astraflow versions.",
        wRun: "تشغيل",
        wRunD: "ينفّذ الأمر ويعرض عرض النتائج المنظّم أدناه. تُبَث المخرجات أيضاً إلى طرفية Studio.",
        wTerm: "فتح في الطرفية",
        wTermD: "يفتح طرفية Studio بالأمر لتشغّله أو تعدّله هناك.",
      },
      codegenGroup: {
        title: "كتالوج المولدات والمصنوعات",
      },
      configGroup: {
        title: "مستكشف الحزم والبيئات",
      },
      coreGroup: {
        title: "نواة وهندسة الاستوديو",
      },
      dashboard: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ dashboard ضمن بيئة منصة SCRIPE المتكاملة.",
        edgePoll: "انتقال Poll",
        edgeProbe: "انتقال Probe",
        edgeStream: "انتقال Stream",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ dashboard، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeHealth: "عقدة Health",
        nodeHub: "عقدة Hub",
        nodeMetrics: "عقدة Metrics",
        nodeWorkers: "عقدة Workers",
        termOutputHealth:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Health]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputTelemetry:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Telemetry]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Dashboard",
      },
      database: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ database ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeMigrate: "انتقال Migrate",
        edgePlan: "انتقال Plan",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ database، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeEf: "عقدة Ef",
        nodePg: "عقدة Pg",
        nodeSqlServer: "عقدة SqlServer",
        nodeUi: "عقدة Ui",
        termOutputMig:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Mig]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputSeed:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Seed]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Database",
      },
      designGroup: {
        title: "التصميم البصري للنطاقات والمخططات",
      },
      docker: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ docker ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeApi: "انتقال Api",
        edgeDeploy: "انتقال Deploy",
        edgeOrch: "انتقال Orch",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ docker، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeCompose: "عقدة Compose",
        nodeSocket: "عقدة Socket",
        nodeStudio: "عقدة Studio",
        nodeSwarm: "عقدة Swarm",
        termOutputTopology:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Topology]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputVolumes:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Volumes]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Docker",
      },
      engineApi: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ engineApi ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeBidirectional: "انتقال Bidirectional",
        edgeHandle: "انتقال Handle",
        edgeHttp: "انتقال Http",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ engineApi، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeClient: "عقدة Client",
        nodeDispatcher: "عقدة Dispatcher",
        nodeRest: "عقدة Rest",
        nodeWs: "عقدة Ws",
        termOutputRest:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Rest]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputWs:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Ws]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Engine Api",
      },
      enterpriseCrypto: {
        description:
          "مرجع معماري ودليل تشغيلي شامل لـ enterpriseCrypto ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeEncrypt: "انتقال Encrypt",
        edgeWrapDek: "انتقال WrapDek",
        edgeWrapKek: "انتقال WrapKek",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ enterpriseCrypto، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeDek: "عقدة Dek",
        nodeFields: "عقدة Fields",
        nodeKek: "عقدة Kek",
        nodeMaster: "عقدة Master",
        termOutputKeystore:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Keystore]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputRotate:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Rotate]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Enterprise Crypto",
      },
      environment: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ environment ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeDecrypt: "انتقال Decrypt",
        edgeMerge: "انتقال Merge",
        edgeValidate: "انتقال Validate",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ environment، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeAppSettings: "عقدة AppSettings",
        nodeEnv: "عقدة Env",
        nodeSchema: "عقدة Schema",
        nodeVault: "عقدة Vault",
        termOutputMask:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Mask]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputMatrix:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Matrix]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Environment",
      },
      generators: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ generators ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeCompile: "انتقال Compile",
        edgeEmit: "انتقال Emit",
        edgeSelect: "انتقال Select",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ generators، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeArtifacts: "عقدة Artifacts",
        nodeGenerator: "عقدة Generator",
        nodeTemplates: "عقدة Templates",
        nodeWizard: "عقدة Wizard",
        termOutputCatalog:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Catalog]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputEvolve:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Evolve]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Generators",
      },
      internalsGroup: {
        title: "النواة الداخلية وبروتوكول المحرك",
      },
      liveIde: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ liveIde ضمن بيئة منصة SCRIPE المتكاملة.",
        edgePersist: "انتقال Persist",
        edgeStream: "انتقال Stream",
        edgeTransform: "انتقال Transform",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ liveIde، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeAst: "عقدة Ast",
        nodeCanvas: "عقدة Canvas",
        nodeDisk: "عقدة Disk",
        nodeMonaco: "عقدة Monaco",
        termOutputDiff:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Diff]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputPreview:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Preview]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Live Ide",
      },
      localization: {
        description:
          "مرجع معماري ودليل تشغيلي شامل لـ localization ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeSeed: "انتقال Seed",
        edgeSync: "انتقال Sync",
        edgeValidate: "انتقال Validate",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ localization، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeEditor: "عقدة Editor",
        nodeEn: "عقدة En",
        nodeLocales: "عقدة Locales",
        nodeParity: "عقدة Parity",
        termOutputEditor:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Editor]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputMatrix:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Matrix]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Localization",
      },
      modules: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ modules ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeDdd: "انتقال Ddd",
        edgeDispatch: "انتقال Dispatch",
        edgeImpl: "انتقال Impl",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ modules، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeApp: "عقدة App",
        nodeDomain: "عقدة Domain",
        nodeInfra: "عقدة Infra",
        nodeWeb: "عقدة Web",
        termOutputGraph:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Graph]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputScaff:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Scaff]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Modules",
      },
      monitoring: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ monitoring ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeEmit: "انتقال Emit",
        edgeExport: "انتقال Export",
        edgeRender: "انتقال Render",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ monitoring، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeCollector: "عقدة Collector",
        nodeDashboard: "عقدة Dashboard",
        nodeOtel: "عقدة Otel",
        nodeService: "عقدة Service",
        termOutputMetrics:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Metrics]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputTrace:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Trace]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Monitoring",
      },
      opsGroup: {
        title: "الخوادم وعمليات الحاويات",
      },
      overview: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ overview ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeFs: "انتقال Fs",
        edgeRpc: "انتقال Rpc",
        edgeWs: "انتقال Ws",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ overview، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeEngine: "عقدة Engine",
        nodeIpc: "عقدة Ipc",
        nodeMonorepo: "عقدة Monorepo",
        nodeUi: "عقدة Ui",
        termOutputBuild:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Build]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputDaemon:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Daemon]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputStart:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Start]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Overview",
      },
      packages: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ packages ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeAudit: "انتقال Audit",
        edgeResolveDotnet: "انتقال ResolveDotnet",
        edgeResolveNode: "انتقال ResolveNode",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ packages، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeManifest: "عقدة Manifest",
        nodeNuget: "عقدة Nuget",
        nodePnpm: "عقدة Pnpm",
        nodeSbom: "عقدة Sbom",
        termOutputCve:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Cve]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputDeps:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Deps]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Packages",
      },
      persistGroup: {
        title: "إدارة قواعد البيانات المتعددة",
      },
      propBuilder: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ propBuilder ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeEmit: "انتقال Emit",
        edgeInfer: "انتقال Infer",
        edgeParse: "انتقال Parse",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ propBuilder، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeDsl: "عقدة Dsl",
        nodeEntity: "عقدة Entity",
        nodeInput: "عقدة Input",
        nodeValidators: "عقدة Validators",
        termOutputBitwise:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Bitwise]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputDsl:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Dsl]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Prop Builder",
      },
      qualityArch: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ qualityArch ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeEnforce: "انتقال Enforce",
        edgeLint: "انتقال Lint",
        edgeMap: "انتقال Map",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ qualityArch، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeGate: "عقدة Gate",
        nodeParser: "عقدة Parser",
        nodeReport: "عقدة Report",
        nodeRules: "عقدة Rules",
        termOutputAst:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Ast]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputHeat:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Heat]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Quality Arch",
      },
      qualityGroup: {
        title: "حوكمة العمارة والاختبارات",
      },
      schemaDesigner: {
        description:
          "مرجع معماري ودليل تشغيلي شامل لـ schemaDesigner ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeAst: "انتقال Ast",
        edgeCard: "انتقال Card",
        edgeSync: "انتقال Sync",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ schemaDesigner، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeCanvas: "عقدة Canvas",
        nodeCodegen: "عقدة Codegen",
        nodeEfCore: "عقدة EfCore",
        nodeRelations: "عقدة Relations",
        termOutputDiff:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Diff]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputErd:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Erd]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Schema Designer",
      },
      secGroup: {
        title: "الأمان والمستأجرون واللغات",
      },
      secTenants: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ secTenants ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeAuthorize: "انتقال Authorize",
        edgeBind: "انتقال Bind",
        edgeEnforce: "انتقال Enforce",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ secTenants، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodePerms: "عقدة Perms",
        nodeQueryFilter: "عقدة QueryFilter",
        nodeRoles: "عقدة Roles",
        nodeTenant: "عقدة Tenant",
        termOutputIsolation:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Isolation]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputPbac:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Pbac]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Sec Tenants",
      },
      servers: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ servers ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeWatch: "انتقال Watch",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ servers، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeApi: "عقدة Api",
        nodeDocs: "عقدة Docs",
        nodeSuper: "عقدة Super",
        nodeWeb: "عقدة Web",
        termOutputRestart:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Restart]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputSuper:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Super]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Servers",
      },
      termPalette: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ termPalette ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeDispatch: "انتقال Dispatch",
        edgeSearch: "انتقال Search",
        edgeTrigger: "انتقال Trigger",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ termPalette، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeExec: "عقدة Exec",
        nodeFuzzy: "عقدة Fuzzy",
        nodeHotkey: "عقدة Hotkey",
        nodePalette: "عقدة Palette",
        termOutputMacro:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Macro]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputPalette:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Palette]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Term Palette",
      },
      terminalGroup: {
        title: "لوحة الأوامر والمراقبة الحية",
      },
      testing: {
        description: "مرجع معماري ودليل تشغيلي شامل لـ testing ضمن بيئة منصة SCRIPE المتكاملة.",
        edgeE2e: "انتقال E2e",
        edgeReport: "انتقال Report",
        edgeUnit: "انتقال Unit",
        intro:
          "نظرة معمارية عميقة ودليل شامل للمطورين لـ testing، موضحاً مسارات العمل والمعاملات وبوابات التحقق البرمجي.",
        nodeCoverage: "عقدة Coverage",
        nodePlaywright: "عقدة Playwright",
        nodeRunner: "عقدة Runner",
        nodeVitest: "عقدة Vitest",
        termOutputE2e:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [E2e]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termOutputRun:
          "محرك SCRIPE: تم التنفيذ بنجاح لـ [Run]. تم التحقق من المصنوعات المولدة دون أي تحذيرات.",
        termTitle: "محاكاة تفاعلية لسطر الأوامر والطرفية",
        title: "توثيق Testing",
      },
      title: "استوديو SCRIPE",
    },
  },
};
