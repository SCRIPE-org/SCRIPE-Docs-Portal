/**
 * Documentation for module export
 */
export const zh = {
  modules: {
    webhooks: {
      title: "Webhooks",
      description:
        "Webhook 将事件发送给已注册的接收方。要排查某次投递，请查看投递日志。业务结果仍由产生该事件的服务负责。",
      intro: "送达回执只表明接收方已确认收到消息。请等待负责该操作的服务确认业务结果。",
      engineTitle: "Webhook 发送引擎",
      engineContent:
        "使用 X-Webhook-Delivery 识别重复投递，使用 X-Webhook-Attempt 区分各次尝试。X-Webhook-Id 用于标识订阅。记录投递结果时，请勿保存密钥或敏感的消息内容。",
      payloadTitle: "数据负载结构与格式",
      payloadContent:
        "X-Webhook-Timestamp 是以秒为单位的 Unix 时间戳。将时间戳原文、英文句点（.）和收到的原始 JSON 请求体依次拼接。使用签名密钥对拼接结果的 UTF-8 字节计算 HMAC-SHA256。验证 X-Webhook-Signature 是否与前缀 sha256= 加上计算结果的小写十六进制字符串一致（在密钥轮换后的 24 小时宽限期内，X-Webhook-Signature 会以逗号分隔列出当前密钥和上一密钥的 sha256= 签名）。验证前请勿解析请求体或调整其格式。",
      retryTitle: "自动重试、退避策略与告警",
      retryContent:
        "重试上限不含首次投递：默认 MaxRetries = 3（最高 10 次）时，可配置 timeoutSeconds（1–60，默认 30）、retryBackoffStrategy（Exponential、Linear、Fixed）、initialRetryDelaySeconds（1–300，默认 10）与 maxRetryDelaySeconds（10–86400，默认 1800）并叠加最高 20% 抖动，同时支持告警阈值（alertFailureRatePercent 1–100 默认 5、alertWindowMinutes 5–1440）。不可重试的 4xx 会立即结束（启用 deadLetterEnabled 进入 DeadLettered，禁用则进入终态 Failed 且不参与重放），429 遵循受限 Retry-After，且未激活订阅将拒绝死信重放（409）。",
      securityTitle: "HMAC-SHA256 签名安全",
      securityContent:
        "Webhook 详情页仅显示带有固定掩码标记的元数据。签名密钥采用前缀 sc_whsec_ 加 64 位十六进制字符（共 73 字符，向后兼容旧版 64 位十六进制密钥），静态采用 AES-256-GCM 加密保存，仅可在获授权的创建或轮换响应中显示一次，绝不通过 GET 查询返回，且不得写入 URL、日志、共享缓存、剪贴板或浏览器存储。",
      signatureWarning:
        "GET Detail 与 Edit 视图始终显示 Not exposed 与固定掩码且不提供 Eye 或 Copy 按钮，owner-options 与 audit 均不返回 PII 邮箱。创建和轮换弹窗默认掩码隐藏一次性密钥并提供 Eye 显示切换与 Copy 按钮；请配合 9 语言验证工具包（Node.js (TS)、C# (.NET)、Python、Go、Rust、Java、PHP、Ruby、cURL 与 Other (AI Prompt)、Copy snippet + Copy AI prompt）使用。",
      registeringTitle: "Webhook 管理与可观测性 API",
      eventsEndpointDesc: "获取受支持事件目录及 samplePayloadJson 示例负载。",
      summaryEndpointDesc:
        "获取指挥中心指标（?days=30，上限 90；包含 p95LatencyMs、totalEventSubscriptions 与变化趋势；别名 /dashboard-summary）。",
      recentDeliveriesEndpointDesc:
        "列出跨端点的近期投递记录（?status=all|failed|retrying&limit=20，仅含主机且隐藏请求头与负载）。",
      auditEndpointDesc:
        "查询脱敏后的生命周期审计时间线（?limit=20；省略新旧值、密钥、邮箱、用户 ID 与 User-Agent）。",
      ownerOptionsEndpointDesc:
        "列出无 PII 的负责人候选项（UserId、DisplayName、Initials；需 webhooks.view 及 webhooks.create 或 webhooks.update）。",
    },
  },
};
