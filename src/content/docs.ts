import type { Language } from "@/i18n/routes";

export interface DocItem {
  id: string;
  file: string;
  githubPath: string;
  category: "gettingStarted" | "operations" | "channels" | "reference";
  titleZh: string;
  titleEn: string;
  summaryZh: string;
  summaryEn: string;
  hiddenFromSidebar?: boolean;
}

export const DOC_ITEMS: DocItem[] = [
  {
    id: "README",
    file: "README.md",
    githubPath: "docs/README.md",
    category: "gettingStarted",
    titleZh: "文档中心索引",
    titleEn: "Documentation Index",
    summaryZh: "按角色与主题组织的 Codex2API 完整文档导航",
    summaryEn: "Role- and topic-organized index for Codex2API docs",
  },
  {
    id: "USAGE",
    file: "USAGE.md",
    githubPath: "docs/USAGE.md",
    category: "gettingStarted",
    titleZh: "客户端使用指南",
    titleEn: "Usage Guide",
    summaryZh: "Codex CLI、Claude Code、OpenAI SDK 接入、流式与媒体任务",
    summaryEn: "Client onboarding for Codex CLI, Claude Code, SDKs, streaming & media",
  },
  {
    id: "DEPLOYMENT",
    file: "DEPLOYMENT.md",
    githubPath: "docs/DEPLOYMENT.md",
    category: "gettingStarted",
    titleZh: "部署与升级指南",
    titleEn: "Deployment Guide",
    summaryZh: "deploy.sh、Docker Compose、Nginx 反代、Render 与备份恢复",
    summaryEn: "deploy.sh, Docker Compose, Nginx reverse proxy, Render & backups",
  },
  {
    id: "CONFIGURATION",
    file: "CONFIGURATION.md",
    githubPath: "docs/CONFIGURATION.md",
    category: "operations",
    titleZh: "环境配置参考",
    titleEn: "Configuration Reference",
    summaryZh: "全量环境变量、上下文缓存预算、调度引擎与持续重试策略",
    summaryEn: "Environment variables, cache budgets, scheduler & retry tuning",
  },
  {
    id: "TROUBLESHOOTING",
    file: "TROUBLESHOOTING.md",
    githubPath: "docs/TROUBLESHOOTING.md",
    category: "operations",
    titleZh: "故障排查手册",
    titleEn: "Troubleshooting",
    summaryZh: "启动、数据库、账号池、WS 1009、Token 续期与性能排障",
    summaryEn: "Diagnostics, database, account pools, WS 1009 & token refresh recovery",
  },
  {
    id: "INTELLIGENCE_CHECK",
    file: "INTELLIGENCE_CHECK.md",
    githubPath: "docs/INTELLIGENCE_CHECK.md",
    category: "operations",
    titleZh: "降智检测与自动处置",
    titleEn: "Intelligence Check",
    summaryZh: "自动化模型质量巡检、降智评分与账号自动隔离策略",
    summaryEn: "Automated degradation detection and auto-remediation workflows",
  },
  {
    id: "proxy_pool",
    file: "proxy_pool.md",
    githubPath: "docs/proxy_pool.md",
    category: "operations",
    titleZh: "代理池管理与风控",
    titleEn: "Managed Proxy Pool",
    summaryZh: "代理节点池、账号粘性绑定、Resin 出口与健康探测",
    summaryEn: "Proxy pools, sticky bindings, Resin egress & connectivity checks",
  },
  {
    id: "API",
    file: "API.md",
    githubPath: "docs/API.md",
    category: "channels",
    titleZh: "完整 API 参考",
    titleEn: "API Reference",
    summaryZh: "公共 /v1/* 与管理 /api/admin/* 端点规范、参数与错误码",
    summaryEn: "Full public /v1/* and /api/admin/* specifications and error codes",
  },
  {
    id: "RESPONSES_COMPATIBILITY",
    file: "RESPONSES_COMPATIBILITY.md",
    githubPath: "docs/RESPONSES_COMPATIBILITY.md",
    category: "channels",
    titleZh: "Responses 协议兼容",
    titleEn: "Responses Compatibility",
    summaryZh: "OpenAI Responses HTTP / WebSocket 兼容细节与续链机制",
    summaryEn: "OpenAI Responses HTTP & WebSocket compatibility and state chaining",
  },
  {
    id: "ANTIGRAVITY",
    file: "ANTIGRAVITY.md",
    githubPath: "docs/ANTIGRAVITY.md",
    category: "channels",
    titleZh: "Antigravity (Google) 渠道",
    titleEn: "Antigravity Integration",
    summaryZh: "Google OAuth、Cloud Code 适配、导出格式与安全基线",
    summaryEn: "Google OAuth, Cloud Code adapter, exports & security checklist",
  },
  {
    id: "KIRO",
    file: "KIRO.md",
    githubPath: "docs/KIRO.md",
    category: "channels",
    titleZh: "Kiro 渠道接入",
    titleEn: "Kiro Integration",
    summaryZh: "多 IdP 登录、原生 /v1/messages 与协议桥接说明",
    summaryEn: "Multi-IdP sign-in, native Messages & protocol bridge details",
  },
  {
    id: "ARCHITECTURE",
    file: "ARCHITECTURE.md",
    githubPath: "docs/ARCHITECTURE.md",
    category: "reference",
    titleZh: "系统架构与调度算法",
    titleEn: "Architecture & Scheduler",
    summaryZh: "请求链路、auth.Store 调度算法、分层引擎与安全设计",
    summaryEn: "Request pipeline, auth.Store scheduler math, storage & security design",
  },
  {
    id: "CONTRIBUTING",
    file: "CONTRIBUTING.md",
    githubPath: "docs/CONTRIBUTING.md",
    category: "reference",
    titleZh: "参与贡献指南",
    titleEn: "Contributing Guide",
    summaryZh: "Go / React 本地开发环境、代码规范、测试与 PR 流程",
    summaryEn: "Local Go/React setup, style standards, testing & PR checklist",
  },
  // Deep-linked specialty guides referenced from docs/README.md, API.md & CONFIGURATION.md
  {
    id: "CODEX_MULTI_AGENT_V2_COMPAT",
    file: "CODEX_MULTI_AGENT_V2_COMPAT.md",
    githubPath: "docs/CODEX_MULTI_AGENT_V2_COMPAT.md",
    category: "channels",
    titleZh: "Codex Multi-Agent v2 兼容",
    titleEn: "Codex Multi-Agent v2 Compatibility",
    summaryZh: "第三方子 Agent 明文字段兼容开关、风险与灰度回滚",
    summaryEn: "Opt-in compatibility for third-party subagents, rollout & rollback",
    hiddenFromSidebar: true,
  },
  {
    id: "CODEX_OFFICIAL_REQUESTS",
    file: "CODEX_OFFICIAL_REQUESTS.md",
    githubPath: "docs/CODEX_OFFICIAL_REQUESTS.md",
    category: "channels",
    titleZh: "Codex 官方请求行为",
    titleEn: "Codex Official Requests",
    summaryZh: "Codex 上游官方请求格式与透传细节",
    summaryEn: "Codex upstream official request format and passthrough notes",
    hiddenFromSidebar: true,
  },
  {
    id: "CODEX_CLIENT_VERSIONS",
    file: "CODEX_CLIENT_VERSIONS.md",
    githubPath: "docs/CODEX_CLIENT_VERSIONS.md",
    category: "channels",
    titleZh: "Codex 客户端版本策略",
    titleEn: "Codex Client Versions",
    summaryZh: "客户端版本号策略与模型清单兼容规则",
    summaryEn: "Client version compatibility and model manifest rules",
    hiddenFromSidebar: true,
  },
  {
    id: "CODEX_ATTESTATION",
    file: "CODEX_ATTESTATION.md",
    githubPath: "docs/CODEX_ATTESTATION.md",
    category: "channels",
    titleZh: "Codex 证明与认证说明",
    titleEn: "Codex Attestation",
    summaryZh: "Codex 请求认证与证明头配置说明",
    summaryEn: "Codex request attestation and header configuration",
    hiddenFromSidebar: true,
  },
  {
    id: "CODEX_SESSION_IDENTITY",
    file: "CODEX_SESSION_IDENTITY.md",
    githubPath: "docs/CODEX_SESSION_IDENTITY.md",
    category: "channels",
    titleZh: "Codex 会话身份标识",
    titleEn: "Codex Session Identity",
    summaryZh: "会话身份派生与多终端亲和机制说明",
    summaryEn: "Session identity derivation and multi-client affinity",
    hiddenFromSidebar: true,
  },
  {
    id: "IMAGE_JOB_QUEUE",
    file: "IMAGE_JOB_QUEUE.md",
    githubPath: "docs/IMAGE_JOB_QUEUE.md",
    category: "operations",
    titleZh: "异步生图任务队列",
    titleEn: "Async Image Job Queue",
    summaryZh: "生图异步任务调度、状态轮询与并发限制",
    summaryEn: "Async image generation queue, polling & concurrency limits",
    hiddenFromSidebar: true,
  },
  {
    id: "IMAGE_RESULT_STORAGE",
    file: "IMAGE_RESULT_STORAGE.md",
    githubPath: "docs/IMAGE_RESULT_STORAGE.md",
    category: "operations",
    titleZh: "生图结果持久化存储",
    titleEn: "Image Result Storage",
    summaryZh: "图片产物落盘布局、代理下载与访问权限",
    summaryEn: "Generated image persistence layout, proxy download & permissions",
    hiddenFromSidebar: true,
  },
  {
    id: "IMAGE_STORAGE_MAINTENANCE",
    file: "IMAGE_STORAGE_MAINTENANCE.md",
    githubPath: "docs/IMAGE_STORAGE_MAINTENANCE.md",
    category: "operations",
    titleZh: "生图存储维护与清理",
    titleEn: "Image Storage Maintenance",
    summaryZh: "图库容量监控、过期清理与维护操作",
    summaryEn: "Gallery capacity monitoring, retention & cleanup runbook",
    hiddenFromSidebar: true,
  },
  {
    id: "INTELLIGENCE_BACKOFF",
    file: "INTELLIGENCE_BACKOFF.md",
    githubPath: "docs/INTELLIGENCE_BACKOFF.md",
    category: "operations",
    titleZh: "降智退避与恢复策略",
    titleEn: "Intelligence Backoff",
    summaryZh: "模型降智后的退避窗口、探活与自动恢复",
    summaryEn: "Degradation backoff windows, probing & automated recovery",
    hiddenFromSidebar: true,
  },
  {
    id: "RESET_5H_PRIORITY",
    file: "RESET_5H_PRIORITY.md",
    githubPath: "docs/RESET_5H_PRIORITY.md",
    category: "operations",
    titleZh: "5h 重置优先级调度",
    titleEn: "5h Reset Priority Scheduling",
    summaryZh: "基于 5 小时重置边界的账号优先消耗策略",
    summaryEn: "Priority scheduling aligned with 5-hour quota reset boundaries",
    hiddenFromSidebar: true,
  },
  {
    id: "SCHEDULED_5H_ACTIVATION",
    file: "SCHEDULED_5H_ACTIVATION.md",
    githubPath: "docs/SCHEDULED_5H_ACTIVATION.md",
    category: "operations",
    titleZh: "定时 5h 窗口预激活",
    titleEn: "Scheduled 5h Activation",
    summaryZh: "账号 5 小时额度窗口定时预激活机制",
    summaryEn: "Scheduled 5-hour quota window pre-activation mechanism",
    hiddenFromSidebar: true,
  },
  {
    id: "account-version-follow",
    file: "account-version-follow.md",
    githubPath: "docs/account-version-follow.md",
    category: "operations",
    titleZh: "账号版本跟随策略",
    titleEn: "Account Version Follow",
    summaryZh: "账号客户端版本跟随与自动对齐配置",
    summaryEn: "Account client version following and alignment rules",
    hiddenFromSidebar: true,
  },
  {
    id: "background-quiet-hours",
    file: "background-quiet-hours.md",
    githubPath: "docs/background-quiet-hours.md",
    category: "operations",
    titleZh: "后台静默时段配置",
    titleEn: "Background Quiet Hours",
    summaryZh: "控制后台巡检与同步任务在静默时段的行为",
    summaryEn: "Configure quiet hours for background probing & sync jobs",
    hiddenFromSidebar: true,
  },
  {
    id: "newapi-audit-integration",
    file: "newapi-audit-integration.md",
    githubPath: "docs/newapi-audit-integration.md",
    category: "operations",
    titleZh: "NewAPI 审计集成",
    titleEn: "NewAPI Audit Integration",
    summaryZh: "对接 NewAPI 外部审核与审计回调说明",
    summaryEn: "Integration guide for NewAPI external audit callbacks",
    hiddenFromSidebar: true,
  },
  {
    id: "prompt-filter-hardening",
    file: "prompt-filter-hardening.md",
    githubPath: "docs/prompt-filter-hardening.md",
    category: "operations",
    titleZh: "Prompt 过滤安全加固",
    titleEn: "Prompt Filter Hardening",
    summaryZh: "Prompt 规则引擎加固与绕过防护设计",
    summaryEn: "Prompt filter engine hardening and bypass prevention",
    hiddenFromSidebar: true,
  },
  {
    id: "proxy-risk-scoring",
    file: "proxy-risk-scoring.md",
    githubPath: "docs/proxy-risk-scoring.md",
    category: "operations",
    titleZh: "代理池风控评分模型",
    titleEn: "Proxy Risk Scoring",
    summaryZh: "出口代理健康度与风险评分算法说明",
    summaryEn: "Egress proxy health and risk scoring model",
    hiddenFromSidebar: true,
  },
];

export const SIDEBAR_DOC_ITEMS = DOC_ITEMS.filter((d) => !d.hiddenFromSidebar);

const docCache = new Map<string, string>();

export function getDocTitle(item: DocItem, lang: Language) {
  return lang === "zh" ? item.titleZh : item.titleEn;
}

export function getDocSummary(item: DocItem, lang: Language) {
  return lang === "zh" ? item.summaryZh : item.summaryEn;
}

export async function fetchDocMarkdown(docId: string): Promise<string> {
  const item = DOC_ITEMS.find((d) => d.id === docId) ?? DOC_ITEMS[0];
  const cached = docCache.get(item.id);
  if (cached) return cached;

  const res = await fetch(`/docs/guides/${item.file}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const text = await res.text();
  docCache.set(item.id, text);
  return text;
}
