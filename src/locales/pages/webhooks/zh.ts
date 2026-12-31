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
      retryTitle: "自动重试和退避",
      retryContent:
        "重试次数上限不包含首次投递。MaxRetries 默认为 3 时最多可投递四次，前三次重试等待依次为 10 秒、60 秒和 5 分钟，后续每次重试均等待 30 分钟。不可重试的 4xx 响应会立即进入 DeadLettered，429 遵循受限 Retry-After，且未激活订阅会拒绝重放死信（409）直至重新启用。",
      securityTitle: "HMAC-SHA256 签名安全",
      securityContent:
        "Webhook 详情页仅显示带有固定掩码标记的元数据。签名密钥静态采用 AES-256-GCM 加密保存，仅可在获授权的创建或轮换响应中显示一次，绝不通过 GET 查询返回，且不得写入 URL、日志、共享缓存、剪贴板或浏览器存储。",
      signatureWarning:
        "GET 列表与详情响应仅返回带固定掩码标记的元数据（不包含明文或末尾字符）。请仅从一次性的创建或轮换响应中获取签名密钥，切勿记录、缓存或复制到剪贴板。",
      registeringTitle: "Webhook 管理 API",
    },
  },
};
