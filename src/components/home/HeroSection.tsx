import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Copy, ExternalLink, Rocket, Sparkles, Terminal } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";
import { getLocalizedPath } from "@/i18n/routes";
import { SITE_LINKS } from "@/lib/constants";
import { useGitHubStats } from "@/hooks/useGitHubStars";
import { BrandLogo } from "@/components/site/BrandLogo";
import { ChannelLogo, type ChannelId } from "@/components/site/ChannelLogo";

const CLIENTS = ["Codex CLI", "Claude Code", "OpenAI SDK", "Anthropic SDK"];
const CHANNELS: Array<{ id: ChannelId; name: string }> = [
  { id: "codex", name: "Codex" },
  { id: "claude", name: "Claude" },
  { id: "grok", name: "Grok" },
  { id: "antigravity", name: "Antigravity" },
  { id: "kiro", name: "Kiro" },
  { id: "opencode", name: "OpenCode" },
];

export function HeroSection() {
  const { version } = useGitHubStats();
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyDeploy = () => {
    navigator.clipboard?.writeText(SITE_LINKS.deployScript).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <section className="relative overflow-hidden pb-12 pt-28 sm:pt-32 md:pb-16 md:pt-36">
      {/* Luminous Prism Mesh + Subtle Dot Matrix */}
      <div className="prism-mesh pointer-events-none absolute inset-0" />
      <div className="bg-dots-subtle pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_30%,transparent_100%)]" />

      <div className="container relative z-10 max-w-6xl">
        {/* Centered Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl text-center"
        >
          {/* Floating Release Pill */}
          <div className="mb-6 flex justify-center">
            <Link
              to={getLocalizedPath("/changelog", language)}
              className="group inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card/85 px-4 py-1.5 text-xs font-semibold text-foreground shadow-sm backdrop-blur-md transition-all hover:border-primary/50 hover:shadow-md sm:text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="font-mono text-primary">v{version}</span>
              <span className="text-muted-foreground">·</span>
              <span>{language === "zh" ? "Go 1.26 + React 19 统一 AI 网关" : "Go 1.26 + React 19 Unified AI Gateway"}</span>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
            </Link>
          </div>

          {/* Monumental Display Headline */}
          <h1 className="font-display text-4xl font-extrabold tracking-tight leading-[1.08] text-foreground sm:text-5xl md:text-6xl lg:text-[68px]">
            {language === "zh" ? (
              <>
                一个网关，
                <span className="gradient-text">统御六大 AI 渠道</span>
              </>
            ) : (
              <>
                One Gateway. <span className="gradient-text">Six AI Channels.</span>
              </>
            )}
          </h1>

          {/* Refined Subtitle */}
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-[19px]">
            {t.hero.subtitle}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link to={getLocalizedPath("/deploy", language)} className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="hero"
                className="h-12 w-full rounded-xl px-7 text-base font-semibold shadow-xl hover:scale-[1.02] sm:w-auto"
              >
                <Rocket className="h-4 w-4" />
                {t.hero.deployBtn}
              </Button>
            </Link>

            <a href={SITE_LINKS.demo} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="h-12 w-full rounded-xl border-border/90 bg-card/85 px-6 text-base font-semibold backdrop-blur-md hover:border-primary/40 hover:bg-card sm:w-auto"
              >
                <ExternalLink className="h-4 w-4 text-primary" />
                {t.hero.demoBtn}
              </Button>
            </a>

            <Link to={getLocalizedPath("/docs", language)} className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="ghost"
                className="h-12 w-full rounded-xl px-5 text-base font-semibold text-muted-foreground hover:bg-muted/80 hover:text-foreground sm:w-auto"
              >
                {t.hero.docsBtn}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* One-Click Copy Terminal Pill */}
          <div className="mx-auto mt-6 flex max-w-2xl items-center justify-between gap-2 rounded-2xl border border-border/80 bg-card/90 p-1.5 pl-4 shadow-sm backdrop-blur-md">
            <div className="flex min-w-0 items-center gap-2.5 overflow-x-auto">
              <Terminal className="h-4 w-4 shrink-0 text-primary" />
              <code className="truncate font-mono text-xs text-foreground/90 sm:text-[13px]">
                {SITE_LINKS.deployScript}
              </code>
            </div>
            <button
              type="button"
              onClick={handleCopyDeploy}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-muted px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? t.common.copied : t.common.copy}</span>
            </button>
          </div>
        </motion.div>

        {/* Signature Live Gateway Architecture Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="bento-card mx-auto mt-12 max-w-5xl p-5 sm:p-6 md:mt-14"
        >
          <div className="grid items-center gap-5 md:grid-cols-[1fr_auto_auto_auto_1.35fr]">
            {/* Left: Downstream Clients */}
            <div className="space-y-2">
              <div className="text-center font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground md:text-left">
                {language === "zh" ? "任意兼容客户端" : "ANY COMPATIBLE CLIENT"}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {CLIENTS.map((client) => (
                  <div
                    key={client}
                    className="flex items-center justify-center rounded-xl border border-border/80 bg-background/90 px-2.5 py-2 font-mono text-[11px] font-medium text-foreground/90 md:justify-start"
                  >
                    <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-cyan-500" />
                    <span className="truncate">{client}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Animated Connector Left */}
            <div className="hidden items-center md:flex">
              <svg width="56" height="24" viewBox="0 0 56 24" className="overflow-visible">
                <line
                  x1="0"
                  y1="12"
                  x2="56"
                  y2="12"
                  stroke="url(#c2aBeamLeft)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  className="animate-flow-dash"
                />
                <defs>
                  <linearGradient id="c2aBeamLeft" gradientUnits="userSpaceOnUse" x1="0" y1="12" x2="56" y2="12">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Center: Codex2API Glass Prism Hub */}
            <div className="relative mx-auto flex flex-col items-center justify-center rounded-2xl border border-primary/30 bg-gradient-to-b from-primary/10 via-card to-accent-warm/10 px-5 py-4 text-center shadow-lg">
              <div className="pointer-events-none absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-r from-blue-500/20 via-cyan-400/20 to-violet-500/20 blur-xl" />
              <BrandLogo className="h-12 w-12 rounded-xl" />
              <div className="mt-2 font-display text-sm font-extrabold text-foreground">Codex2API</div>
              <div className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-primary/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary">
                <Sparkles className="h-2.5 w-2.5" />
                auth.Store · /v1/*
              </div>
            </div>

            {/* Animated Connector Right */}
            <div className="hidden items-center md:flex">
              <svg width="56" height="24" viewBox="0 0 56 24" className="overflow-visible">
                <line
                  x1="0"
                  y1="12"
                  x2="56"
                  y2="12"
                  stroke="url(#c2aBeamRight)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  className="animate-flow-dash"
                />
                <defs>
                  <linearGradient id="c2aBeamRight" gradientUnits="userSpaceOnUse" x1="0" y1="12" x2="56" y2="12">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Right: 6 Official LobeHub Channels */}
            <div className="space-y-2">
              <div className="text-center font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground md:text-left">
                {language === "zh" ? "6 大上游账号池" : "6 UPSTREAM ACCOUNT POOLS"}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {CHANNELS.map((ch) => (
                  <a
                    key={ch.id}
                    href="#channels"
                    className="flex items-center gap-1.5 rounded-xl border border-border/80 bg-background/90 px-2.5 py-2 text-xs font-semibold text-foreground transition-all hover:border-primary/40 hover:bg-muted/60"
                  >
                    <ChannelLogo channel={ch.id} size={16} />
                    <span className="truncate">{ch.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
