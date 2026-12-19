/**
 * SCRIPE CRM Product & Architecture Documentation Locales — ZH
 * SCRIPE CRM 系统的中文本地化文档。
 */
export const zh = {
  modules: {
    crm: {
      overview: {
        title: "商业 CRM 与收入引擎",
        description:
          "多租户企业商业运营平台，统一企业客户 360、联系人上下文、线索智能转化、看板式商机推进、2D 工作流工作室、多币种外汇治理与活动时间线。",
        intro:
          "SCRIPE CRM 模块是专为体育组织、场馆运营方和职业俱乐部设计的核心商业运营引擎。它统筹端到端收入全生命周期：从多渠道线索沉淀与去重，到动态 1..N 阶段推进、高无障碍看板、2D 工作流图谱设计、多币种实时外汇评估，以及不可篡改的销售活动时间线追踪。",
        archTitle: "架构基石与系统边界",
        archIntro:
          "基于 .NET 10 清洁架构、AstraFlow CQRS 和 React + Vite MVVM 构建，具备多数据库架构隔离（PostgreSQL 18、SQL Server、Oracle）。遵循 D5/B 核心不变式，模块间严禁物理外键，全部通过逻辑 GUID 与 PartyKernel、Identity 和 WorkManagement 协同交互。",
        featureAccounts: "企业客户 360",
        featureAccountsDesc:
          "全方位商业客户档案，映射至 PartyKernel 组织实体，汇总商机金额与联系人树。",
        featureContacts: "联系人上下文与利益相关方",
        featureContactsDesc:
          "基于角色的联系人画像，关联 PartyKernel 人员实体，标注关键联系人与决策权限。",
        featureLeads: "线索获取与双轨转化",
        featureLeadsDesc:
          "多渠道线索收集，支持 ABM 同事关联、每日速率限制及双轨转化路径（新建租户或商业商机），配备防回退锁定。",
        featureOpportunities: "商机交易全生命周期",
        featureOpportunitiesDesc:
          "严格遵循 PD-1 至 PD-5 不变式、有向图路径跃迁与三值多币种外汇快照引擎。",
        featureKanban: "交互式高可访问性看板",
        featureKanbanDesc:
          "高性能视觉交易看板，完全符合 WCAG 2.1 AA 键盘导航标准，支持列头多币种汇总与乐观回退机制。",
        featurePipeline: "默认销售流程管理",
        featurePipelineDesc:
          "针对动态 1..N 可配置阶段、赢单概率、出口校验规则及有向跃迁完整性的流程治理。",
        featureWorkflowStudio: "主权 2D 工作流工作室",
        featureWorkflowStudioDesc:
          "交互式 2D 图形编辑器，配备 8 端口连接节点、正交 SVG 连线、阶段校验门禁与解耦看板列映射。",
        featureSettings: "双层设置治理与外汇引擎",
        featureSettingsDesc:
          "租户级组织治理结合销售代表个性化偏好，支持多币种实时汇率快照与基准币种统一核算。",
        featureActivities: "销售执行台与活动时间线",
        featureActivitiesDesc:
          "按时间顺序且不可修改的交互日志，无缝向 WorkManagement 派发后续跟进任务。",
        modelTitle: "核心领域聚合根与模型",
        modelIntro:
          "领域模型严守业务不变式，强制 UTC 时间戳精度，采用 Base64 RowVersion 并发令牌与 D4/B 行级安全控制。",
        securityTitle: "五层防御体系、FLS 字段脱敏与 PBAC 权限",
        securityIntro:
          "受控于跨 7 类资源的 32 项细粒度 PBAC 权限、D4/B 行级安全，以及服务器端权威的 FLS 财务字段脱敏。",
        apiTitle: "CRM REST API 控制器目录",
        apiIntro: "遵循 RFC-7807 规范，所有 ASP.NET Core 控制器均返回统一的 Result<T> 信封响应。",
        providersSeedersTitle: "模块提供程序、播种器与工作空间",
        providersSeedersIntro:
          "通过专用提供程序与播种器无缝接入 SCRIPE 平台基础设施，严格保障数据隔离与配额执行。",
        endpointsNote:
          "所有写操作端点均需提供有效 Bearer JWT 令牌、租户上下文解析与 RowVersion 令牌。",
      },
      accounts: {
        title: "企业客户 360",
        description: "统一的企业客户全景视图，无缝链接 PartyKernel 组织实体与财务分析指标。",
        intro: "企业客户代表与租户发生业务往来的法人实体、赞助商及合作俱乐部，杜绝组织数据冗余。",
        conceptTitle: "PartyKernel 集成与通用主体架构",
        conceptIntro: "PartyKernel 作为统一主体身份的事实来源，CRM 则专注管理商业关系与销售管道。",
        modelTitle: "CrmAccountPartyRef 实体与 360 投影",
        modelIntro: "将逻辑主体引用与商业元数据、客户生命周期价值计算和行级所有权授权深度结合。",
        securityTitle: "D4/B 行级安全与 FLS 财务脱敏",
        securityIntro: "销售人员仅能查看分配给本人的客户；未授权人员访问时关键财务数据自动脱敏。",
        apiTitle: "客户 REST 端点与数据契约",
        apiIntro: "提供分页检索、360 详情获取、商业客户创建及所有权变更接口。",
      },
      contacts: {
        title: "联系人上下文与利益相关方",
        description: "利益相关方管理，将 PartyKernel 人员实体映射至商业客户并标注职权职责。",
        intro: "使销售团队能够建立关键决策者、采购代表与商业客户之间的清晰层级关系。",
        conceptTitle: "规范人员引用与沟通上下文",
        conceptIntro:
          "人员身份在 PartyKernel 中保持唯一，商业角色与职权归属则归租户 CRM 本地管理。",
        modelTitle: "CrmContactPartyRef 实体与关联规则",
        modelIntro: "强制每个客户仅有一个主要商业联系人，并在关联前严格验证人员实体的真实性。",
        apiTitle: "联系人 REST 端点与查询接口",
        apiIntro: "提供完整的 CRUD 接口，支持联系人创建、客户归属绑定与多渠道通讯录查询。",
      },
      leads: {
        title: "线索获取、资格确认与双轨转化",
        description: "多渠道潜客采集、智能去重门禁与灵活的双向转化通道。",
        intro: "线索代表销售漏斗顶层的潜在客户，源自公开注册表单、营销活动或直销拜访。",
        intakeTitle: "录入验证、去重规则与每日限额",
        intakeIntro:
          "自动执行企业空间命名冲突检查、邮箱及公司精确去重，并严格遵循每日 1,000 条线索配额。",
        lifecycleTitle: "线索生命周期与状态机",
        lifecycleIntro: "确定性状态演进：新建、跟进中、已确认、已转化或已作废。",
        conversionTitle: "双轨转化路径与可配置商机创建",
        conversionIntro:
          "确认合格的线索可转化为新租户或商业商机。商机生成支持自动或手动配置，并具备防回退安全锁定。",
        apiTitle: "线索 REST 端点与表单采集",
        apiIntro: "涵盖公开无需认证的联系表单端点与受权限保护的管理端点。",
      },
      opportunities: {
        title: "商机生命周期与看板流转",
        description:
          "完整的商业交易流转引擎，包含 5 项不可妥协的流程不变式（PD-1 至 PD-5）与高无障碍看板。",
        intro: "商机是 SCRIPE CRM 的核心创收动力，在可配置的销售阶段中有序流转。",
        invariantsTitle: "5 项不可违背的销售流程不变式（PD-1 至 PD-5）",
        invariantsIntro:
          "PD-1 严格主体身份验证；PD-2 有向图跃迁路径；PD-3 重新开启保留历史阶段；PD-4 严格隔离的关闭状态；PD-5 三值多币种外汇快照引擎。",
        concurrencyTitle: "Base64 RowVersion 并发令牌与服务端 FLS 脱敏",
        concurrencyIntro: "防止多销售代表并发协作时的数据覆盖，对未授权角色自动执行数值脱敏保护。",
        kanbanTitle: "高性能交互式看板架构",
        kanbanIntro:
          "采用 React + Vite 与 @core/ui/* 原语构建，符合 WCAG 2.1 AA 键盘无障碍规范，支持多币种列头汇总。",
        apiTitle: "商机 REST 端点与生命周期指令",
        apiIntro: "提供阶段跃迁、成交/丢单关闭、历史重新开启以及看板分组查询接口。",
      },
      pipeline: {
        title: "租户默认销售流程管理工作室",
        description: "动态 1..N 阶段治理、连续置换排序规则与前置方案可达性检查。",
        intro: "赋予管理员完全控制商业销售流程的能力，同时构筑严密防线以杜绝数据损坏。",
        governanceTitle: "动态 1..N 流程阶段治理与架构",
        governanceIntro:
          "流程完全动态化：租户既可从极简的 2 个阶段起步，亦可搭建多达十余个阶段的集团化销售路径。",
        rulesTitle: "连续置换排序与方案前置审查门禁",
        rulesIntro:
          "阶段重排必须形成严格连续的 1..N 序号序列，且正式方案前必须包含需求调研或方案匹配阶段。",
        apiTitle: "流程配置 REST 端点",
        apiIntro: "用于在 PostgreSQL 中两阶段原子化读取与更新流程定义的接口。",
      },
      workflowStudio: {
        title: "主权 2D 工作流工作室与动态流程引擎",
        description: "交互式 2D 工作流画布、8 端口阶段几何结构、正交 SVG 连线与解耦看板列映射。",
        intro:
          "赋能商业运营团队自由绘制商机流转图谱，支持任意自定义阶段（1..N）、前进跃迁与回退修订路径，并绑定阶段校验门禁。",
        canvasTitle: "2D 图谱架构与 8 端口连线几何学",
        canvasIntro:
          "基于高性能矢量画布构建，每个阶段卡片具备 8 个锚点（每边 2 个），保障正交连线规整无交叉。",
        validatorsTitle: "阶段出口校验门禁与租户自定义字段",
        validatorsIntro:
          "商机跨阶段流转前需通过严苛校验：正向预估金额、截止日期、主体认证、决策人确认及自定义字段要求。",
        boardMappingTitle: "工作流图谱与看板列的解耦架构",
        boardMappingIntro:
          "底层有向状态图与前端看板列完全解耦，支持多个工作流状态合并至同一看板列进行呈现。",
        apiTitle: "工作流工作室 REST 端点",
        apiIntro: "用于持久化画布坐标、校验路径连通性以及保存看板列映射关系的接口。",
      },
      settings: {
        title: "CRM 治理、双层设置体系与外汇引擎",
        description: "双层配置架构，统筹租户组织治理与用户个性化偏好，配备三值多币种外汇快照引擎。",
        intro:
          "CRM 设置引擎采用双层架构：租户治理设置规范全公司商业策略，用户偏好则为销售个人量身定制展示模式。",
        archTitle: "双层配置架构：租户范围 vs 用户偏好",
        archIntro: "清晰划分组织全局管控与个人高效办公，受严密的角色权限体系保护。",
        fxEngineTitle: "三值多币种外汇快照架构",
        fxEngineIntro:
          "每笔交易精准记录三个核心值：原始金额及币种、折算基准币种金额，以及当时 UTC 汇率快照。",
        apiTitle: "设置 REST 端点与数据契约",
        apiIntro: "提供统一的设置查询、租户治理规则更新及个人偏好变更接口。",
      },
      activities: {
        title: "销售执行台与活动时间线",
        description: "不可篡改的销售交互日志，无物理外键向 WorkManagement 派发跟进任务。",
        intro: "为销售代表提供一站式工作台，记录客户联络、会议记要、随笔纪要并委派跟进事项。",
        archTitle: "时间线数据归属与 D5/B 不变式",
        archIntro:
          "CRM 权威掌控交互审计流水；关联的跟进任务通过逻辑 GUID 委托至 WorkManagement 模块。",
        deskTitle: "销售工作台布局与分屏交互体验",
        deskIntro: "响应式双栏界面，左侧呈现客户背景全景，右侧按时间轴展现交互历程。",
        tasksTitle: "WorkManagement 跟进任务委派流程",
        tasksIntro: "无缝将会议待办转化为具备明确截止时间与负责人的正式工单任务。",
        apiTitle: "活动 REST 端点",
        apiIntro: "提供实体时间线查询、交互记录保存与跟进任务委派端点。",
      },
    },
  },
};
