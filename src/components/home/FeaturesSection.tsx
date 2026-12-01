import { motion } from "framer-motion";
import {
  Activity,
  Container,
  GitFork,
  LayoutDashboard,
  Network,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { useLanguage } from "@/i18n/useLanguage";
import { useGitHubStats } from "@/hooks/useGitHubStars";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ChannelLogo, type ChannelId } from "@/components/site/ChannelLogo";

const ALL_CHANNELS: ChannelId[] = ["codex", "claude", "grok", "antigravity", "kiro", "opencode"];

export function FeaturesSection() {
  const { language, t } = useLanguage();
  const { formattedStars, formattedForks } = useGitHubStats();
  const items = t.features.items;

  return (
    <section id="features" className="section-y scroll-mt-20 bg-background">
      <div className="container max-w-6xl">
        <SectionHeader
          badge={language === "zh" ? "CORE CAPABILITIES" : "CORE CAPABILITIES"}
          title={t.features.title}
          subtitle={t.features.subtitle}
          className="mb-12 md:mb-14"
        />

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="grid gap-5 md:grid-cols-12">
          {/* Card 1 (7 cols): Health-Aware Scheduler with Live Tier Visualizer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="bento-card flex flex-col justify-between p-6 md:col-span-7 md:p-8"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                <Activity className="h-4 w-4" />
                <span>auth.Store · indexed engine</span>
              </div>
              <h3 className="text-xl font-bold text-foreground md:text-2xl">{items[2]?.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground md:text-base">{items[2]?.description}</p>
            </div>

            {/* Embedded Tier Visualizer */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { name: "healthy", cap: "100%", bar: "w-full bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400" },
                { name: "warm", cap: "base ÷ 2", bar: "w-1/2 bg-amber-500", text: "text-amber-600 dark:text-amber-400" },
                { name: "risky", cap: "1 slot", bar: "w-1/5 bg-rose-500", text: "text-rose-600 dark:text-rose-400" },
                { name: "banned", cap: "probe", bar: "w-0 bg-slate-400", text: "text-slate-500 dark:text-slate-400" },
              ].map((tier) => (
                <div key={tier.name} className="rounded-2xl border border-border/80 bg-background/90 p-3">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className={`font-bold ${tier.text}`}>{tier.name}</span>
                    <span className="text-muted-foreground">{tier.cap}</span>
                  </div>
                  <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div className={`h-full rounded-full ${tier.bar}`} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 2 (5 cols): Unified Protocol Gateway */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="bento-card flex flex-col justify-between bg-gradient-to-br from-slate-950 via-[#0d1428] to-[#131b36] p-6 text-white md:col-span-5 md:p-8"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-300">
                <Network className="h-4 w-4" />
                <span>OpenAI · Anthropic · WS</span>
              </div>
              <h3 className="text-xl font-bold text-white md:text-2xl">{items[0]?.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{items[0]?.description}</p>
            </div>

            <div className="mt-6 space-y-1.5 font-mono text-[11px]">
              {[
                { method: "POST", path: "/v1/chat/completions", tag: "SSE" },
                { method: "HTTP/WS", path: "/v1/responses", tag: "Native" },
                { method: "POST", path: "/v1/messages", tag: "Claude" },
                { method: "POST", path: "/v1/images/jobs · /videos/*", tag: "4K / Video" },
              ].map((ep) => (
                <div
                  key={ep.path}
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2"
                >
                  <span className="truncate text-sky-200">
                    <span className="mr-2 text-cyan-400">{ep.method}</span>
                    {ep.path}
                  </span>
                  <span className="shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-300">{ep.tag}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 3 (4 cols): Multi-Channel Account Pools */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="bento-card flex flex-col justify-between p-6 md:col-span-4"
          >
            <div>
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{items[1]?.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{items[1]?.description}</p>
            </div>
            <div className="mt-5 flex items-center gap-2 rounded-2xl border border-border/80 bg-background/80 p-3">
              <div className="flex -space-x-1.5">
                {ALL_CHANNELS.map((ch) => (
                  <div
                    key={ch}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card shadow-sm"
                  >
                    <ChannelLogo channel={ch} size={16} />
                  </div>
                ))}
              </div>
              <span className="ml-auto font-mono text-[11px] font-semibold text-primary">OAuth PKCE</span>
            </div>
          </motion.div>

          {/* Card 4 (4 cols): Billing, Budgets & Quality Checks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="bento-card flex flex-col justify-between p-6 md:col-span-4"
          >
            <div>
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{items[4]?.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{items[4]?.description}</p>
            </div>
            <div className="mt-5 space-y-2 rounded-2xl border border-border/80 bg-background/80 p-3 font-mono text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">5h Window</span>
                <span className="font-semibold text-foreground">$14.20 · 24%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-1/4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
              </div>
              <div className="flex items-center justify-between pt-0.5">
                <span className="text-muted-foreground">7d Window</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">Intelligence OK</span>
              </div>
            </div>
          </motion.div>

          {/* Card 5 (4 cols): Embedded Studio & Standalone Portals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="bento-card flex flex-col justify-between p-6 md:col-span-4"
          >
            <div>
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/12 text-violet-600 dark:text-violet-400">
                <LayoutDashboard className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{items[3]?.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{items[3]?.description}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {["/admin/", "/image-studio", "/key-usage", "/account-portal"].map((route) => (
                <span
                  key={route}
                  className="rounded-lg border border-border bg-background/90 px-2.5 py-1 font-mono text-[11px] font-medium text-foreground/85"
                >
                  {route}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 6 (12 cols): Dual Storage Topology + Open Source Trust Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="bento-card p-6 md:col-span-12 md:p-8"
          >
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="mb-3 inline-flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  <Container className="h-4 w-4" />
                  <span>Docker · Single Binary · Cloud</span>
                </div>
                <h3 className="text-xl font-bold text-foreground">{items[5]?.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{items[5]?.description}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                <div className="rounded-2xl border border-primary/25 bg-primary/[0.04] p-4">
                  <div className="font-mono text-xs font-bold text-primary">PRODUCTION CLUSTER</div>
                  <div className="mt-1 text-base font-bold text-foreground">PostgreSQL 18 + Redis 7</div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {language === "zh"
                      ? "高并发多用户团队、持久化请求日志与分布式上下文缓存"
                      : "High-concurrency multi-user teams, persistent logs & distributed cache"}
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-background/80 p-4">
                  <div className="font-mono text-xs font-bold text-cyan-600 dark:text-cyan-400">LIGHTWEIGHT NODE</div>
                  <div className="mt-1 text-base font-bold text-foreground">SQLite + In-Memory</div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {language === "zh"
                      ? "单容器零外部依赖，默认 127.0.0.1 安全绑定，30 秒开箱启动"
                      : "Single container, zero external dependencies, 127.0.0.1 default bind"}
                  </p>
                </div>
              </div>
            </div>

            {/* Subtle Open Source Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-5 text-xs text-muted-foreground sm:text-sm">
              <div className="flex flex-wrap items-center gap-6">
                <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                  <Star className="h-4 w-4 text-warning" />
                  {formattedStars} {t.hero.stars}
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                  <GitFork className="h-4 w-4 text-primary" />
                  {formattedForks} {t.hero.forks}
                </span>
                <span className="font-mono text-xs">MIT License</span>
              </div>
              <span className="font-mono text-xs text-primary">{t.hero.stackBadge}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
