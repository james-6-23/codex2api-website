import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, ExternalLink, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/useLanguage";
import { SiteFooter } from "@/components/site/SiteFooter";
import { MacOsWindowBar } from "@/components/site/MacOsWindowBar";

const CLIENT_GUIDES = [
  {
    id: "codex-cli",
    name: "Codex CLI",
    filename: "~/.codex/config.toml",
    code: `model_provider = "codex2api"
model = "gpt-5.4-codex"

[model_providers.codex2api]
name = "Codex2API"
base_url = "https://your-gateway.example.com/v1"
env_key = "CODEX2API_API_KEY"
wire_api = "responses"`,
  },
  {
    id: "claude-code",
    name: "Claude Code",
    filename: "~/.claude/settings.json",
    code: `{
  "env": {
    "ANTHROPIC_BASE_URL": "https://your-gateway.example.com",
    "ANTHROPIC_AUTH_TOKEN": "sk-c2a-your-api-key",
    "ANTHROPIC_MODEL": "claude-sonnet-4-6"
  }
}`,
  },
  {
    id: "openai-python",
    name: "OpenAI Python SDK",
    filename: "app.py",
    code: `from openai import OpenAI

client = OpenAI(
    base_url="https://your-gateway.example.com/v1",
    api_key="sk-c2a-your-api-key",
    # Optional: local sticky routing without leaking header upstream
    default_headers={"X-Codex2API-Affinity-Key": "user-123"},
)

resp = client.chat.completions.create(
    model="gpt-5.4-codex",
    messages=[{"role": "user", "content": "Explain health-scored scheduling"}],
    stream=True,
)`,
  },
  {
    id: "images-videos",
    name: "Images & Videos API",
    filename: "media.sh",
    code: `# Async 4K image generation job (supports upscale_fit: cover | pad)
curl -X POST https://your-gateway.example.com/v1/images/jobs \\
  -H "Authorization: Bearer sk-c2a-your-api-key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-image-1.5",
    "prompt": "Minimalist glass isometric server rack icon",
    "size": "1536x1024",
    "upscale_fit": "cover"
  }'

# Grok Imagine async video generation
curl -X POST https://your-gateway.example.com/v1/videos/generations \\
  -H "Authorization: Bearer sk-c2a-your-api-key" \\
  -H "Content-Type: application/json" \\
  -d '{"model": "grok-imagine-video", "prompt": "Cinematic orbital sunrise"}'`,
  },
];

const PUBLIC_ENDPOINTS = [
  { path: "POST /v1/chat/completions", zh: "OpenAI Chat Completions（SSE 流式与 JSON）", en: "OpenAI Chat Completions (SSE streaming & JSON)" },
  { path: "POST /v1/responses", zh: "OpenAI Responses API（SSE、JSON、previous_response_id 续链）", en: "OpenAI Responses API (SSE, JSON, previous_response_id)" },
  { path: "GET /v1/responses", zh: "原生 Responses WebSocket（response.create / response.interrupt）", en: "Native Responses WebSocket (response.create / interrupt)" },
  { path: "POST /v1/responses/compact", zh: "上下文压缩端点", en: "Context compaction endpoint" },
  { path: "POST /v1/messages", zh: "Anthropic Messages API（原生 Claude 透传或 Codex / Kiro 桥接）", en: "Anthropic Messages API (native Claude or Codex/Kiro bridge)" },
  { path: "POST /v1/images/generations · /edits", zh: "同步生图与图片编辑（gpt-image-*、grok-imagine，支持 cover/pad）", en: "Sync image generation & edits (gpt-image-*, grok-imagine)" },
  { path: "POST /v1/images/jobs · GET /:id", zh: "异步生图任务队列与服务器产物代理下载", en: "Async image job queue & server gallery downloads" },
  { path: "POST /v1/videos/generations · /edits · /extensions", zh: "Grok Imagine 异步生视频工作流（支持 Range 视频流下载）", en: "Grok Imagine async video workflows (Range download)" },
  { path: "POST /v1/messages/count_tokens · /responses/input_tokens", zh: "本地 Token 估算兼容端点", en: "Local token estimation compatibility endpoints" },
  { path: "GET /v1/models · GET /health", zh: "动态模型列表（兼容 Codex 清单）与服务健康检查", en: "Dynamic OpenAI model list & health check" },
];

export default function IntegratePage() {
  const { language, t } = useLanguage();
  const [activeId, setActiveId] = useState(CLIENT_GUIDES[0].id);
  const [copied, setCopied] = useState(false);

  const activeGuide = CLIENT_GUIDES.find((g) => g.id === activeId) ?? CLIENT_GUIDES[0];

  const handleCopy = () => {
    navigator.clipboard?.writeText(activeGuide.code).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="relative overflow-hidden pb-20 pt-24 md:pt-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-primary/8 via-transparent to-transparent" />

        <div className="container relative z-10 max-w-5xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-12 text-center"
          >
            <span className="mb-4 inline-block rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              {t.integratePage.badge}
            </span>
            <h1 className="mb-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              {t.integratePage.title}
            </h1>
            <p className="mx-auto max-w-3xl text-base text-muted-foreground sm:text-lg">{t.integratePage.subtitle}</p>
          </motion.div>

          {/* Client Snippets */}
          <section className="mb-14 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="mb-5 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Terminal className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-foreground">{t.integratePage.clientsTitle}</h2>
            </div>

            <div className="mb-4 flex flex-wrap gap-2">
              {CLIENT_GUIDES.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setActiveId(g.id)}
                  className={cn(
                    "rounded-xl border px-4 py-2 text-sm font-medium transition-colors",
                    activeGuide.id === g.id
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-background text-muted-foreground hover:text-foreground",
                  )}
                >
                  {g.name}
                </button>
              ))}
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0d1117] shadow-lg">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#161b22] px-4 py-2.5">
                <MacOsWindowBar size="sm">
                  <span className="ml-2 font-mono text-xs text-slate-400">{activeGuide.filename}</span>
                </MacOsWindowBar>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? t.common.copied : t.common.copy}</span>
                </button>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-sky-100 sm:text-sm">
                <code>{activeGuide.code}</code>
              </pre>
            </div>
          </section>

          {/* Public Endpoints Table */}
          <section className="mb-14">
            <h2 className="mb-2 text-2xl font-bold text-foreground">{t.integratePage.endpointsTitle}</h2>
            <p className="mb-5 text-sm text-muted-foreground sm:text-base">{t.integratePage.endpointsSubtitle}</p>

            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead className="border-b border-border bg-muted/50">
                    <tr>
                      <th className="px-5 py-3.5 font-semibold text-foreground">{t.integratePage.colEndpoint}</th>
                      <th className="px-5 py-3.5 font-semibold text-foreground">{t.integratePage.colProtocol}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70">
                    {PUBLIC_ENDPOINTS.map((ep) => (
                      <tr key={ep.path} className="hover:bg-muted/30">
                        <td className="px-5 py-3.5 font-mono text-xs font-semibold text-primary sm:text-[13px]">{ep.path}</td>
                        <td className="px-5 py-3.5 text-muted-foreground">{language === "zh" ? ep.zh : ep.en}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Standalone User Portals */}
          <section>
            <h2 className="mb-2 text-2xl font-bold text-foreground">{t.integratePage.portalsTitle}</h2>
            <p className="mb-6 text-sm text-muted-foreground sm:text-base">{t.integratePage.portalsSubtitle}</p>

            <div className="grid gap-5 md:grid-cols-3">
              {t.integratePage.portals.map((portal) => (
                <div key={portal.path} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-lg bg-primary/10 px-2.5 py-1 font-mono text-xs font-semibold text-primary">
                    <ExternalLink className="h-3.5 w-3.5" />
                    {portal.path}
                  </div>
                  <h3 className="mb-2 text-base font-bold text-foreground">{portal.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{portal.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
