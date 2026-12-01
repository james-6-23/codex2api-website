import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Check, Copy, Database, Network, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/i18n/useLanguage";
import { cn } from "@/lib/utils";
import { MacOsWindowBar } from "@/components/site/MacOsWindowBar";

const techIcons = [Activity, Network, ShieldCheck, Database];
const techColors = ["bg-primary", "bg-info", "bg-success", "bg-warning"];

interface CodeLine {
  text: string;
  changed?: boolean;
}

const CODE_SNIPPETS: Record<string, CodeLine[]> = {
  deploy: [
    { text: "# One-click 6-step interactive deployment wizard" },
    { text: "bash <(curl -sSL https://raw.githubusercontent.com/james-6-23/codex2api/main/deploy.sh)", changed: true },
    { text: "" },
    { text: "# Or launch the standard PostgreSQL 18 + Redis 7 stack directly" },
    { text: "git clone https://github.com/james-6-23/codex2api.git && cd codex2api" },
    { text: "cp .env.example .env" },
    { text: "docker compose pull && docker compose up -d", changed: true },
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
  const [activeTab, setActiveTab] = useState("deploy");
  const [copied, setCopied] = useState(false);

  const currentTab = t.tech.tabs.find((tab) => tab.id === activeTab) ?? t.tech.tabs[0];
  const lines = CODE_SNIPPETS[activeTab] ?? CODE_SNIPPETS.deploy;

  const handleCopy = () => {
    const raw = lines.map((l) => l.text).join("\n");
    navigator.clipboard?.writeText(raw).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <section id="principles" className="section-y scroll-mt-16 bg-background">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Interactive Code Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="min-w-0"
          >
            <div className="mb-5">
              <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                {t.tech.badge}
              </span>
            </div>

            <h2 className="text-display-sm mb-4 text-foreground md:mb-5">{t.tech.title}</h2>
            <p className="mb-6 text-base leading-relaxed text-muted-foreground md:mb-8 md:text-lg">
              {t.tech.description}
            </p>

            {/* Snippet Tabs */}
            <div className="mb-3 flex flex-wrap gap-1.5">
              {t.tech.tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm",
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-muted text-muted-foreground hover:text-foreground",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Dark macOS Code Block */}
            <div className="max-w-full overflow-hidden rounded-xl border border-slate-800 bg-[#0d1117] shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#161b22] px-4 py-3">
                <MacOsWindowBar size="sm">
                  <span className="ml-2 font-mono text-xs text-slate-400">{currentTab.filename}</span>
                </MacOsWindowBar>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? t.common.copied : t.common.copy}</span>
                </button>
              </div>
              <pre className="overflow-x-auto py-4 text-xs md:py-5 md:text-sm">
                <code className="block min-w-max font-mono">
                  {lines.map((line, index) => (
                    <span
                      key={index}
                      className={
                        line.changed
                          ? "block border-l-2 border-sky-400 bg-sky-400/10 px-4 text-sky-200 md:px-6"
                          : "block border-l-2 border-transparent px-4 text-slate-400 md:px-6"
                      }
                    >
                      {line.text || " "}
                    </span>
                  ))}
                </code>
              </pre>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{t.tech.codeNote}</p>
          </motion.div>

          {/* Right: 4 Engineering Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="min-w-0 space-y-6 md:space-y-8"
          >
            {t.tech.features.map((feature, index) => {
              const Icon = techIcons[index] ?? Activity;
              const color = techColors[index] ?? "bg-primary";

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.08 * index }}
                  className="flex gap-4 rounded-2xl border border-transparent p-2 transition-colors hover:border-border/60 hover:bg-card/60"
                >
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${color} text-white shadow-md`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-1.5 text-lg font-semibold text-foreground md:text-xl">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
