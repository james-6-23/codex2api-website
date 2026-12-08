import type { Language } from "./routes";

export interface TranslationSchema {
  common: {
    loading: string;
    copied: string;
    copy: string;
    openDemo: string;
    viewGithub: string;
    learnMore: string;
  };
  nav: {
    home: string;
    deploy: string;
    integrate: string;
    docs: string;
    changelog: string;
    liveDemo: string;
  };
  hero: {
    versionBadge: string;
    slogan: string;
    subtitle: string;
    principles: string[];
    deployBtn: string;
    docsBtn: string;
    demoBtn: string;
    stackNote: string;
    stars: string;
    forks: string;
    channelsLabel: string;
    stackBadge: string;
  };
  channels: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      name: string;
      vendor: string;
      accent: string;
      credentials: string;
      protocols: string[];
      description: string;
    }>;
  };
  features: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  bridge: {
    badge: string;
    title: string;
    subtitle: string;
  };
  scheduler: {
    badge: string;
    title: string;
    subtitle: string;
  };
  demo: {
    title: string;
    subtitle: string;
    modeInteractive: string;
    modeScreenshots: string;
    tabs: {
      dashboard: string;
      accounts: string;
      scheduler: string;
      apikeys: string;
    };
    screenshotCaptions: Array<{
      file: string;
      title: string;
      desc: string;
    }>;
    console: {
      online: string;
      nav: {
        dashboard: string;
        accounts: string;
        scheduler: string;
        apikeys: string;
        studio: string;
      };
      dashboard: {
        title: string;
        subtitle: string;
        totalAccounts: string;
        healthyPool: string;
        todayRequests: string;
        avgTtft: string;
        reqTrend: string;
        modelShare: string;
        refresh: string;
        refreshedToast: string;
      };
      accounts: {
        title: string;
        subtitle: string;
        schedulerMode: string;
        allChannels: string;
        testBtn: string;
        addBtn: string;
        testedToast: string;
        modeChangedToast: string;
        colAccount: string;
        colTier: string;
        colScore: string;
        colWindow: string;
        colAction: string;
      };
      scheduler: {
        title: string;
        subtitle: string;
        engineLabel: string;
        tierMatrix: string;
        concurrency: string;
        behavior: string;
        runtimeTitle: string;
        engineChangedToast: string;
      };
      apikeys: {
        title: string;
        subtitle: string;
        createBtn: string;
        createdToast: string;
        copiedToast: string;
        quotaLabel: string;
        weeklyBudget: string;
      };
      studio: {
        title: string;
        subtitle: string;
        promptFilterTitle: string;
        promptFilterDesc: string;
        imageStudioTitle: string;
        imageStudioDesc: string;
        guardEnabled: string;
        toggledToast: string;
      };
    };
  };
  tech: {
    badge: string;
    title: string;
    description: string;
    codeNote: string;
    tabs: Array<{
      id: string;
      label: string;
      filename: string;
    }>;
    features: Array<{
      title: string;
      description: string;
    }>;
  };
  faq: {
    title: string;
    subtitle: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  cta: {
    title: string;
    titleLine2: string;
    subtitle: string;
    deployBtn: string;
    githubBtn: string;
    demoBtn: string;
    communityNote: string;
  };
  footer: {
    tagline: string;
    product: {
      title: string;
      features: string;
      deploy: string;
      integrate: string;
      liveDemo: string;
    };
    resources: {
      title: string;
      docs: string;
      apiRef: string;
      architecture: string;
      changelog: string;
    };
    community: {
      title: string;
      github: string;
      issues: string;
      qqGroup: string;
      telegram: string;
    };
    copyright: string;
    madeWith: string;
  };
  deployPage: {
    title: string;
    subtitle: string;
    latestVersion: string;
    quickTitle: string;
    quickDesc: string;
    sixSteps: string[];
    modesTitle: string;
    modes: Array<{
      id: string;
      name: string;
      badge: string;
      stack: string;
      bind: string;
      bestFor: string;
      commands: string;
      note: string;
    }>;
    firstRunTitle: string;
    firstRunItems: Array<{ label: string; value: string; desc: string }>;
    demoTitle: string;
    demoPasswordLabel: string;
    demoWarning: string;
    demoBtn: string;
    upgradeTitle: string;
    upgradeDesc: string;
  };
  integratePage: {
    badge: string;
    title: string;
    subtitle: string;
    clientsTitle: string;
    endpointsTitle: string;
    endpointsSubtitle: string;
    portalsTitle: string;
    portalsSubtitle: string;
    portals: Array<{ path: string; title: string; desc: string }>;
    colEndpoint: string;
    colProtocol: string;
  };
  docsPage: {
    searchTrigger: string;
    searchPlaceholder: string;
    searchEmpty: string;
    onThisPage: string;
    editOnGithub: string;
    previous: string;
    next: string;
    openMenu: string;
    categories: {
      gettingStarted: string;
      operations: string;
      channels: string;
      reference: string;
    };
  };
  changelogPage: {
    title: string;
    versions: string;
    inVersion: string;
    betaRelease: string;
    error: string;
    errorDesc: string;
    openVersions: string;
    closeVersions: string;
    totalReleases: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  zh: {
    common: {
      loading: "加载中...",
      copied: "已复制",
      copy: "复制",
      openDemo: "在线 Demo",
      viewGithub: "GitHub 仓库",
      learnMore: "了解更多",
    },
    nav: {
      home: "首页",
      deploy: "快速部署",
      integrate: "接入指南",
      docs: "文档",
      changelog: "更新日志",
      liveDemo: "在线 Demo",
    },
    hero: {
      versionBadge: "已发布",
      slogan: "多渠道 AI 账号池\u200B与生产级统一网关",
      subtitle:
        "基于 Go + 嵌入式 React 19 控制台，将 Codex、Claude、Grok、Antigravity、Kiro 与 OpenCode 统一收敛为可观测、可调度的 OpenAI / Anthropic 兼容网关。",
      principles: [
        "Go 1.26 + 嵌入式 React SPA",
        "6 大上游渠道统一路由",
        "健康度感知智能调度",
        "PostgreSQL + Redis / 单容器 SQLite",
      ],
      deployBtn: "快速部署",
      docsBtn: "阅读文档",
      demoBtn: "在线 Demo",
      stackNote: "支持 Docker Compose · PostgreSQL 18 + Redis 7 · 单容器 SQLite + 内存缓存 · Render 云端部署",
      stars: "GitHub Stars",
      forks: "Forks",
      channelsLabel: "支持上游渠道",
      stackBadge: "Go + React 19 驱动",
    },
    channels: {
      badge: "MULTI-CHANNEL HUB",
      title: "6 大上游渠道，\u200B一套网关统一纳管",
      subtitle: "将不同上游抽象为独立渠道，统一共享路由、API Key 权限、计费统计、代理池与全链路监控",
      items: [
        {
          id: "codex",
          name: "Codex (OpenAI)",
          vendor: "OpenAI",
          accent: "#2563eb",
          credentials: "Refresh Token (OAuth PKCE) · AT-only · Responses 中转",
          protocols: ["/v1/responses (HTTP & WS)", "/v1/chat/completions", "/v1/messages 桥接", "/v1/images/*"],
          description: "原生支持 Responses HTTP/WebSocket、上下文压缩、生图及 Codex 客户端清单下发。",
        },
        {
          id: "claude",
          name: "Claude (Anthropic)",
          vendor: "Anthropic",
          accent: "#d97706",
          credentials: "OAuth · Setup Token · API Key + Base URL",
          protocols: ["原生 /v1/messages 透传", "协议转换回退", "订阅用量采样"],
          description: "原生 Claude Messages 高保真透传，兼容自动模式分类器与协议桥接回退。",
        },
        {
          id: "grok",
          name: "Grok (xAI)",
          vendor: "xAI",
          accent: "#94a3b8",
          credentials: "Grok 账号凭据池",
          protocols: ["Chat / Responses", "Grok Imagine 生图", "/v1/videos/* 异步生视频"],
          description: "覆盖对话、Grok Imagine 生图以及异步视频生成、编辑与延展（支持 Range 下载）。",
        },
        {
          id: "antigravity",
          name: "Antigravity (Google)",
          vendor: "Google",
          accent: "#0891b2",
          credentials: "浏览器 / 导入 OAuth (v1internal) · 可选实验性 API Key",
          protocols: ["Gemini / Cloud Code 适配", "429 额度快速切换", "脱敏诊断与能力探测"],
          description: "内置 Cloud Code 协议适配、JSON/ZIP 导入导出与结构化 429 故障秒级切换。",
        },
        {
          id: "kiro",
          name: "Kiro",
          vendor: "AWS / Social",
          accent: "#7c3aed",
          credentials: "Google/GitHub OAuth · AWS Builder ID · IAM · API Key",
          protocols: ["原生 /v1/messages", "/v1/responses 桥接", "自定义工具 & 联网搜索"],
          description: "高性能 Go 移植实现，完整支持多形态登录、额度目录同步与专用协议桥接。",
        },
        {
          id: "opencode",
          name: "OpenCode",
          vendor: "OpenCode",
          accent: "#059669",
          credentials: "OpenCode Go / Zen 渠道账号",
          protocols: ["上游模型目录拉取", "单账号模型精选", "用量与连通性检测"],
          description: "支持按账号粒度搜索并勾选可服务模型，自动同步上游目录并精准路由。",
        },
      ],
    },
    features: {
      title: "核心能力亮点",
      subtitle: "不止是薄转发代理——为长期稳定运行的 AI 账号池提供从接入、调度到风控观测的完整闭环",
      items: [
        {
          title: "统一兼容协议网关",
          description:
            "一套服务覆盖 OpenAI Chat Completions、Responses（HTTP & WebSocket）、Images、Videos 与 Anthropic Messages，并兼容无 /v1 前缀路径与原生转发。",
        },
        {
          title: "多渠道账号池管理",
          description:
            "统一纳管 Codex、Claude、Grok、Antigravity、Kiro 与 OpenCode 凭据，内置 OAuth PKCE / 设备码登录、批量导入导出与后台自动续期保活。",
        },
        {
          title: "健康感知智能调度",
          description:
            "综合严格优先级、健康层级（healthy / warm / risky / banned）、衰减评分、动态并发与冷却恢复；支持 round_robin、remaining_quota、fill_first 模式与 indexed 分层引擎。",
        },
        {
          title: "嵌入式控制台与独立门户",
          description:
            "内置 React 19 + Vite 8 控制台，覆盖账号、密钥、代理池、生图工作台、Prompt 审核与运维看板；额外提供 /image-studio、/key-usage、/account-portal 非管理门户。",
        },
        {
          title: "计费、预算与降智巡检",
          description:
            "对齐 5h/7d 重置边界的真实 USD 费用追踪、API Key 周期额度与模型周次数预算、自动化降智检测与处置，以及交互式 SVG/HTML 质量对比测试。",
        },
        {
          title: "双形态灵活部署",
          description:
            "提供生产级 PostgreSQL 18 + Redis 7 标准栈与零外部依赖的单容器 SQLite + 内存缓存模式，配合 6 步一键交互脚本 deploy.sh 快速上线。",
        },
      ],
    },
    bridge: {
      badge: "PROTOCOL BRIDGE · ZERO REACT",
      title: "全协议实时桥接转换器",
      subtitle: "零 React 纯原生交互体验：切换 4 种主流协议，查看网关归一化步骤、路由目标与模拟 SSE / 4K 异步流式输出。",
    },
    scheduler: {
      badge: "HEALTH SCHEDULER · AUTH.STORE",
      title: "auth.Store 健康调度沙盒",
      subtitle: "调节上游错误率与并发压力或模拟 429/5xx 突发故障，实时验证四级配额收缩、指数恢复曲线与 indexed O(1) 分桶耗时。",
    },
    demo: {
      title: "交互式管理台预览",
      subtitle: "直接点击下方嵌入式管理台体验核心工作流，或切换查看真实管理后台截图",
      modeInteractive: "交互式体验",
      modeScreenshots: "真实界面截图",
      tabs: {
        dashboard: "仪表盘概览",
        accounts: "多渠道账号池",
        scheduler: "健康调度与运维",
        apikeys: "API 密钥与计费",
      },
      screenshotCaptions: [
        { file: "dashboard.png", title: "系统仪表盘", desc: "账号可用率、总请求、Token 消耗与实时延迟总览" },
        { file: "accounts.png", title: "多渠道账号管理", desc: "健康层级视图、限流冷却倒计时、5h/7d 用量与批量维护" },
        { file: "dashboard-trends.png", title: "请求与延迟趋势", desc: "按时间窗口聚合的流量波动与耗时分布图表" },
        { file: "image-studio.png", title: "Image Studio 生图工作台", desc: "文生图、图生图、参考图与模板管理" },
        { file: "prompt-filter.png", title: "Prompt 安全检查", desc: "敏感词与规则审计、命中记录与脱敏保护" },
        { file: "operations.png", title: "系统运维监控", desc: "调度状态、上下文缓存指标与 Go 运行时健康度" },
        { file: "usage.png", title: "使用统计与计费", desc: "逐请求日志、模型排行与窗口费用明细" },
        { file: "api-reference.png", title: "内置接入文档与 API 参考", desc: "开箱即用的客户端接入代码与端点说明" },
      ],
      console: {
        online: "网关在线",
        nav: {
          dashboard: "仪表盘",
          accounts: "账号池管理",
          scheduler: "调度与运维",
          apikeys: "API 密钥",
          studio: "生图与安全",
        },
        dashboard: {
          title: "运行仪表盘",
          subtitle: "多渠道网关实时流量与健康指标",
          totalAccounts: "纳管总账号",
          healthyPool: "健康可调度",
          todayRequests: "今日请求数",
          avgTtft: "平均首字延迟",
          reqTrend: "请求量与成功趋势",
          modelShare: "热门模型占比",
          refresh: "刷新数据",
          refreshedToast: "已同步最新网关指标与账号池快照",
        },
        accounts: {
          title: "多渠道账号池",
          subtitle: "点击渠道筛选或切换调度策略，体验账号健康评分与窗口计费",
          schedulerMode: "调度模式",
          allChannels: "全部渠道",
          testBtn: "探活",
          addBtn: "OAuth 导入",
          testedToast: "账号连通性探活通过 · 延迟 {ms}ms · 健康分保持 {score}",
          modeChangedToast: "调度模式已热更新为 {mode}",
          colAccount: "账号 / 渠道",
          colTier: "健康层级",
          colScore: "评分 / 并发",
          colWindow: "5h / 7d 窗口用量",
          colAction: "操作",
        },
        scheduler: {
          title: "健康调度与运维看板",
          subtitle: "分层并发控制、事件驱动等待与 Go 运行时守护指标",
          engineLabel: "调度引擎",
          tierMatrix: "健康层级并发矩阵",
          concurrency: "有效并发上限",
          behavior: "调度策略",
          runtimeTitle: "Go 运行时与缓存守护",
          engineChangedToast: "调度引擎已切换为 {engine} 模式",
        },
        apikeys: {
          title: "API 密钥与额度预算",
          subtitle: "按渠道、模型与周窗口控制下游访问权限与消费上限",
          createBtn: "新建 API Key",
          createdToast: "已生成演示密钥 sk-c2a-live-9f4e...（支持渠道与模型白名单）",
          copiedToast: "已复制 API Key 到剪贴板",
          quotaLabel: "周期 USD 额度",
          weeklyBudget: "周模型次数预算",
        },
        studio: {
          title: "Image Studio & Prompt 安全防护",
          subtitle: "同步/异步生图流水线与实时 Prompt 审核规则开关",
          promptFilterTitle: "Prompt 安全审核规则",
          promptFilterDesc: "请求到达上游前拦截敏感内容并记录审计日志",
          imageStudioTitle: "Image Studio 2K / 4K 工作台",
          imageStudioDesc: "支持 gpt-image-1.5 与 grok-imagine 文生图 / 图生图，独立门户 /image-studio 可供团队成员直接使用",
          guardEnabled: "拦截保护已开启",
          toggledToast: "安全规则「{name}」已{state}",
        },
      },
    },
    tech: {
      badge: "架构与接入原则",
      title: "一个 Base URL，接管全部客户端",
      description:
        "无论团队使用 Codex CLI、Claude Code、OpenAI SDK 还是自研 Agent，只需将 Base URL 指向 Codex2API 并填入后台签发的 API Key，即可自动获得多账号健康调度、限流切换、协议桥接与全链路审计。",
      codeNote: "所有 /v1/* 公共端点同时提供无前缀兼容路径，并支持通过 X-Codex2API-Affinity-Key 实现多终端会话粘性。",
      tabs: [
        { id: "deploy", label: "一键部署", filename: "terminal — deploy.sh" },
        { id: "codex", label: "Codex CLI", filename: "~/.codex/config.toml" },
        { id: "claude", label: "Claude Code", filename: "~/.claude/settings.json" },
        { id: "sdk", label: "OpenAI SDK", filename: "client.py" },
      ],
      features: [
        {
          title: "分层健康度调度内核（auth.Store）",
          description:
            "基于优先级、healthy/warm/risky/banned 四级健康度与衰减错误评分动态收缩并发；indexed 引擎通过内存分桶与事件驱动等待显著降低大号池扫描开销。",
        },
        {
          title: "高保真协议桥接与 WebSocket 支持",
          description:
            "完整支持 OpenAI Chat Completions、Responses（HTTP SSE 与原生 WebSocket）、Anthropic Messages 互转，以及 Images/Videos 异步任务队列。",
        },
        {
          title: "默认闭环的纵深安全模型",
          description:
            "对外 /v1/* 默认强制 API Key 鉴权；管理后台支持环境变量密钥与首次启动一次性引导令牌；内置 Prompt 过滤、日志脱敏与防密钥外泄重定向检查。",
        },
        {
          title: "生产集群与轻量单容器双轨",
          description:
            "大型环境使用 PostgreSQL 18 + Redis 7 支撑高并发与持久化；个人与内网节点可切换单容器 SQLite + 内存缓存，零外部依赖 30 秒启动。",
        },
      ],
    },
    faq: {
      title: "常见问题",
      subtitle: "部署架构、客户端接入与安全机制速查",
      items: [
        {
          question: "PostgreSQL + Redis 标准版和 SQLite 单容器版该如何选择？",
          answer:
            "多用户、大号池或需要高并发与长期日志分析的生产环境推荐使用标准版（docker-compose.yml，PostgreSQL 18 + Redis 7）；个人使用、小团队或资源受限的 VPS 推荐轻量单容器版（docker-compose.sqlite.yml，SQLite + 内存缓存），默认绑定 127.0.0.1 保障安全。",
        },
        {
          question: "支持哪些客户端和 SDK 直接接入？",
          answer:
            "开箱兼容 Codex CLI、Claude Code、OpenAI 官方 Python/Node SDK、Anthropic SDK 以及任何支持自定义 Base URL 的 AI 编程助手或聊天客户端。同时提供 /v1/* 与无前缀路由。",
        },
        {
          question: "账号触发 429 限流或异常时调度器如何处理？",
          answer:
            "调度器会实时扣减账号健康分并依据上游重置提示进入冷却或降级至 warm / risky 层级，自动将请求无感故障转移至其他健康账号；恢复探测通过后自动回升并发上限。",
        },
        {
          question: "首次启动管理后台如何获取登录密码？",
          answer:
            "若在 .env 中设置了 ADMIN_SECRET，直接使用该密钥登录 /admin/；若未配置，首次访问会进入初始化向导，输入启动日志中打印的一次性 bootstrap token 即可完成管理员密钥设置。",
        },
        {
          question: "多个终端共享同一个 API Key 时如何保持会话亲和？",
          answer:
            "下游客户端在请求头传入 X-Codex2API-Affinity-Key（例如稳定的用户 ID 或会话 ID），网关仅在本地做哈希粘性路由，绝不将该请求头转发给上游供应商。",
        },
        {
          question: "什么是独立用户门户（/image-studio、/key-usage、/account-portal）？",
          answer:
            "除了管理员使用的 /admin/ 控制台外，Codex2API 还为普通团队成员提供了仅凭 API Key 即可访问的独立门户：可自助使用生图工作台、查看自身额度与重置时间、或向号池提交共享账号。",
        },
        {
          question: "Docker 部署后如何安全升级到最新版本？",
          answer:
            "建议先通过 pg_dump 或备份 /data 目录做好快照，再执行 git pull && docker compose pull && docker compose up -d 滚动更新。切勿在常规升级时加 -v 参数，以保留持久化数据卷。",
        },
        {
          question: "在线 Demo 可以上传我自己的账号 Token 吗？",
          answer:
            "绝对不要！在线 Demo 仅用于预览管理台界面与交互流程，密码公开为 codex2api，请勿在 Demo 环境中上传任何真实的 Refresh Token、Access Token 或 API Key。",
        },
      ],
    },
    cta: {
      title: "将多渠道 AI 账号池",
      titleLine2: "升级为生产级统一网关",
      subtitle: "MIT 开源协议，一条命令即可在你的服务器上启动完整的 Go 网关与嵌入式管理台",
      deployBtn: "立即部署",
      githubBtn: "访问 GitHub",
      demoBtn: "体验在线 Demo",
      communityNote: "QQ 交流群：816739842 · Telegram 群组 · MIT License",
    },
    footer: {
      tagline: "基于 Go 与嵌入式 React 构建的多渠道 AI 账号池与生产级 OpenAI / Anthropic 统一网关。",
      product: {
        title: "产品",
        features: "核心能力",
        deploy: "快速部署",
        integrate: "客户端接入",
        liveDemo: "在线 Demo",
      },
      resources: {
        title: "文档与资源",
        docs: "文档中心",
        apiRef: "API 参考",
        architecture: "架构与调度",
        changelog: "更新日志",
      },
      community: {
        title: "社区与开源",
        github: "GitHub 仓库",
        issues: "问题反馈",
        qqGroup: "QQ 交流群 (816739842)",
        telegram: "Telegram 群组",
      },
      copyright: "© {year} Codex2API. 基于 MIT 协议开源。",
      madeWith: "Built with Go 1.26, Gin & React 19",
    },
    deployPage: {
      title: "快速部署 Codex2API",
      subtitle: "一行命令启动 6 步交互式向导，或根据你的基础设施选择 PostgreSQL + Redis / 单容器 SQLite 方案",
      latestVersion: "当前最新版本",
      quickTitle: "方式一：一键交互部署脚本（推荐）",
      quickDesc: "deploy.sh 自动完成环境检查、.env 生成与容器拉起；重跑脚本会自动继承现有配置作为默认值。",
      sixSteps: ["1. 确认监听端口", "2. 选择监听地址 (127.0.0.1 / 0.0.0.0)", "3. 选择数据库形态 (PG+Redis / SQLite)", "4. 设置管理员密钥与密码", "5. 选择官方镜像或本地构建", "6. 确认配置并启动服务"],
      modesTitle: "方式二：按部署形态选择",
      modes: [
        {
          id: "pg",
          name: "PostgreSQL + Redis（标准镜像版）",
          badge: "生产推荐",
          stack: "PostgreSQL 18 + Redis 7 + Codex2API",
          bind: "0.0.0.0:8080",
          bestFor: "生产环境、多用户团队与大号池高并发场景",
          commands: `git clone https://github.com/james-6-23/codex2api.git
cd codex2api
cp .env.example .env
# 编辑 .env 设置数据库密码与 ADMIN_SECRET
docker compose pull && docker compose up -d
docker compose logs -f codex2api`,
          note: "使用 docker-compose.yml，支持持久化数据卷与无停机滚动更新。",
        },
        {
          id: "sqlite",
          name: "SQLite + 内存缓存（单容器版）",
          badge: "轻量零依赖",
          stack: "单容器（SQLite + In-Memory Cache）",
          bind: "127.0.0.1:8080",
          bestFor: "个人自用、单机轻量部署、置于 Nginx / Caddy 之后",
          commands: `git clone https://github.com/james-6-23/codex2api.git
cd codex2api
cp .env.sqlite.example .env
docker compose -f docker-compose.sqlite.yml pull
docker compose -f docker-compose.sqlite.yml up -d
docker compose -f docker-compose.sqlite.yml logs -f codex2api`,
          note: "默认仅绑定 127.0.0.1；如需公网直连请在 .env 中设置 BIND_HOST=0.0.0.0。所有数据持久化在 /data 目录。",
        },
        {
          id: "source",
          name: "本地源码编译运行",
          badge: "二次开发",
          stack: "Go 1.26.11+ & Node.js 22.12+",
          bind: "localhost:8080",
          bestFor: "本地调试、功能贡献与自定义二进制打包",
          commands: `git clone https://github.com/james-6-23/codex2api.git
cd codex2api
cp .env.example .env
cd frontend && npm ci && npm run build && cd ..
go run .`,
          note: "前端构建产物通过 go:embed 嵌入单一二进制；前端热更新开发可运行 cd frontend && npm run dev。",
        },
      ],
      firstRunTitle: "启动后访问入口",
      firstRunItems: [
        { label: "管理控制台", value: "http://localhost:8080/admin/", desc: "输入 ADMIN_SECRET 或首次启动日志中的 bootstrap token 登录" },
        { label: "健康检查端点", value: "http://localhost:8080/health", desc: "用于反向代理、Docker Healthcheck 与外部探活监控" },
        { label: "独立用户门户", value: "/image-studio · /key-usage · /account-portal", desc: "普通成员凭 API Key 即可使用生图、查额度与账号提交" },
      ],
      demoTitle: "先体验再部署？试试在线 Demo",
      demoPasswordLabel: "Demo 登录密码",
      demoWarning: "安全提示：在线 Demo 仅用于体验界面与流程，严禁上传任何真实的 Refresh Token、Access Token 或 API Key。",
      demoBtn: "打开在线 Demo",
      upgradeTitle: "平滑升级与备份建议",
      upgradeDesc: "升级前建议先备份数据库（docker exec codex2api-postgres pg_dump -U codex2api codex2api > backup.sql），随后执行 git pull && docker compose pull && docker compose up -d。",
    },
    integratePage: {
      badge: "UNIFIED PROTOCOL GATEWAY",
      title: "客户端接入与公共 API 速查",
      subtitle: "一次配置 Base URL 与 API Key，即可在 Codex CLI、Claude Code、OpenAI / Anthropic SDK 及媒体任务中无缝调用全部渠道",
      clientsTitle: "主流客户端接入示例",
      endpointsTitle: "公共 API 端点一览",
      endpointsSubtitle: "所有端点均同时支持 /v1/* 与无前缀兼容路径，并额外提供 /backend-api/codex/* 原生转发",
      portalsTitle: "内置非管理独立门户",
      portalsSubtitle: "无需暴露管理员权限，让团队成员凭自己的 API Key 自助完成生图、用量查询与凭据提交",
      portals: [
        { path: "/image-studio", title: "独立生图工作台", desc: "支持文生图、图生图、参考图与模板管理，直接消耗用户自己的 API Key 额度。" },
        { path: "/key-usage", title: "自助额度与日志查询", desc: "实时查看 API Key 周期消耗、剩余 USD 预算、168 小时重置时间与请求统计。" },
        { path: "/account-portal", title: "自助账号提交门户", desc: "面向协作团队或社区成员开放凭据自助提交与状态校验，无需进入管理后台。" },
      ],
      colEndpoint: "端点路径",
      colProtocol: "协议与核心能力",
    },
    docsPage: {
      searchTrigger: "搜索文档...",
      searchPlaceholder: "搜索指南、配置项、API 或渠道文档...",
      searchEmpty: "未找到匹配的文档",
      onThisPage: "本页目录",
      editOnGithub: "在 GitHub 上编辑此页",
      previous: "上一篇",
      next: "下一篇",
      openMenu: "文档目录",
      categories: {
        gettingStarted: "快速上手",
        operations: "配置与运维",
        channels: "渠道与协议专题",
        reference: "架构与贡献",
      },
    },
    changelogPage: {
      title: "更新日志",
      versions: "版本历史",
      inVersion: "v{version} 目录",
      betaRelease: "预发布版本",
      error: "加载更新日志失败",
      errorDesc: "无法读取该版本的发布说明，请稍后重试或前往 GitHub Releases 查看。",
      openVersions: "查看版本列表",
      closeVersions: "关闭版本列表",
      totalReleases: "共 {count} 个版本",
    },
  },
  en: {
    common: {
      loading: "Loading...",
      copied: "Copied",
      copy: "Copy",
      openDemo: "Live Demo",
      viewGithub: "GitHub Repo",
      learnMore: "Learn more",
    },
    nav: {
      home: "Home",
      deploy: "Deploy",
      integrate: "Integrate",
      docs: "Docs",
      changelog: "Changelog",
      liveDemo: "Live Demo",
    },
    hero: {
      versionBadge: "Released",
      slogan: "Production-Ready Multi-Channel AI Gateway",
      subtitle:
        "Turn Codex, Claude, Grok, Antigravity, Kiro, and OpenCode account pools into an observable, health-scheduled OpenAI & Anthropic gateway with an embedded React 19 admin console.",
      principles: [
        "Go 1.26 + Embedded React SPA",
        "6 Upstream Channels Unified",
        "Health-Aware Smart Scheduler",
        "PostgreSQL + Redis / Single-Container SQLite",
      ],
      deployBtn: "Deploy Now",
      docsBtn: "Read Docs",
      demoBtn: "Live Demo",
      stackNote: "Docker Compose · PostgreSQL 18 + Redis 7 · Single-container SQLite + Memory · Render Cloud",
      stars: "GitHub Stars",
      forks: "Forks",
      channelsLabel: "Upstream Channels",
      stackBadge: "Powered by Go + React 19",
    },
    channels: {
      badge: "MULTI-CHANNEL HUB",
      title: "6 Upstream Channels, One Observable Gateway",
      subtitle:
        "Organize diverse providers into dedicated channels sharing unified routing, API key policies, windowed billing, proxy pools, and telemetry",
      items: [
        {
          id: "codex",
          name: "Codex (OpenAI)",
          vendor: "OpenAI",
          accent: "#2563eb",
          credentials: "Refresh Token (OAuth PKCE) · AT-only · Responses Relay",
          protocols: ["/v1/responses (HTTP & WS)", "/v1/chat/completions", "/v1/messages Bridge", "/v1/images/*"],
          description: "Native HTTP & WebSocket Responses, context compaction, image generation, and Codex client manifests.",
        },
        {
          id: "claude",
          name: "Claude (Anthropic)",
          vendor: "Anthropic",
          accent: "#d97706",
          credentials: "OAuth · Setup Token · API Key + Base URL",
          protocols: ["Native /v1/messages", "Protocol Bridge Fallback", "Subscription Usage Sampling"],
          description: "High-fidelity native Anthropic Messages passthrough with auto-mode classifier and bridge fallback.",
        },
        {
          id: "grok",
          name: "Grok (xAI)",
          vendor: "xAI",
          accent: "#94a3b8",
          credentials: "Grok Account Credentials",
          protocols: ["Chat / Responses", "Grok Imagine Images", "/v1/videos/* Async Video"],
          description: "Conversational routing plus Grok Imagine image generation and async video generation, edits, and extensions.",
        },
        {
          id: "antigravity",
          name: "Antigravity (Google)",
          vendor: "Google",
          accent: "#0891b2",
          credentials: "Browser / Imported OAuth (v1internal) · Optional Experimental API Key",
          protocols: ["Gemini / Cloud Code Adapter", "Instant 429 Quota Failover", "Sanitized Capability Probing"],
          description: "Cloud Code protocol adapter with JSON/ZIP export, sanitized diagnostics, and instant 429 quota failover.",
        },
        {
          id: "kiro",
          name: "Kiro",
          vendor: "AWS / Social",
          accent: "#7c3aed",
          credentials: "Google/GitHub OAuth · AWS Builder ID · IAM · API Key",
          protocols: ["Native /v1/messages", "/v1/responses Bridge", "Custom Tools & Web Search"],
          description: "High-performance Go port with multi-IdP authentication, credit catalog sync, and dedicated protocol bridges.",
        },
        {
          id: "opencode",
          name: "OpenCode",
          vendor: "OpenCode",
          accent: "#059669",
          credentials: "OpenCode Go / Zen Accounts",
          protocols: ["Upstream Catalog Fetch", "Per-Account Model Allowlist", "Usage & Connectivity Tests"],
          description: "Fetch and search upstream model catalogs per account, pin served models, and monitor live usage.",
        },
      ],
    },
    features: {
      title: "Built for Long-Running AI Operations",
      subtitle: "Far beyond a thin reverse proxy — full lifecycle control from OAuth token health to billing and guardrails",
      items: [
        {
          title: "Unified Protocol Gateway",
          description:
            "Exposes OpenAI Chat Completions, Responses (HTTP & WebSocket), Images, Videos, and Anthropic Messages — plus prefixless routes and native Codex forwarding.",
        },
        {
          title: "Multi-Channel Account Pools",
          description:
            "Manages Codex, Claude, Grok, Antigravity, Kiro, and OpenCode credentials with automated OAuth PKCE / device-code flows, batch import/export, and auto-refresh.",
        },
        {
          title: "Health-Aware Scheduler",
          description:
            "Routes by strict priority, health tier (healthy / warm / risky / banned), decaying score, dynamic concurrency, and cooldown recovery across round_robin, remaining_quota, and fill_first modes.",
        },
        {
          title: "Embedded Studio & User Portals",
          description:
            "Built-in React 19 + Vite 8 dashboard covering accounts, API keys, proxy pools, Image Studio, prompt filtering, and ops — plus standalone portals (/image-studio, /key-usage, /account-portal).",
        },
        {
          title: "Billing, Budgets & Quality Checks",
          description:
            "5h/7d reset-aligned USD cost tracking, weekly model request budgets, automated degradation checks (Intelligence Check), and side-by-side HTML/SVG quality tests.",
        },
        {
          title: "Flexible Deployment Topologies",
          description:
            "Scale with PostgreSQL 18 + Redis 7 in production or deploy a zero-dependency single-container SQLite + Memory node in seconds via deploy.sh.",
        },
      ],
    },
    bridge: {
      badge: "PROTOCOL BRIDGE · ZERO REACT",
      title: "Live Protocol Bridge Playground",
      subtitle:
        "Zero-React interactive translator: switch across 4 protocols to inspect normalized bridge steps, affinity routing, and simulated SSE / 4K job streams.",
    },
    scheduler: {
      badge: "HEALTH SCHEDULER · AUTH.STORE",
      title: "auth.Store Health Scheduler Sandbox",
      subtitle:
        "Dial upstream error rate and concurrency pressure or inject a 429/5xx burst to observe 4-tier quota contraction, recovery curves, and indexed O(1) bucket lookups.",
    },
    demo: {
      title: "Interactive Admin Console Preview",
      subtitle: "Click directly inside the live mock console below, or toggle to inspect real production screenshots",
      modeInteractive: "Interactive Console",
      modeScreenshots: "Real Screenshots",
      tabs: {
        dashboard: "Dashboard",
        accounts: "Account Pools",
        scheduler: "Scheduler & Ops",
        apikeys: "API Keys & Quotas",
      },
      screenshotCaptions: [
        { file: "dashboard.png", title: "Dashboard Overview", desc: "Real-time pool health, total requests, tokens, and latency KPIs" },
        { file: "accounts.png", title: "Multi-Channel Accounts", desc: "Health tiers, cooldown timers, 5h/7d usage windows, and batch actions" },
        { file: "dashboard-trends.png", title: "Traffic & Latency Trends", desc: "Aggregated request volume and response latency time-series charts" },
        { file: "image-studio.png", title: "Image Studio", desc: "Text-to-image, image-to-image, reference controls, and prompt templates" },
        { file: "prompt-filter.png", title: "Prompt Filter & Audit", desc: "Guardrail rules, hit logs, and request sanitization" },
        { file: "operations.png", title: "Operations & Monitoring", desc: "Scheduler board, context cache metrics, and Go runtime health" },
        { file: "usage.png", title: "Usage Analytics", desc: "Per-request logs, model leaderboards, and cost breakdowns" },
        { file: "api-reference.png", title: "Built-in Docs & API Reference", desc: "Copy-ready client snippets and interactive endpoint docs" },
      ],
      console: {
        online: "Gateway Online",
        nav: {
          dashboard: "Dashboard",
          accounts: "Accounts",
          scheduler: "Scheduler & Ops",
          apikeys: "API Keys",
          studio: "Studio & Guard",
        },
        dashboard: {
          title: "Gateway Dashboard",
          subtitle: "Real-time multi-channel throughput and pool availability",
          totalAccounts: "Total Accounts",
          healthyPool: "Healthy Pool",
          todayRequests: "Requests Today",
          avgTtft: "Avg TTFT",
          reqTrend: "Request Volume & Success Rate",
          modelShare: "Top Models Share",
          refresh: "Refresh",
          refreshedToast: "Synced latest gateway metrics and account pool snapshot",
        },
        accounts: {
          title: "Multi-Channel Account Pool",
          subtitle: "Filter by channel or switch scheduler mode to inspect health tiers & 5h/7d USD windows",
          schedulerMode: "Scheduler Mode",
          allChannels: "All Channels",
          testBtn: "Probe",
          addBtn: "OAuth Import",
          testedToast: "Connectivity probe passed · {ms}ms · Health score {score}",
          modeChangedToast: "Scheduler mode hot-reloaded to {mode}",
          colAccount: "Account / Channel",
          colTier: "Health Tier",
          colScore: "Score / Conc.",
          colWindow: "5h / 7d Window",
          colAction: "Action",
        },
        scheduler: {
          title: "Health Scheduler & Operations",
          subtitle: "Tiered concurrency caps, event-driven waits, and Go runtime guardrails",
          engineLabel: "Scheduler Engine",
          tierMatrix: "Health Tier Concurrency Matrix",
          concurrency: "Effective Cap",
          behavior: "Routing Behavior",
          runtimeTitle: "Go Runtime & Cache Guards",
          engineChangedToast: "Scheduler engine switched to {engine}",
        },
        apikeys: {
          title: "API Keys & Quota Budgets",
          subtitle: "Channel/model allowlists, 168h rolling USD quotas, and weekly model budgets",
          createBtn: "Create API Key",
          createdToast: "Created demo key sk-c2a-live-9f4e... with channel & model scoping",
          copiedToast: "Copied API Key to clipboard",
          quotaLabel: "Weekly USD Quota",
          weeklyBudget: "Weekly Model Budget",
        },
        studio: {
          title: "Image Studio & Prompt Guardrails",
          subtitle: "Sync/async 2K-4K image pipeline and live prompt filtering controls",
          promptFilterTitle: "Prompt Guardrail Rules",
          promptFilterDesc: "Screen prompts before upstream dispatch with full audit trail",
          imageStudioTitle: "Image Studio 2K / 4K Canvas",
          imageStudioDesc: "Supports gpt-image-1.5 and grok-imagine with standalone user portal at /image-studio",
          guardEnabled: "Protection Active",
          toggledToast: 'Guardrail "{name}" {state}',
        },
      },
    },
    tech: {
      badge: "ARCHITECTURE & INTEGRATION",
      title: "One Base URL for Every AI Client",
      description:
        "Point Codex CLI, Claude Code, OpenAI SDK, or any compatible client at Codex2API with a scoped API key. Your team instantly gets health-aware failover, OAuth lifecycle maintenance, protocol bridging, and cost telemetry.",
      codeNote: "Every /v1/* endpoint also accepts prefixless paths and supports X-Codex2API-Affinity-Key for sticky multi-user routing.",
      tabs: [
        { id: "deploy", label: "One-Click Deploy", filename: "terminal — deploy.sh" },
        { id: "codex", label: "Codex CLI", filename: "~/.codex/config.toml" },
        { id: "claude", label: "Claude Code", filename: "~/.claude/settings.json" },
        { id: "sdk", label: "OpenAI SDK", filename: "client.py" },
      ],
      features: [
        {
          title: "Health-Scored Scheduler Core (auth.Store)",
          description:
            "Evaluates strict priority, healthy/warm/risky/banned tiers, and decaying error penalties; the indexed engine uses in-memory buckets and event-driven waits for large pools.",
        },
        {
          title: "High-Fidelity Protocol Bridge & WebSocket",
          description:
            "Native HTTP SSE & WebSocket Responses, Chat Completions, Anthropic Messages passthrough/bridge, and async Image/Video job queues.",
        },
        {
          title: "Closed-by-Default Security Model",
          description:
            "/v1/* rejects unauthenticated calls by default; admin setup supports env secrets or one-time bootstrap tokens; includes prompt filtering, redaction, and origin-pinned migrations.",
        },
        {
          title: "Dual Storage Topologies",
          description:
            "Run PostgreSQL 18 + Redis 7 for production multi-user scale, or switch to a single-container SQLite + Memory node for lightweight self-hosting.",
        },
      ],
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "Deployment topologies, client compatibility, scheduling, and security essentials",
      items: [
        {
          question: "Should I deploy PostgreSQL + Redis or single-container SQLite?",
          answer:
            "Use the standard PostgreSQL 18 + Redis 7 stack (docker-compose.yml) for production teams, large pools, and high throughput. Choose the single-container SQLite + Memory stack (docker-compose.sqlite.yml) for personal or lightweight single-node deployments (binds to 127.0.0.1 by default).",
        },
        {
          question: "Which AI clients and SDKs work out of the box?",
          answer:
            "Codex CLI, Claude Code, official OpenAI Python/TypeScript SDKs, Anthropic SDKs, and any OpenAI- or Anthropic-compatible client work immediately by setting Base URL and an API key created in /admin/api-keys.",
        },
        {
          question: "How does the scheduler handle HTTP 429 rate limits or degraded accounts?",
          answer:
            "The scheduler records error penalties, applies upstream reset hints, degrades accounts from healthy to warm/risky with capped concurrency, and seamlessly fails over to eligible accounts while running low-frequency recovery probes.",
        },
        {
          question: "How do I sign in to the Admin Console on first run?",
          answer:
            "If ADMIN_SECRET is set in .env, use it directly at /admin/. Otherwise, the first-run setup wizard prompts for the one-time bootstrap token printed in container startup logs.",
        },
        {
          question: "How does sticky routing work when multiple users share one API key?",
          answer:
            "Pass X-Codex2API-Affinity-Key with a stable user or conversation ID. Codex2API hashes it locally for session affinity and strips it before forwarding upstream.",
        },
        {
          question: "What are the standalone portals (/image-studio, /key-usage, /account-portal)?",
          answer:
            "They are non-admin portals scoped to a user's own API key — letting teammates generate images, inspect their 168h quota and reset timestamps, or contribute accounts without admin access.",
        },
        {
          question: "How do I upgrade a Docker deployment safely?",
          answer:
            "Back up PostgreSQL or /data first, then run git pull && docker compose pull && docker compose up -d. Avoid passing -v to docker compose down so persistent volumes stay intact.",
        },
        {
          question: "Can I test my real tokens on the Live Demo?",
          answer:
            "Never! The live demo (password: codex2api) is public and strictly for UI preview. Do not upload any real Refresh Tokens, Access Tokens, or API keys.",
        },
      ],
    },
    cta: {
      title: "Turn Multi-Channel AI Pools",
      titleLine2: "Into a Production Gateway",
      subtitle: "MIT open-source. Launch the complete Go gateway and embedded React console on your own server in one command.",
      deployBtn: "Deploy Now",
      githubBtn: "Star on GitHub",
      demoBtn: "Try Live Demo",
      communityNote: "QQ Group: 816739842 · Telegram Community · MIT License",
    },
    footer: {
      tagline: "Observable, health-scheduled multi-channel OpenAI & Anthropic gateway written in Go with an embedded React console.",
      product: {
        title: "Product",
        features: "Highlights",
        deploy: "Quick Deploy",
        integrate: "Client Integration",
        liveDemo: "Live Demo",
      },
      resources: {
        title: "Resources",
        docs: "Documentation",
        apiRef: "API Reference",
        architecture: "Architecture",
        changelog: "Changelog",
      },
      community: {
        title: "Community",
        github: "GitHub Repository",
        issues: "Issues",
        qqGroup: "QQ Group (816739842)",
        telegram: "Telegram Group",
      },
      copyright: "© {year} Codex2API. Released under the MIT License.",
      madeWith: "Built with Go 1.26, Gin & React 19",
    },
    deployPage: {
      title: "Deploy Codex2API",
      subtitle: "Launch via the 6-step interactive script, or choose between PostgreSQL + Redis, single-container SQLite, or local source builds",
      latestVersion: "Latest release",
      quickTitle: "Option 1: One-Click Interactive Script (Recommended)",
      quickDesc: "deploy.sh walks you through 6 steps, generates .env, and starts the stack. Re-running it preserves your existing .env defaults.",
      sixSteps: [
        "1. Confirm HTTP port",
        "2. Pick bind address (127.0.0.1 / 0.0.0.0)",
        "3. Choose database mode (PG+Redis / SQLite)",
        "4. Configure secrets & ADMIN_SECRET",
        "5. Choose prebuilt image or local build",
        "6. Confirm & start stack",
      ],
      modesTitle: "Option 2: Choose Your Deployment Mode",
      modes: [
        {
          id: "pg",
          name: "PostgreSQL + Redis (Prebuilt Image)",
          badge: "Production Recommended",
          stack: "PostgreSQL 18 + Redis 7 + Codex2API",
          bind: "0.0.0.0:8080",
          bestFor: "Production clusters, multi-user servers, and large account pools",
          commands: `git clone https://github.com/james-6-23/codex2api.git
cd codex2api
cp .env.example .env
# Edit .env to set strong passwords and ADMIN_SECRET
docker compose pull && docker compose up -d
docker compose logs -f codex2api`,
          note: "Uses docker-compose.yml with isolated named volumes for seamless rolling upgrades.",
        },
        {
          id: "sqlite",
          name: "SQLite + Memory (Single Container)",
          badge: "Lightweight",
          stack: "Single container (SQLite + In-Memory Cache)",
          bind: "127.0.0.1:8080",
          bestFor: "Single-node setups, personal servers, or behind Nginx / Caddy",
          commands: `git clone https://github.com/james-6-23/codex2api.git
cd codex2api
cp .env.sqlite.example .env
docker compose -f docker-compose.sqlite.yml pull
docker compose -f docker-compose.sqlite.yml up -d
docker compose -f docker-compose.sqlite.yml logs -f codex2api`,
          note: "Binds to 127.0.0.1 by default. Set BIND_HOST=0.0.0.0 in .env for external access. Persists state in /data.",
        },
        {
          id: "source",
          name: "Local Source Build",
          badge: "Development",
          stack: "Go 1.26.11+ & Node.js 22.12+",
          bind: "localhost:8080",
          bestFor: "Local development, customization, and contributing PRs",
          commands: `git clone https://github.com/james-6-23/codex2api.git
cd codex2api
cp .env.example .env
cd frontend && npm ci && npm run build && cd ..
go run .`,
          note: "go:embed bundles frontend/dist into the binary. Use cd frontend && npm run dev for Vite HMR.",
        },
      ],
      firstRunTitle: "First-Run Endpoints",
      firstRunItems: [
        { label: "Admin Console", value: "http://localhost:8080/admin/", desc: "Sign in with ADMIN_SECRET or the one-time startup bootstrap token" },
        { label: "Health Check", value: "http://localhost:8080/health", desc: "Ready for Docker healthchecks, Nginx upstream probes, and uptime alerts" },
        { label: "Standalone Portals", value: "/image-studio · /key-usage · /account-portal", desc: "API-key-scoped portals for end users without exposing admin access" },
      ],
      demoTitle: "Want to preview first? Try the Live Demo",
      demoPasswordLabel: "Demo Password",
      demoWarning: "Warning: The live demo is strictly for previewing UI & workflows. Never upload real Refresh Tokens, Access Tokens, or API keys.",
      demoBtn: "Open Live Demo",
      upgradeTitle: "Safe Upgrade & Backup Runbook",
      upgradeDesc: "Back up PostgreSQL (docker exec codex2api-postgres pg_dump -U codex2api codex2api > backup.sql) before running git pull && docker compose pull && docker compose up -d.",
    },
    integratePage: {
      badge: "UNIFIED PROTOCOL GATEWAY",
      title: "Client Integration & Public API Reference",
      subtitle: "Configure one Base URL and API key to connect Codex CLI, Claude Code, OpenAI / Anthropic SDKs, and media workflows across all 6 channels",
      clientsTitle: "Client Configuration Snippets",
      endpointsTitle: "Public API Endpoints",
      endpointsSubtitle: "All endpoints are exposed under /v1/* as well as prefixless routes, plus /backend-api/codex/* native passthrough",
      portalsTitle: "Standalone Non-Admin Portals",
      portalsSubtitle: "Give teammates scoped self-service access with their own API key — no admin credentials required",
      portals: [
        { path: "/image-studio", title: "Standalone Image Studio", desc: "Text-to-image, image-to-image, reference controls, and prompt templates billed directly to the user's API key." },
        { path: "/key-usage", title: "API Key Usage Portal", desc: "Self-service lookup of weekly USD quota, remaining budget, 168h reset time, and request breakdown." },
        { path: "/account-portal", title: "Account Contribution Portal", desc: "Allow team or community members to submit and validate credentials without entering /admin/." },
      ],
      colEndpoint: "Endpoint",
      colProtocol: "Protocol & Capabilities",
    },
    docsPage: {
      searchTrigger: "Search docs...",
      searchPlaceholder: "Search guides, env vars, APIs, or channel docs...",
      searchEmpty: "No matching documents found",
      onThisPage: "On this page",
      editOnGithub: "Edit this page on GitHub",
      previous: "Previous",
      next: "Next",
      openMenu: "Documentation Menu",
      categories: {
        gettingStarted: "Getting Started",
        operations: "Configuration & Ops",
        channels: "Channels & Protocols",
        reference: "Architecture & Contributing",
      },
    },
    changelogPage: {
      title: "Changelog",
      versions: "Release History",
      inVersion: "In v{version}",
      betaRelease: "Pre-release",
      error: "Failed to load changelog",
      errorDesc: "Unable to fetch release notes for this version. Try again or visit GitHub Releases.",
      openVersions: "Open versions",
      closeVersions: "Close versions",
      totalReleases: "{count} releases",
    },
  },
};
