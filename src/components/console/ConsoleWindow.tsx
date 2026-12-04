import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Check,
  ChevronsLeft,
  ChevronsRight,
  Copy,
  Cpu,
  Image as ImageIcon,
  KeyRound,
  LayoutDashboard,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/useLanguage";
import { BrandLogo } from "@/components/site/BrandLogo";
import { ChannelLogo } from "@/components/site/ChannelLogo";
import { MacOsWindowBar } from "@/components/site/MacOsWindowBar";
import {
  CHANNEL_META,
  DEMO_ACCOUNTS,
  INITIAL_API_KEYS,
  RANGE_TELEMETRY,
  TOP_MODELS,
  type ChannelKey,
  type ConsoleScene,
  type DemoApiKey,
  type HealthTier,
  type SchedulerEngine,
  type SchedulerMode,
  type TimeRangeKey,
} from "./demoData";

interface ConsoleWindowProps {
  request?: { scene: ConsoleScene; nonce: number };
  onSceneChange?: (scene: ConsoleScene) => void;
  className?: string;
}

function buildChartPath(points: number[], width: number, height: number): { line: string; area: string } {
  const max = 100;
  const stepX = width / (points.length - 1);
  const coords = points.map((val, idx) => ({
    x: idx * stepX,
    y: height - (val / max) * (height - 14) - 7,
  }));
  const line = coords.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const area = `${line} L${width},${height} L0,${height} Z`;
  return { line, area };
}

export function ConsoleWindow({ request, onSceneChange, className }: ConsoleWindowProps) {
  const { language, t } = useLanguage();
  const c = t.demo.console;

  const [scene, setScene] = useState<ConsoleScene>("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [range, setRange] = useState<TimeRangeKey>("24h");
  const [channelFilter, setChannelFilter] = useState<ChannelKey>("all");
  const [schedulerMode, setSchedulerMode] = useState<SchedulerMode>("round_robin");
  const [schedulerEngine, setSchedulerEngine] = useState<SchedulerEngine>("indexed");
  const [apiKeys, setApiKeys] = useState<DemoApiKey[]>(INITIAL_API_KEYS);
  const [probingId, setProbingId] = useState<string | null>(null);
  const [guards, setGuards] = useState([
    { id: "g1", nameZh: "API Key / 凭据外泄脱敏", nameEn: "API Key & Secret Leak Redaction", hits: 142, enabled: true },
    { id: "g2", nameZh: "System Prompt 注入拦截", nameEn: "System Prompt Injection Shield", hits: 38, enabled: true },
    { id: "g3", nameZh: "敏感 PII 关键词审核", nameEn: "Sensitive PII Audit Filter", hits: 19, enabled: false },
  ]);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);
  const toastId = useRef(0);

  const showToast = useCallback((text: string) => {
    toastId.current += 1;
    setToast({ id: toastId.current, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!request) return;
    setScene(request.scene);
  }, [request]);

  useEffect(() => {
    onSceneChange?.(scene);
  }, [scene, onSceneChange]);

  const navItems: Array<{ id: ConsoleScene; label: string; icon: typeof LayoutDashboard }> = [
    { id: "dashboard", label: c.nav.dashboard, icon: LayoutDashboard },
    { id: "accounts", label: c.nav.accounts, icon: Users },
    { id: "scheduler", label: c.nav.scheduler, icon: Activity },
    { id: "apikeys", label: c.nav.apikeys, icon: KeyRound },
    { id: "studio", label: c.nav.studio, icon: Sparkles },
  ];

  const telemetry = RANGE_TELEMETRY[range];
  const chart = useMemo(() => buildChartPath(telemetry.points, 360, 118), [telemetry.points]);

  const filteredAccounts = useMemo(
    () => (channelFilter === "all" ? DEMO_ACCOUNTS : DEMO_ACCOUNTS.filter((a) => a.channel === channelFilter)),
    [channelFilter],
  );

  const tierStyle = (tier: HealthTier) => {
    switch (tier) {
      case "healthy":
        return { bg: "var(--console-healthy-bg)", text: "var(--console-healthy-text)", label: "healthy" };
      case "warm":
        return { bg: "var(--console-warm-bg)", text: "var(--console-warm-text)", label: "warm" };
      case "risky":
        return { bg: "var(--console-risky-bg)", text: "var(--console-risky-text)", label: "risky" };
      case "banned":
        return { bg: "var(--console-banned-bg)", text: "var(--console-banned-text)", label: "banned" };
    }
  };

  const handleProbe = (accId: string, ms: number, score: number) => {
    setProbingId(accId);
    window.setTimeout(() => {
      setProbingId(null);
      showToast(c.accounts.testedToast.replace("{ms}", String(ms)).replace("{score}", String(score)));
    }, 320);
  };

  const handleCreateKey = () => {
    const suffix = Math.random().toString(16).slice(2, 6);
    const nextKey: DemoApiKey = {
      id: `key-${Date.now()}`,
      name: language === "zh" ? `演示密钥 #${apiKeys.length + 1}` : `Demo Scoped Key #${apiKeys.length + 1}`,
      maskedKey: `sk-c2a-live-••••••${suffix}`,
      channels: ["Codex", "Claude"],
      usedUsd: 0,
      limitUsd: 50,
      weeklyReqs: "0 / 5,000",
      resetIn: "7d 00h",
    };
    setApiKeys((prev) => [nextKey, ...prev.slice(0, 3)]);
    showToast(c.apikeys.createdToast);
  };

  const handleCopyKey = (masked: string) => {
    navigator.clipboard?.writeText(masked).catch(() => {});
    showToast(c.apikeys.copiedToast);
  };

  return (
    <div
      className={cn(
        "codex-console-demo flex overflow-hidden bg-[var(--console-bg)] text-[var(--console-fg)] select-none",
        className,
      )}
    >
      {/* Left Sidebar */}
      <aside
        className={cn(
          "flex shrink-0 flex-col border-r border-[var(--console-border)] bg-[var(--console-sidebar)] transition-[width] duration-200",
          collapsed ? "w-14" : "w-14 md:w-[196px]",
        )}
      >
        <MacOsWindowBar
          size="sm"
          className={cn("h-8 shrink-0 px-3", collapsed ? "justify-center" : "justify-center md:justify-start")}
        />

        <div
          className={cn(
            "flex h-10 shrink-0 items-center gap-2 px-3",
            collapsed ? "justify-center" : "justify-center md:justify-start",
          )}
        >
          <BrandLogo className={cn("h-6 w-6 shrink-0 rounded-md", collapsed && "hidden")} />
          <div className={cn("min-w-0 flex-1", collapsed ? "hidden" : "hidden md:block")}>
            <div className="truncate text-[14px] font-bold leading-tight text-[var(--console-fg)]">Codex2API</div>
            <div className="font-mono text-[10px] text-[var(--console-fg3)]">v3.2.6 Studio</div>
          </div>
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label="Toggle sidebar"
            className={cn(
              "h-6 w-6 items-center justify-center rounded-md text-[var(--console-fg3)] transition-colors hover:bg-[var(--console-subtle)] hover:text-[var(--console-fg)]",
              collapsed ? "flex" : "hidden md:flex",
            )}
          >
            {collapsed ? <ChevronsRight className="h-3.5 w-3.5" /> : <ChevronsLeft className="h-3.5 w-3.5" />}
          </button>
        </div>

        <nav className="mt-3 flex flex-1 flex-col gap-1 px-2">
          {navItems.map((item) => {
            const active = scene === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScene(item.id)}
                className={cn(
                  "flex h-8 items-center gap-2.5 rounded-lg px-2.5 text-[13px] transition-colors",
                  collapsed ? "justify-center" : "justify-center md:justify-start",
                  active
                    ? "bg-[var(--console-selected)] font-semibold text-[var(--console-selected-text)]"
                    : "text-[var(--console-fg2)] hover:bg-[var(--console-subtle)] hover:text-[var(--console-fg)]",
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span className={cn("truncate", collapsed ? "hidden" : "hidden md:inline")}>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Gateway Status */}
        <div className="border-t border-[var(--console-border)] p-2.5">
          <div
            className={cn(
              "flex items-center gap-2 rounded-lg bg-[var(--console-surface)] px-2.5 py-2 text-[11px] ring-1 ring-[var(--console-border)]",
              collapsed ? "justify-center px-0" : "justify-center md:justify-between",
            )}
          >
            <span className="flex items-center gap-1.5 font-medium text-[var(--console-healthy-text)]">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
              <span className={cn(collapsed ? "hidden" : "hidden md:inline")}>{c.online}</span>
            </span>
            <span className={cn("font-mono text-[10px] text-[var(--console-fg3)]", collapsed ? "hidden" : "hidden md:inline")}>
              {schedulerEngine}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <div className="relative min-w-0 flex-1 overflow-y-auto p-4 sm:p-5">
        <AnimatePresence mode="wait">
          {scene === "dashboard" && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="space-y-4"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[var(--console-fg)]">{c.dashboard.title}</h3>
                  <p className="text-xs text-[var(--console-fg3)]">{c.dashboard.subtitle}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex rounded-lg border border-[var(--console-border)] bg-[var(--console-surface)] p-0.5 text-[11px]">
                    {(["1h", "6h", "24h", "7d", "30d"] as TimeRangeKey[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setRange(key)}
                        className={cn(
                          "rounded-md px-2 py-1 font-mono transition-colors",
                          range === key
                            ? "bg-[var(--console-accent)] font-semibold text-white"
                            : "text-[var(--console-fg3)] hover:text-[var(--console-fg)]",
                        )}
                      >
                        {key}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => showToast(c.dashboard.refreshedToast)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--console-border)] bg-[var(--console-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--console-fg2)] transition-colors hover:bg-[var(--console-subtle)]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{c.dashboard.refresh}</span>
                  </button>
                </div>
              </div>

              {/* 4 KPI Cards */}
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { label: c.dashboard.totalAccounts, value: "138", sub: "6 Channels", tone: "var(--console-accent)" },
                  { label: c.dashboard.healthyPool, value: "124", sub: "89.9% Healthy", tone: "#10b981" },
                  { label: c.dashboard.todayRequests, value: telemetry.requests, sub: telemetry.successRate, tone: "var(--console-cyan)" },
                  { label: c.dashboard.avgTtft, value: telemetry.ttft, sub: `${telemetry.tokens} tok`, tone: "var(--console-violet)" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border border-[var(--console-border)] bg-[var(--console-surface)] p-3.5 shadow-sm"
                  >
                    <div className="text-[11px] font-medium text-[var(--console-fg3)]">{kpi.label}</div>
                    <div className="mt-1.5 font-mono text-xl font-bold text-[var(--console-fg)]">{kpi.value}</div>
                    <div className="mt-1 text-[11px] font-medium" style={{ color: kpi.tone }}>
                      {kpi.sub}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chart + Model Share */}
              <div className="grid gap-3 lg:grid-cols-5">
                <div className="rounded-xl border border-[var(--console-border)] bg-[var(--console-surface)] p-4 lg:col-span-3">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[var(--console-fg)]">{c.dashboard.reqTrend}</span>
                    <span className="rounded-full bg-[var(--console-healthy-bg)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--console-healthy-text)]">
                      OK {telemetry.successRate}
                    </span>
                  </div>
                  <svg viewBox="0 0 360 118" className="h-[130px] w-full overflow-visible">
                    <defs>
                      <linearGradient id="c2aArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.01" />
                      </linearGradient>
                    </defs>
                    {[25, 55, 85].map((y) => (
                      <line
                        key={y}
                        x1="0"
                        y1={y}
                        x2="360"
                        y2={y}
                        stroke="var(--console-border)"
                        strokeDasharray="3 4"
                      />
                    ))}
                    <path d={chart.area} fill="url(#c2aArea)" />
                    <path d={chart.line} fill="none" stroke="var(--console-accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-[var(--console-fg3)]">
                    <span>T-11</span>
                    <span>T-6</span>
                    <span>Now ({range})</span>
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--console-border)] bg-[var(--console-surface)] p-4 lg:col-span-2">
                  <div className="mb-3 text-xs font-semibold text-[var(--console-fg)]">{c.dashboard.modelShare}</div>
                  <div className="space-y-3">
                    {TOP_MODELS.map((model) => (
                      <div key={model.name}>
                        <div className="mb-1 flex items-center justify-between text-[11px]">
                          <span className="truncate font-mono text-[var(--console-fg2)]">{model.name}</span>
                          <span className="font-mono font-semibold text-[var(--console-fg)]">{model.pct}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--console-subtle)]">
                          <div className="h-full rounded-full" style={{ width: `${model.pct}%`, backgroundColor: model.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Channel Pill Strip */}
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {(Object.keys(CHANNEL_META) as Array<Exclude<ChannelKey, "all">>).map((ch, idx) => {
                  const counts = [48, 26, 14, 19, 17, 14];
                  const meta = CHANNEL_META[ch];
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => {
                        setChannelFilter(ch);
                        setScene("accounts");
                      }}
                      className="flex flex-col items-start rounded-xl border border-[var(--console-border)] bg-[var(--console-surface)] p-2.5 text-left transition-colors hover:border-[var(--console-accent)]"
                    >
                      <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--console-fg2)]">
                        <ChannelLogo channel={ch} size={14} className="text-[var(--console-fg)]" />
                        <span>{meta.label}</span>
                      </span>
                      <span className="mt-1 font-mono text-sm font-bold text-[var(--console-fg)]">{counts[idx]}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {scene === "accounts" && (
            <motion.div
              key="accounts"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[var(--console-fg)]">{c.accounts.title}</h3>
                  <p className="text-xs text-[var(--console-fg3)]">{c.accounts.subtitle}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="hidden text-[11px] text-[var(--console-fg3)] sm:inline">{c.accounts.schedulerMode}:</span>
                  {(["round_robin", "remaining_quota", "fill_first"] as SchedulerMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setSchedulerMode(mode);
                        showToast(c.accounts.modeChangedToast.replace("{mode}", mode));
                      }}
                      className={cn(
                        "rounded-md border px-2 py-1 font-mono text-[10px] transition-colors",
                        schedulerMode === mode
                          ? "border-transparent bg-[var(--console-accent)] font-semibold text-white"
                          : "border-[var(--console-border)] bg-[var(--console-surface)] text-[var(--console-fg2)] hover:bg-[var(--console-subtle)]",
                      )}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Channel Tabs */}
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setChannelFilter("all")}
                  className={cn(
                    "rounded-full px-3 py-1 text-[11px] font-medium transition-colors",
                    channelFilter === "all"
                      ? "bg-[var(--console-fg)] text-[var(--console-bg)]"
                      : "bg-[var(--console-surface)] text-[var(--console-fg2)] ring-1 ring-[var(--console-border)] hover:bg-[var(--console-subtle)]",
                  )}
                >
                  {c.accounts.allChannels} ({DEMO_ACCOUNTS.length})
                </button>
                {(Object.keys(CHANNEL_META) as Array<Exclude<ChannelKey, "all">>).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setChannelFilter(ch)}
                    className={cn(
                      "rounded-full px-3 py-1 text-[11px] font-medium transition-colors",
                      channelFilter === ch
                        ? "text-white"
                        : "bg-[var(--console-surface)] text-[var(--console-fg2)] ring-1 ring-[var(--console-border)] hover:bg-[var(--console-subtle)]",
                    )}
                    style={channelFilter === ch ? { backgroundColor: CHANNEL_META[ch].color } : undefined}
                  >
                    {CHANNEL_META[ch].label}
                  </button>
                ))}
              </div>

              {/* Account Table */}
              <div className="overflow-hidden rounded-xl border border-[var(--console-border)] bg-[var(--console-surface)]">
                <div className="grid grid-cols-[1.6fr_0.8fr_0.9fr_1.3fr_0.65fr] border-b border-[var(--console-border)] bg-[var(--console-sidebar)] px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-[var(--console-fg3)]">
                  <span>{c.accounts.colAccount}</span>
                  <span>{c.accounts.colTier}</span>
                  <span>{c.accounts.colScore}</span>
                  <span>{c.accounts.colWindow}</span>
                  <span className="text-right">{c.accounts.colAction}</span>
                </div>
                <div className="divide-y divide-[var(--console-border)]">
                  {filteredAccounts.map((acc) => {
                    const ch = CHANNEL_META[acc.channel];
                    const tStyle = tierStyle(acc.tier);
                    return (
                      <div
                        key={acc.id}
                        className="grid grid-cols-[1.6fr_0.8fr_0.9fr_1.3fr_0.65fr] items-center gap-2 px-3 py-2.5 text-xs hover:bg-[var(--console-subtle)]/40"
                      >
                        <div className="min-w-0">
                          <div className="truncate font-mono text-[11px] font-medium text-[var(--console-fg)]">{acc.email}</div>
                          <div className="mt-0.5 flex items-center gap-1.5">
                            <span
                              className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold"
                              style={{ backgroundColor: ch.bg, color: ch.color }}
                            >
                              <ChannelLogo channel={acc.channel} size={11} />
                              {ch.label}
                            </span>
                            <span className="text-[10px] text-[var(--console-fg3)]">{acc.plan}</span>
                          </div>
                        </div>

                        <div>
                          <span
                            className="inline-flex rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold"
                            style={{ backgroundColor: tStyle.bg, color: tStyle.text }}
                          >
                            {tStyle.label}
                          </span>
                        </div>

                        <div className="font-mono text-[11px]">
                          <div className="font-semibold text-[var(--console-fg)]">{acc.score} pts</div>
                          <div className="text-[10px] text-[var(--console-fg3)]">conc {acc.concurrency}</div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center justify-between font-mono text-[10px]">
                            <span className="text-[var(--console-fg3)]">5h {acc.window5hUsd}</span>
                            <span className="text-[var(--console-fg2)]">{acc.window5hPct}%</span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-[var(--console-subtle)]">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${acc.window5hPct}%`,
                                backgroundColor: acc.window5hPct > 85 ? "#ef4444" : acc.window5hPct > 60 ? "#f59e0b" : "#10b981",
                              }}
                            />
                          </div>
                          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--console-fg3)]">
                            <span>7d {acc.window7dUsd}</span>
                            <span>{acc.window7dPct}%</span>
                          </div>
                        </div>

                        <div className="text-right">
                          <button
                            type="button"
                            onClick={() => handleProbe(acc.id, acc.latencyMs, acc.score)}
                            className="inline-flex items-center gap-1 rounded-md border border-[var(--console-border)] bg-[var(--console-bg)] px-2 py-1 text-[11px] font-medium text-[var(--console-fg2)] transition-colors hover:border-[var(--console-accent)] hover:text-[var(--console-accent)]"
                          >
                            <Zap className={cn("h-3 w-3", probingId === acc.id && "animate-pulse text-amber-500")} />
                            {c.accounts.testBtn}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {scene === "scheduler" && (
            <motion.div
              key="scheduler"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[var(--console-fg)]">{c.scheduler.title}</h3>
                  <p className="text-xs text-[var(--console-fg3)]">{c.scheduler.subtitle}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-[var(--console-fg3)]">{c.scheduler.engineLabel}:</span>
                  {(["legacy", "shadow", "indexed"] as SchedulerEngine[]).map((eng) => (
                    <button
                      key={eng}
                      type="button"
                      onClick={() => {
                        setSchedulerEngine(eng);
                        showToast(c.scheduler.engineChangedToast.replace("{engine}", eng));
                      }}
                      className={cn(
                        "rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors",
                        schedulerEngine === eng
                          ? "border-transparent bg-[var(--console-accent)] font-semibold text-white"
                          : "border-[var(--console-border)] bg-[var(--console-surface)] text-[var(--console-fg2)] hover:bg-[var(--console-subtle)]",
                      )}
                    >
                      {eng}
                    </button>
                  ))}
                </div>
              </div>

              {/* Health Tier Matrix */}
              <div className="rounded-xl border border-[var(--console-border)] bg-[var(--console-surface)] p-4">
                <div className="mb-3 text-xs font-semibold text-[var(--console-fg)]">{c.scheduler.tierMatrix}</div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {[
                    {
                      tier: "healthy" as HealthTier,
                      count: 124,
                      cap: "MaxConcurrency (100%)",
                      descZh: "优先参与调度，支持按评分加权轮询与会话亲和",
                      descEn: "Preferred tier with score-weighted routing & sticky affinity",
                    },
                    {
                      tier: "warm" as HealthTier,
                      count: 9,
                      cap: "max(1, base / 2)",
                      descZh: "轻度压力下自动收缩一半并发，平滑消化波动",
                      descEn: "Automatically halves concurrency cap under soft upstream pressure",
                    },
                    {
                      tier: "risky" as HealthTier,
                      count: 4,
                      cap: "Fixed 1",
                      descZh: "仅放行单并发探测请求，连续成功后自动恢复",
                      descEn: "Single-slot probe traffic only until consecutive health recovery",
                    },
                    {
                      tier: "banned" as HealthTier,
                      count: 1,
                      cap: "0 (Paused)",
                      descZh: "暂停业务路由，后台低频周期探测自动摘除异常",
                      descEn: "Excluded from live traffic; low-frequency background recovery probes",
                    },
                  ].map((item) => {
                    const st = tierStyle(item.tier);
                    return (
                      <div key={item.tier} className="rounded-lg border border-[var(--console-border)] bg-[var(--console-bg)] p-3">
                        <div className="flex items-center justify-between">
                          <span
                            className="rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold"
                            style={{ backgroundColor: st.bg, color: st.text }}
                          >
                            {item.tier}
                          </span>
                          <span className="font-mono text-xs font-bold text-[var(--console-fg)]">{item.count} accs</span>
                        </div>
                        <div className="mt-2 font-mono text-[11px] text-[var(--console-accent)]">{item.cap}</div>
                        <p className="mt-1 text-[11px] leading-relaxed text-[var(--console-fg3)]">
                          {language === "zh" ? item.descZh : item.descEn}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Runtime Telemetry */}
              <div className="rounded-xl border border-[var(--console-border)] bg-[var(--console-surface)] p-4">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[var(--console-fg)]">
                  <Cpu className="h-3.5 w-3.5 text-[var(--console-accent)]" />
                  {c.scheduler.runtimeTitle}
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {[
                    { k: "Go Heap", v: "114 MB", sub: "GC 1.8ms" },
                    { k: "Goroutines", v: "248", sub: "WS Pool 42" },
                    { k: "Context Cache", v: "94.2%", sub: "Redis 7" },
                    { k: "Proxy Pool", v: "16 / 16", sub: "Sticky OK" },
                  ].map((metric) => (
                    <div key={metric.k} className="rounded-lg bg-[var(--console-bg)] p-2.5 ring-1 ring-[var(--console-border)]">
                      <div className="text-[10px] text-[var(--console-fg3)]">{metric.k}</div>
                      <div className="mt-1 font-mono text-sm font-bold text-[var(--console-fg)]">{metric.v}</div>
                      <div className="mt-0.5 font-mono text-[10px] text-[var(--console-healthy-text)]">{metric.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {scene === "apikeys" && (
            <motion.div
              key="apikeys"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[var(--console-fg)]">{c.apikeys.title}</h3>
                  <p className="text-xs text-[var(--console-fg3)]">{c.apikeys.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={handleCreateKey}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--console-accent)] px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {c.apikeys.createBtn}
                </button>
              </div>

              <div className="space-y-2.5">
                {apiKeys.map((item) => {
                  const pct = Math.min(100, Math.round((item.usedUsd / item.limitUsd) * 100));
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[var(--console-border)] bg-[var(--console-surface)] p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-xs font-semibold text-[var(--console-fg)]">{item.name}</div>
                          <div className="mt-1 flex items-center gap-2">
                            <code className="rounded bg-[var(--console-subtle)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--console-fg2)]">
                              {item.maskedKey}
                            </code>
                            <button
                              type="button"
                              onClick={() => handleCopyKey(item.maskedKey)}
                              className="text-[var(--console-fg3)] hover:text-[var(--console-accent)]"
                              aria-label="Copy key"
                            >
                              <Copy className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {item.channels.map((chName) => (
                            <span
                              key={chName}
                              className="rounded-full bg-[var(--console-selected)] px-2 py-0.5 text-[10px] font-medium text-[var(--console-selected-text)]"
                            >
                              {chName}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <div>
                          <div className="mb-1 flex justify-between text-[11px]">
                            <span className="text-[var(--console-fg3)]">{c.apikeys.quotaLabel}</span>
                            <span className="font-mono font-semibold text-[var(--console-fg)]">
                              ${item.usedUsd.toFixed(2)} / ${item.limitUsd.toFixed(2)}
                            </span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-[var(--console-subtle)]">
                            <div
                              className="h-full rounded-full bg-[var(--console-accent)]"
                              style={{ width: `${Math.max(4, pct)}%` }}
                            />
                          </div>
                        </div>
                        <div className="flex items-center justify-between rounded-lg bg-[var(--console-bg)] px-3 py-1.5 text-[11px]">
                          <span className="text-[var(--console-fg3)]">{c.apikeys.weeklyBudget}</span>
                          <span className="font-mono font-medium text-[var(--console-fg)]">
                            {item.weeklyReqs} · ↺ {item.resetIn}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {scene === "studio" && (
            <motion.div
              key="studio"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="space-y-4"
            >
              <div>
                <h3 className="text-base font-bold text-[var(--console-fg)]">{c.studio.title}</h3>
                <p className="text-xs text-[var(--console-fg3)]">{c.studio.subtitle}</p>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-[var(--console-border)] bg-[var(--console-surface)] p-4">
                  <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-[var(--console-fg)]">
                    <ShieldCheck className="h-4 w-4 text-emerald-500" />
                    {c.studio.promptFilterTitle}
                  </div>
                  <p className="mb-3 text-[11px] text-[var(--console-fg3)]">{c.studio.promptFilterDesc}</p>
                  <div className="space-y-2">
                    {guards.map((g) => (
                      <div
                        key={g.id}
                        className="flex items-center justify-between rounded-lg border border-[var(--console-border)] bg-[var(--console-bg)] px-3 py-2"
                      >
                        <div>
                          <div className="text-xs font-medium text-[var(--console-fg)]">
                            {language === "zh" ? g.nameZh : g.nameEn}
                          </div>
                          <div className="font-mono text-[10px] text-[var(--console-fg3)]">{g.hits} hits / 7d</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const nextState = !g.enabled;
                            setGuards((prev) => prev.map((row) => (row.id === g.id ? { ...row, enabled: nextState } : row)));
                            showToast(
                              c.studio.toggledToast
                                .replace("{name}", language === "zh" ? g.nameZh : g.nameEn)
                                .replace("{state}", nextState ? (language === "zh" ? "启用" : "enabled") : (language === "zh" ? "关闭" : "paused")),
                            );
                          }}
                          className={cn(
                            "relative h-5 w-9 rounded-full transition-colors",
                            g.enabled ? "bg-emerald-500" : "bg-[var(--console-border)]",
                          )}
                          aria-pressed={g.enabled}
                        >
                          <span
                            className={cn(
                              "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
                              g.enabled ? "left-[18px]" : "left-0.5",
                            )}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-[var(--console-border)] bg-[var(--console-surface)] p-4">
                  <div>
                    <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-[var(--console-fg)]">
                      <ImageIcon className="h-4 w-4 text-[var(--console-cyan)]" />
                      {c.studio.imageStudioTitle}
                    </div>
                    <p className="text-[11px] leading-relaxed text-[var(--console-fg3)]">{c.studio.imageStudioDesc}</p>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="rounded-lg bg-gradient-to-br from-blue-500/15 via-cyan-500/10 to-violet-500/15 p-3 ring-1 ring-[var(--console-border)]">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-mono font-semibold text-[var(--console-fg)]">POST /v1/images/jobs</span>
                        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-500">
                          4K cover
                        </span>
                      </div>
                      <p className="mt-1.5 font-mono text-[10px] text-[var(--console-fg2)]">
                        model: "gpt-image-1.5" · upscale_fit: "cover" · async gallery
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-[var(--console-healthy-text)]">
                      <Check className="h-3.5 w-3.5" />
                      <span>{c.studio.guardEnabled} · /image-studio · /key-usage · /account-portal</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating In-Console Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.16 }}
              className="absolute bottom-3 right-3 z-20 flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-xl border border-[var(--console-border)] bg-[var(--console-surface)] px-3.5 py-2 text-xs font-medium text-[var(--console-fg)] shadow-xl"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
              <span className="truncate">{toast.text}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
