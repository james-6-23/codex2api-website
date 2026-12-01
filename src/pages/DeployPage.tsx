import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  RefreshCw,
  Server,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/useLanguage";
import { SITE_LINKS } from "@/lib/constants";
import { useGitHubStats } from "@/hooks/useGitHubStars";
import { SiteFooter } from "@/components/site/SiteFooter";
import { MacOsWindowBar } from "@/components/site/MacOsWindowBar";

function CopyCommandBox({ command, label }: { command: string; label?: string }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(command).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0d1117] shadow-lg">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#161b22] px-4 py-2.5">
        <MacOsWindowBar size="sm">
          {label && <span className="ml-2 font-mono text-xs text-slate-400">{label}</span>}
        </MacOsWindowBar>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? t.common.copied : t.common.copy}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-sky-200 sm:text-sm">
        <code>{command}</code>
      </pre>
    </div>
  );
}

export default function DeployPage() {
  const { t } = useLanguage();
  const { version } = useGitHubStats();
  const [activeModeId, setActiveModeId] = useState(t.deployPage.modes[0].id);

  const activeMode = t.deployPage.modes.find((m) => m.id === activeModeId) ?? t.deployPage.modes[0];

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
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
              <span>{t.deployPage.latestVersion}: v{version}</span>
            </div>
            <h1 className="mb-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              {t.deployPage.title}
            </h1>
            <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">{t.deployPage.subtitle}</p>
          </motion.div>

          {/* Option 1: One-Click Interactive Script */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mb-10 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Terminal className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-foreground">{t.deployPage.quickTitle}</h2>
            </div>
            <p className="mb-5 text-sm text-muted-foreground sm:text-base">{t.deployPage.quickDesc}</p>

            <CopyCommandBox command={SITE_LINKS.deployScript} label="bash — one-click wizard" />

            <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {t.deployPage.sixSteps.map((step) => (
                <div
                  key={step}
                  className="rounded-lg border border-border/80 bg-background px-3 py-2 text-xs font-medium text-muted-foreground"
                >
                  {step}
                </div>
              ))}
            </div>
          </motion.section>

          {/* Option 2: Mode Matrix */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
          >
            <div className="mb-6 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-info text-white">
                <Server className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-foreground">{t.deployPage.modesTitle}</h2>
            </div>

            {/* Mode Tabs */}
            <div className="mb-6 flex flex-wrap gap-2">
              {t.deployPage.modes.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveModeId(mode.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all",
                    activeMode.id === mode.id
                      ? "border-primary bg-primary text-primary-foreground shadow-md"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
                  )}
                >
                  <span>{mode.name}</span>
                </button>
              ))}
            </div>

            {/* Active Mode Details */}
            <div className="space-y-5">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-background p-4">
                  <div className="text-xs text-muted-foreground">Stack</div>
                  <div className="mt-1 text-sm font-semibold text-foreground">{activeMode.stack}</div>
                </div>
                <div className="rounded-xl border border-border bg-background p-4">
                  <div className="text-xs text-muted-foreground">Default Bind</div>
                  <div className="mt-1 font-mono text-sm font-semibold text-primary">{activeMode.bind}</div>
                </div>
                <div className="rounded-xl border border-border bg-background p-4">
                  <div className="text-xs text-muted-foreground">Best For</div>
                  <div className="mt-1 text-sm font-medium text-foreground">{activeMode.bestFor}</div>
                </div>
              </div>

              <CopyCommandBox command={activeMode.commands} label={`terminal — ${activeMode.id}`} />

              <p className="text-sm text-muted-foreground">{activeMode.note}</p>
            </div>
          </motion.section>

          {/* First Run Access + Upgrade */}
          <div className="mb-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-bold text-foreground">{t.deployPage.firstRunTitle}</h3>
              <div className="space-y-3.5">
                {t.deployPage.firstRunItems.map((item) => (
                  <div key={item.label} className="rounded-xl border border-border/80 bg-background p-3.5">
                    <div className="text-xs font-medium text-muted-foreground">{item.label}</div>
                    <div className="mt-1 font-mono text-sm font-semibold text-primary break-all">{item.value}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6">
              {/* Live Demo Card */}
              <div className="rounded-2xl border border-primary/25 bg-gradient-to-br from-card to-primary/5 p-6 shadow-sm">
                <h3 className="text-lg font-bold text-foreground">{t.deployPage.demoTitle}</h3>
                <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{t.deployPage.demoPasswordLabel}:</span>
                  <code className="rounded bg-muted px-2 py-0.5 font-mono font-semibold text-foreground">codex2api</code>
                </div>
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-warning/35 bg-warning/10 p-3 text-xs text-foreground">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                  <span>{t.deployPage.demoWarning}</span>
                </div>
                <div className="mt-4">
                  <a href={SITE_LINKS.demo} target="_blank" rel="noopener noreferrer">
                    <Button variant="hero" className="gap-2">
                      <ExternalLink className="h-4 w-4" />
                      {t.deployPage.demoBtn}
                    </Button>
                  </a>
                </div>
              </div>

              {/* Upgrade Card */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="mb-2 flex items-center gap-2 font-semibold text-foreground">
                  <RefreshCw className="h-4 w-4 text-primary" />
                  <span>{t.deployPage.upgradeTitle}</span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">{t.deployPage.upgradeDesc}</p>
                <a
                  href={SITE_LINKS.releases}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  GitHub Releases
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
