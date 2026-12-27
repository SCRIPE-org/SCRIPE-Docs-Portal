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
        "X-Webhook-Timestamp 是以秒为单位的 Unix 时间戳。将时间戳原文、英文句点（.）和收到的原始 JSON 请求体依次拼接。使用签名密钥对拼接结果的 UTF-8 字节计算 HMAC-SHA256。验证 X-Webhook-Signature 是否与前缀 sha256= 加上计算结果的小写十六进制字符串完全一致。验证前请勿解析请求体或调整其格式。",
      retryTitle: "自动重试和退避",
      retryContent:
        "重试次数上限不包含首次投递。MaxRetries 的默认值为 3，因此最多可尝试投递四次。前三次重试前的等待时间依次为 10 秒、60 秒和 5 分钟。此后每次重试前均需等待 30 分钟。重放投递失败的事件前，请先查看投递日志。",
      securityTitle: "HMAC-SHA256 签名安全",
      securityContent:
        "API 密钥和 Webhook 详情页只能显示元数据。Webhook 密钥仅可在获授权的创建或轮换操作的响应中显示一次。切勿通过查询详情来显示密钥。不得将密钥写入 URL、日志、共享缓存、剪贴板或浏览器存储。",
      signatureWarning:
        "在确认详情接口只返回元数据之前，请将响应视为敏感数据。请勿记录、缓存或复制响应。只能通过已获授权的创建或轮换操作获取签名密钥。",
      registeringTitle: "Webhook 管理 API",
    },
  },
};
