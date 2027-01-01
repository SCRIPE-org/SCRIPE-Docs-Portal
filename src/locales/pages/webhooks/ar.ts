/**
 * Documentation for module export
 */
export const ar = {
  modules: {
    webhooks: {
      title: "خطافات الويب",
      description:
        "يرسل Webhook إشعارًا بحدث إلى مستلم مسجّل. راجع سجلّ التسليم لتتبّع أي محاولة. تظل الخدمة التي أصدرت الحدث مسؤولة عن نتيجة العملية.",
      intro:
        "يؤكد إشعار التسليم أن المستلم أقرّ باستلام الرسالة. انتظر تأكيد الخدمة المالكة لنتيجة العملية نفسها.",
      engineTitle: "محرك إرسال الويب هوك",
      engineContent:
        "استخدم X-Webhook-Delivery لاكتشاف عمليات التسليم المكرّرة، وX-Webhook-Attempt للتمييز بين المحاولات. يحدّد X-Webhook-Id الاشتراك. سجّل النتيجة دون تخزين الأسرار أو محتوى الرسائل الحسّاس.",
      payloadTitle: "هيكل وتنسيق حمولة البيانات",
      payloadContent:
        "اقرأ قيمة X-Webhook-Timestamp على أنها عدد الثواني منذ بداية توقيت Unix. صِل نصّ القيمة بنقطة (.) ثم بنصّ JSON كما ورد في الطلب تمامًا. استخدم سرّ التوقيع لحساب HMAC-SHA256 لبايتات هذا النص بترميز UTF-8. تحقّق من أن قيمة X-Webhook-Signature تطابق البادئة sha256= متبوعة بالناتج بالنظام الست عشري بأحرف صغيرة (وخلال فترة سماح التدوير 24 ساعة تتضمن X-Webhook-Signature قيم sha256= مفصولة بفاصلة للسرّ الحالي والسابق). لا تحلّل جسم الطلب أو تعِد تنسيقه قبل التحقّق.",
      retryTitle: "إعادة المحاولة التلقائية والسياسة والتنبيهات",
      retryContent:
        "لا يشمل حدّ إعادة المحاولة المحاولة الأولى: مع القيمة الافتراضية MaxRetries = 3 (حتى 10)، تدعم الاشتراكات timeoutSeconds (1–60، الافتراضي 30)، وretryBackoffStrategy (Exponential أو Linear أو Fixed)، وinitialRetryDelaySeconds (1–300، الافتراضي 10)، وmaxRetryDelaySeconds (10–86400، الافتراضي 1800) مع هامش حتى 20%، وتنبيهات التعطل (alertFailureRatePercent 1–100 افتراضياً 5 وalertWindowMinutes 5–1440). تنتهي استجابات 4xx غير القابلة للإعادة فوراً (DeadLettered عند deadLetterEnabled=true أو Failed النهائية المستبعدة من إعادة التشغيل)، ويُحترم 429 Retry-After المحدود، وتُرفض إعادة التشغيل للمعطل (409) حتى إعادة تفعيله.",
      securityTitle: "أمان توقيع HMAC-SHA256",
      securityContent:
        "اعرض البيانات الوصفية فقط مع قناع ثابت في صفحات تفاصيل إشعارات Webhook. يستخدم سرّ التوقيع البادئة sc_whsec_ مع 64 محرفاً سداسياً عشرياً (73 محرفاً، متوافقاً عكسياً مع صيغة 64 محرفاً السابقة)، ويُعاد مرة واحدة فقط في الاستجابة المصرّح بها عند الإنشاء أو التدوير ويُحفظ مشفراً بـ AES-256-GCM. لا تكشفه عبر طلبات GET وأبقِ الأسرار خارج عناوين URL والسجلات وذاكرات التخزين المؤقت المشتركة والحافظة ومساحات تخزين المتصفح.",
      signatureWarning:
        "تظل صفحات GET Detail وEdit تعرض Not exposed دائماً بقناع ثابت دون أزرار Eye أو Copy، وتحجب owner-options وaudit البريد الإلكتروني PII. تُخفي نوافذ الإنشاء والتدوير السرّ الأحادي افتراضياً مع زر العين (Eye) للعرض وزر النسخ (Copy)، إلى جانب حزمة التحقق ذات الـ 9 لغات (Node.js (TS) وC# (.NET) وPython وGo وRust وJava وPHP وRuby وcURL مع Other (AI Prompt) وCopy snippet وCopy AI prompt).",
      registeringTitle: "واجهات برمجة إدارة ومراقبة الويب هوك",
      eventsEndpointDesc: "سرد كتالوج الأحداث المعتمدة متضمناً أمثلة samplePayloadJson.",
      summaryEndpointDesc:
        "ملخص مركز القيادة (?days=30 حتى 90؛ يضيف p95LatencyMs وtotalEventSubscriptions ومؤشرات الفارق؛ البديل /dashboard-summary).",
      recentDeliveriesEndpointDesc:
        "أحدث عمليات التسليم عبر النقاط (?status=all|failed|retrying&limit=20؛ المضيف فقط دون الترويسات أو الحمولة).",
      auditEndpointDesc:
        "سجل التدقيق المنقّح لدورة حياة الاشتراك (?limit=20؛ يحجب القيم القديمة والجديدة والأسرار والبريد الإلكتروني وبيانات المستخدم).",
      ownerOptionsEndpointDesc:
        "سرد خيارات المالك بدون PII (UserId وDisplayName وInitials؛ يتطلب webhooks.view مع webhooks.create أو webhooks.update).",
    },
  },
};
