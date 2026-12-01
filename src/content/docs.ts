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
];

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
