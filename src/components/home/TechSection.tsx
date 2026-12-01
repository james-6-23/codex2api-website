import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Check, Copy, Database, Network, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/i18n/useLanguage";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/site/SectionHeader";

const techIcons = [Activity, Network, ShieldCheck, Database];

interface CodeLine {
  text: string;
  changed?: boolean;
}

const CODE_SNIPPETS: Record<string, CodeLine[]> = {
  deploy: [
    { text: "# One-click 6-step interactive deployment wizard" },
    { text: "bash <(curl -sSL https://raw.githubusercontent.com/james-6-23/codex2api/main/deploy.sh)", changed: true },
    { text: "" },
    { text: "# Or launch the standard PostgreSQL 18 + Redis 7 stack" },
    { text: "git clone https://github.com/james-6-23/codex2api.git && cd codex2api" },
    { text: "cp .env.example .env && docker compose pull && docker compose up -d", changed: true },
    { text: "# Admin Console -> http://localhost:8080/admin/" },
  ],
  codex: [
    { text: 'model_provider = "codex2api"' },
    { text: 'model = "gpt-5.4-codex"' },
    { text: "" },
    { text: "[model_providers.codex2api]" },
    { text: 'name = "Codex2API Gateway"' },
    { text: 'base_url = "https://your-gateway.example.com/v1"', changed: true },
    { text: 'env_key = "CODEX2API_API_KEY"', changed: true },
    { text: 'wire_api = "responses"', changed: true },
  ],
  claude: [
    { text: "{" },
    { text: '  "env": {' },
    { text: '    "ANTHROPIC_BASE_URL": "https://your-gateway.example.com",', changed: true },
    { text: '    "ANTHROPIC_AUTH_TOKEN": "sk-c2a-••••••••",', changed: true },
    { text: '    "ANTHROPIC_MODEL": "claude-sonnet-4-6"', changed: true },
    { text: "  }," },
    { text: '  "permissions": { "allow": ["Bash(git:*)"] }' },
    { text: "}" },
  ],
  sdk: [
    { text: "from openai import OpenAI" },
    { text: "" },
    { text: "client = OpenAI(" },
    { text: '    base_url="https://your-gateway.example.com/v1",', changed: true },
    { text: '    api_key="sk-c2a-••••••••",', changed: true },
    { text: '    default_headers={"X-Codex2API-Affinity-Key": "user-42"},', changed: true },
    { text: ")" },
    { text: 'resp = client.responses.create(model="gpt-5.4-codex", input="Hello!")' },
  ],
};

export function TechSection() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("codex");
  const [copied, setCopied] = useState(false);

  const currentTab = t.tech.tabs.find((tab) => tab.id === activeTab) ?? t.tech.tabs[0];
  const lines = CODE_SNIPPETS[activeTab] ?? CODE_SNIPPETS.codex;

  const handleCopy = () => {
    navigator.clipboard?.writeText(lines.map((l) => l.text).join("\n")).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <section id="principles" className="section-y scroll-mt-20 bg-background">
      <div className="container max-w-6xl">
        <SectionHeader
          badge={t.tech.badge}
          title={t.tech.title}
          subtitle={t.tech.description}
          className="mb-12 md:mb-14"
        />

        {/* Top Full-Width Sleek IDE Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-3xl border border-slate-800 bg-[#080d1a] shadow-2xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3 sm:px-6">
            <div className="flex flex-wrap items-center gap-1.5">
              {t.tech.tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors",
                    activeTab === tab.id
                      ? "bg-primary/20 text-sky-300 ring-1 ring-primary/40"
                      : "text-slate-400 hover:bg-white/5 hover:text-slate-200",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden font-mono text-xs text-slate-500 sm:inline">{currentTab.filename}</span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? t.common.copied : t.common.copy}</span>
              </button>
            </div>
          </div>

          <pre className="overflow-x-auto py-5 text-xs sm:text-sm">
            <code className="block min-w-max font-mono">
              {lines.map((line, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "flex items-center px-4 leading-7 sm:px-6",
                    line.changed
                      ? "border-l-2 border-cyan-400 bg-cyan-400/[0.08] text-sky-100"
                      : "border-l-2 border-transparent text-slate-400",
                  )}
                >
                  <span className="mr-5 w-5 select-none text-right text-xs text-slate-600">{idx + 1}</span>
                  <span>{line.text || " "}</span>
                </div>
              ))}
            </code>
          </pre>

          <div className="border-t border-white/10 bg-white/[0.02] px-5 py-3 text-xs text-slate-400">
            {t.tech.codeNote}
          </div>
        </motion.div>

        {/* Bottom 2x2 Architecture Pillar Grid */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {t.tech.features.map((feature, index) => {
            const Icon = techIcons[index] ?? Activity;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="bento-card flex gap-4 p-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground md:text-lg">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
