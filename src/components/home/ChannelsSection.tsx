import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, KeyRound, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/useLanguage";
import { getLocalizedPath } from "@/i18n/routes";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ChannelLogo } from "@/components/site/ChannelLogo";

export function ChannelsSection() {
  const { language, t } = useLanguage();
  const [selectedId, setSelectedId] = useState(t.channels.items[0]?.id ?? "codex");

  const active = t.channels.items.find((c) => c.id === selectedId) ?? t.channels.items[0];

  return (
    <section id="channels" className="section-y relative overflow-hidden border-y border-border/60 bg-muted/30">
      <div className="container max-w-6xl">
        <SectionHeader
          badge={t.channels.badge}
          title={t.channels.title}
          subtitle={t.channels.subtitle}
          className="mb-10 md:mb-14"
        />

        {/* Interactive Master-Detail Channel Workbench */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: 6 Interactive Channel Selector Tiles */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {t.channels.items.map((channel) => {
              const isSelected = channel.id === active.id;
              return (
                <button
                  key={channel.id}
                  type="button"
                  onClick={() => setSelectedId(channel.id)}
                  className={cn(
                    "group relative flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-200",
                    isSelected
                      ? "border-primary/50 bg-card shadow-lg ring-1 ring-primary/15"
                      : "border-border/70 bg-card/55 hover:border-border hover:bg-card",
                  )}
                >
                  {isSelected && (
                    <span className="absolute bottom-3 left-0 top-3 w-1 rounded-r-full bg-gradient-to-b from-blue-500 via-cyan-400 to-violet-500" />
                  )}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-background shadow-sm dark:bg-muted/70">
                    <ChannelLogo channel={channel.id} size={22} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-bold text-foreground">{channel.name}</div>
                    <div className="truncate text-xs text-muted-foreground">{channel.vendor}</div>
                  </div>
                  <ArrowUpRight
                    className={cn(
                      "hidden h-4 w-4 shrink-0 transition-transform lg:block",
                      isSelected ? "text-primary translate-x-0.5 -translate-y-0.5" : "text-muted-foreground/40 group-hover:text-muted-foreground",
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Live Detail Spotlight Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="bento-card flex h-full flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  {/* Prism Top Accent */}
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-6">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-background shadow-md dark:bg-muted/70">
                        <ChannelLogo channel={active.id} size={32} />
                      </div>
                      <div>
                        <div className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                          {active.vendor}
                        </div>
                        <h3 className="text-2xl font-extrabold text-foreground">{active.name}</h3>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {language === "zh" ? "统一路由已就绪" : "Unified Routing Ready"}
                    </span>
                  </div>

                  <p className="text-base leading-relaxed text-muted-foreground">{active.description}</p>

                  {/* Credentials Block */}
                  <div className="mt-6 rounded-2xl border border-border/80 bg-background/80 p-4">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      <KeyRound className="h-3.5 w-3.5 text-primary" />
                      <span>{language === "zh" ? "支持的凭据与授权方式" : "Supported Credentials & Auth"}</span>
                    </div>
                    <p className="font-mono text-xs leading-relaxed text-foreground sm:text-[13px]">{active.credentials}</p>
                  </div>

                  {/* Protocols Block */}
                  <div className="mt-5">
                    <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      <Layers className="h-3.5 w-3.5 text-cyan-500" />
                      <span>{language === "zh" ? "暴露协议与核心能力" : "Exposed Protocols & Capabilities"}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {active.protocols.map((proto) => (
                        <span
                          key={proto}
                          className="rounded-xl border border-border bg-muted/60 px-3 py-1.5 font-mono text-xs font-medium text-foreground"
                        >
                          {proto}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Footer */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5">
                  <span className="text-xs text-muted-foreground">
                    {language === "zh"
                      ? "共享统一 API Key 权限、健康评分调度与 5h/7d 费用追踪"
                      : "Shares unified API key policies, health scoring & 5h/7d cost tracking"}
                  </span>
                  <Link
                    to={getLocalizedPath("/integrate", language)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    {language === "zh" ? "查看接入代码" : "View Integration"}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
