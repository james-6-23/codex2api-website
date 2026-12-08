import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
import type { Language } from "@/i18n/routes";
import { translations } from "@/i18n/translations";
import { ChannelIconReact } from "./ChannelIconReact";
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
  lang: Language;
  latestVersion: string;
  scene: ConsoleScene;
  onSceneChange: (scene: ConsoleScene) => void;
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

export function ConsoleWindow({ lang, latestVersion, scene, onSceneChange }: ConsoleWindowProps) {
  const c = translations[lang].demo.console;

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
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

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
    }, 280);
  };

  const handleCreateKey = () => {
    const suffix = Math.random().toString(16).slice(2, 6);
    const nextKey: DemoApiKey = {
      id: `key-${Date.now()}`,
      name: lang === "zh" ? `演示密钥 #${apiKeys.length + 1}` : `Demo Scoped Key #${apiKeys.length + 1}`,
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
    <div className="c2a-console" style={{ minHeight: 510, maxHeight: 560, maxWidth: "100%", minWidth: 0 }}>
      {/* Left Sidebar */}
      <aside className={`c2a-console__aside${collapsed ? " is-collapsed" : ""}`}>
        <div className="c2a-console__dots" style={{ justifyContent: collapsed ? "center" : "flex-start" }}>
          <span className="c2a-console__dot" />
          <span className="c2a-console__dot" />
          <span className="c2a-console__dot" />
        </div>

        <div className="c2a-console__brand" style={{ justifyContent: collapsed ? "center" : "space-between" }}>
          <div className="c2a-hide-sm c2a-hide-collapsed" style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: 13.5, color: "var(--console-fg)" }}>Codex2API</div>
            <div className="mono" style={{ fontSize: 10, color: "var(--console-fg3)" }}>
              v{latestVersion} · Admin
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label="Toggle sidebar"
            className="c2a-btn c2a-hide-sm"
            style={{ padding: 4, border: 0, background: "transparent" }}
          >
            {collapsed ? <ChevronsRight size={14} /> : <ChevronsLeft size={14} />}
          </button>
        </div>

        <nav className="c2a-console__nav">
          {navItems.map((item) => {
            const active = scene === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSceneChange(item.id)}
                className={`c2a-console__nav-btn${active ? " is-active" : ""}`}
                style={{ justifyContent: collapsed ? "center" : undefined }}
                title={item.label}
              >
                <Icon size={15} style={{ flexShrink: 0 }} />
                <span className="c2a-hide-sm c2a-hide-collapsed" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        <div style={{ borderTop: "1px solid var(--console-border)", padding: 10 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: collapsed ? "center" : "space-between",
              gap: 6,
              padding: "6px 8px",
              borderRadius: 5,
              background: "var(--console-surface)",
              border: "1px solid var(--console-border)",
              fontSize: 11,
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--console-healthy-text)", fontWeight: 500 }}>
              <span style={{ width: 7, height: 7, borderRadius: 99, background: "var(--console-healthy-text)" }} />
              <span className="c2a-hide-sm c2a-hide-collapsed">{c.online}</span>
            </span>
            <span className="mono c2a-hide-sm c2a-hide-collapsed" style={{ fontSize: 10, color: "var(--console-fg3)" }}>
              {schedulerEngine}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="c2a-console__main">
        {scene === "dashboard" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "var(--console-fg)" }}>{c.dashboard.title}</div>
                <div style={{ fontSize: 11.5, color: "var(--console-fg3)" }}>{c.dashboard.subtitle}</div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, minWidth: 0 }}>
                <div
                  style={{
                    display: "inline-flex",
                    border: "1px solid var(--console-border)",
                    borderRadius: 5,
                    background: "var(--console-surface)",
                    padding: 2,
                  }}
                >
                  {(["1h", "6h", "24h", "7d", "30d"] as TimeRangeKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setRange(key)}
                      className="mono"
                      style={{
                        border: 0,
                        borderRadius: 4,
                        padding: "3px 7px",
                        fontSize: 10.5,
                        cursor: "pointer",
                        background: range === key ? "var(--console-fg)" : "transparent",
                        color: range === key ? "var(--console-bg)" : "var(--console-fg3)",
                      }}
                    >
                      {key}
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => showToast(c.dashboard.refreshedToast)} className="c2a-btn">
                  <RefreshCw size={12} />
                  <span>{c.dashboard.refresh}</span>
                </button>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(135px, 100%), 1fr))", gap: 10 }}>
              {[
                { label: c.dashboard.totalAccounts, value: "138", sub: "6 Channels", tone: "var(--console-accent)" },
                { label: c.dashboard.healthyPool, value: "124", sub: "89.9% Healthy", tone: "var(--console-healthy-text)" },
                { label: c.dashboard.todayRequests, value: telemetry.requests, sub: telemetry.successRate, tone: "var(--console-cyan)" },
                { label: c.dashboard.avgTtft, value: telemetry.ttft, sub: `${telemetry.tokens} tok`, tone: "var(--console-violet)" },
              ].map((kpi) => (
                <div key={kpi.label} className="c2a-panel">
                  <div style={{ fontSize: 11, color: "var(--console-fg3)" }}>{kpi.label}</div>
                  <div className="mono" style={{ marginTop: 6, fontSize: 19, fontWeight: 600, color: "var(--console-fg)" }}>
                    {kpi.value}
                  </div>
                  <div className="mono" style={{ marginTop: 3, fontSize: 10.5, color: kpi.tone }}>
                    {kpi.sub}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: 10 }}>
              <div className="c2a-panel">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontSize: 12, fontWeight: 600 }}>{c.dashboard.reqTrend}</span>
                  <span
                    className="mono"
                    style={{
                      fontSize: 10,
                      padding: "2px 7px",
                      borderRadius: 99,
                      background: "var(--console-healthy-bg)",
                      color: "var(--console-healthy-text)",
                    }}
                  >
                    OK {telemetry.successRate}
                  </span>
                </div>
                <svg viewBox="0 0 360 118" style={{ width: "100%", height: 122, display: "block", overflow: "visible" }}>
                  <defs>
                    <linearGradient id="c2aEditorialArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--console-accent)" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="var(--console-accent)" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>
                  {[25, 55, 85].map((y) => (
                    <line key={y} x1="0" y1={y} x2="360" y2={y} stroke="var(--console-border)" strokeDasharray="3 4" />
                  ))}
                  <path d={chart.area} fill="url(#c2aEditorialArea)" />
                  <path d={chart.line} fill="none" stroke="var(--console-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="mono" style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 10, color: "var(--console-fg3)" }}>
                  <span>T-11</span>
                  <span>T-6</span>
                  <span>Now ({range})</span>
                </div>
              </div>

              <div className="c2a-panel">
                <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 10 }}>{c.dashboard.modelShare}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {TOP_MODELS.map((model) => (
                    <div key={model.name}>
                      <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 4 }}>
                        <span style={{ color: "var(--console-fg2)" }}>{model.name}</span>
                        <span style={{ fontWeight: 600 }}>{model.pct}%</span>
                      </div>
                      <div style={{ height: 5, borderRadius: 99, background: "var(--console-subtle)", overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${model.pct}%`, background: model.color, opacity: 0.85 }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(105px, 100%), 1fr))", gap: 8 }}>
              {(Object.keys(CHANNEL_META) as Array<Exclude<ChannelKey, "all">>).map((ch, idx) => {
                const counts = [48, 26, 14, 19, 17, 14];
                const meta = CHANNEL_META[ch];
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => {
                      setChannelFilter(ch);
                      onSceneChange("accounts");
                    }}
                    className="c2a-panel"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      padding: "9px 10px",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11, color: "var(--console-fg2)", fontWeight: 500 }}>
                      <ChannelIconReact channel={ch} size={13} />
                      {meta.label}
                    </span>
                    <span className="mono" style={{ marginTop: 4, fontSize: 14, fontWeight: 600, color: "var(--console-fg)" }}>
                      {counts[idx]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {scene === "accounts" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{c.accounts.title}</div>
                <div style={{ fontSize: 11.5, color: "var(--console-fg3)" }}>{c.accounts.subtitle}</div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 4 }}>
                {(["round_robin", "remaining_quota", "fill_first"] as SchedulerMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setSchedulerMode(mode);
                      showToast(c.accounts.modeChangedToast.replace("{mode}", mode));
                    }}
                    className={`c2a-btn mono${schedulerMode === mode ? " c2a-btn--primary" : ""}`}
                    style={{ fontSize: 10.5 }}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
              <button
                type="button"
                onClick={() => setChannelFilter("all")}
                className={`c2a-btn${channelFilter === "all" ? " c2a-btn--primary" : ""}`}
                style={{ borderRadius: 99, fontSize: 11 }}
              >
                {c.accounts.allChannels} ({DEMO_ACCOUNTS.length})
              </button>
              {(Object.keys(CHANNEL_META) as Array<Exclude<ChannelKey, "all">>).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setChannelFilter(ch)}
                  className={`c2a-btn${channelFilter === ch ? " c2a-btn--primary" : ""}`}
                  style={{ borderRadius: 99, fontSize: 11 }}
                >
                  {CHANNEL_META[ch].label}
                </button>
              ))}
            </div>

            <div className="c2a-panel" style={{ padding: 0, overflowX: "auto", WebkitOverflowScrolling: "touch", maxWidth: "100%", minWidth: 0 }}>
              <div style={{ minWidth: 540 }}>
                <div
                  className="mono"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1.6fr 0.8fr 0.9fr 1.3fr 0.65fr",
                    gap: 8,
                    padding: "8px 12px",
                    borderBottom: "1px solid var(--console-border)",
                    background: "var(--console-sidebar)",
                    fontSize: 10,
                    color: "var(--console-fg3)",
                    textTransform: "uppercase",
                  }}
                >
                  <span>{c.accounts.colAccount}</span>
                  <span>{c.accounts.colTier}</span>
                  <span>{c.accounts.colScore}</span>
                  <span>{c.accounts.colWindow}</span>
                  <span style={{ textAlign: "right" }}>{c.accounts.colAction}</span>
                </div>

                {filteredAccounts.map((acc) => {
                  const ch = CHANNEL_META[acc.channel];
                  const st = tierStyle(acc.tier);
                  return (
                    <div
                      key={acc.id}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1.6fr 0.8fr 0.9fr 1.3fr 0.65fr",
                        alignItems: "center",
                        gap: 8,
                        padding: "9px 12px",
                        borderBottom: "1px solid var(--console-border)",
                        fontSize: 11.5,
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div className="mono" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontWeight: 500 }}>
                          {acc.email}
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 3 }}>
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 4,
                              padding: "1px 6px",
                              borderRadius: 4,
                              fontSize: 10,
                              fontWeight: 600,
                              background: ch.bg,
                              color: ch.color,
                            }}
                          >
                            <ChannelIconReact channel={acc.channel} size={11} />
                            {ch.label}
                          </span>
                          <span style={{ fontSize: 10, color: "var(--console-fg3)" }}>{acc.plan}</span>
                        </div>
                      </div>

                      <div>
                        <span
                          className="mono"
                          style={{
                            display: "inline-block",
                            padding: "2px 7px",
                            borderRadius: 99,
                            fontSize: 10,
                            fontWeight: 600,
                            background: st.bg,
                            color: st.text,
                          }}
                        >
                          {st.label}
                        </span>
                      </div>

                      <div className="mono" style={{ fontSize: 11 }}>
                        <div style={{ fontWeight: 600 }}>{acc.score} pts</div>
                        <div style={{ fontSize: 10, color: "var(--console-fg3)" }}>conc {acc.concurrency}</div>
                      </div>

                      <div className="mono" style={{ fontSize: 10 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                          <span style={{ color: "var(--console-fg3)" }}>5h {acc.window5hUsd}</span>
                          <span>{acc.window5hPct}%</span>
                        </div>
                        <div style={{ height: 4, borderRadius: 99, background: "var(--console-subtle)", overflow: "hidden" }}>
                          <div
                            style={{
                              height: "100%",
                              width: `${acc.window5hPct}%`,
                              background:
                                acc.window5hPct > 85
                                  ? "var(--console-risky-text)"
                                  : acc.window5hPct > 60
                                    ? "var(--console-warm-text)"
                                    : "var(--console-healthy-text)",
                            }}
                          />
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3, color: "var(--console-fg3)" }}>
                          <span>7d {acc.window7dUsd}</span>
                          <span>{acc.window7dPct}%</span>
                        </div>
                      </div>

                      <div style={{ textAlign: "right" }}>
                        <button
                          type="button"
                          onClick={() => handleProbe(acc.id, acc.latencyMs, acc.score)}
                          className="c2a-btn"
                          style={{ fontSize: 11 }}
                        >
                          <Zap size={11} style={{ opacity: probingId === acc.id ? 0.5 : 1 }} />
                          {c.accounts.testBtn}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {scene === "scheduler" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{c.scheduler.title}</div>
                <div style={{ fontSize: 11.5, color: "var(--console-fg3)" }}>{c.scheduler.subtitle}</div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 5, minWidth: 0 }}>
                <span style={{ fontSize: 11, color: "var(--console-fg3)" }}>{c.scheduler.engineLabel}:</span>
                {(["legacy", "shadow", "indexed"] as SchedulerEngine[]).map((eng) => (
                  <button
                    key={eng}
                    type="button"
                    onClick={() => {
                      setSchedulerEngine(eng);
                      showToast(c.scheduler.engineChangedToast.replace("{engine}", eng));
                    }}
                    className={`c2a-btn mono${schedulerEngine === eng ? " c2a-btn--primary" : ""}`}
                    style={{ fontSize: 11 }}
                  >
                    {eng}
                  </button>
                ))}
              </div>
            </div>

            <div className="c2a-panel">
              <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 10 }}>{c.scheduler.tierMatrix}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: 9 }}>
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
                    <div
                      key={item.tier}
                      style={{
                        border: "1px solid var(--console-border)",
                        background: "var(--console-bg)",
                        borderRadius: 5,
                        padding: 10,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span
                          className="mono"
                          style={{
                            padding: "2px 7px",
                            borderRadius: 99,
                            fontSize: 10.5,
                            fontWeight: 600,
                            background: st.bg,
                            color: st.text,
                          }}
                        >
                          {item.tier}
                        </span>
                        <span className="mono" style={{ fontSize: 11, fontWeight: 600 }}>
                          {item.count} accs
                        </span>
                      </div>
                      <div className="mono" style={{ marginTop: 7, fontSize: 11, color: "var(--console-accent)" }}>
                        {item.cap}
                      </div>
                      <div style={{ marginTop: 4, fontSize: 11, color: "var(--console-fg3)" }}>
                        {lang === "zh" ? item.descZh : item.descEn}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="c2a-panel">
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, marginBottom: 10 }}>
                <Cpu size={14} style={{ color: "var(--console-accent)" }} />
                {c.scheduler.runtimeTitle}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(120px, 100%), 1fr))", gap: 8 }}>
                {[
                  { k: "Go Heap", v: "114 MB", sub: "GC 1.8ms" },
                  { k: "Goroutines", v: "248", sub: "WS Pool 42" },
                  { k: "Context Cache", v: "94.2%", sub: "Redis 7" },
                  { k: "Proxy Pool", v: "16 / 16", sub: "Sticky OK" },
                ].map((metric) => (
                  <div
                    key={metric.k}
                    style={{
                      background: "var(--console-bg)",
                      border: "1px solid var(--console-border)",
                      borderRadius: 5,
                      padding: 9,
                    }}
                  >
                    <div style={{ fontSize: 10, color: "var(--console-fg3)" }}>{metric.k}</div>
                    <div className="mono" style={{ marginTop: 4, fontSize: 14, fontWeight: 600 }}>
                      {metric.v}
                    </div>
                    <div className="mono" style={{ marginTop: 2, fontSize: 10, color: "var(--console-healthy-text)" }}>
                      {metric.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {scene === "apikeys" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{c.apikeys.title}</div>
                <div style={{ fontSize: 11.5, color: "var(--console-fg3)" }}>{c.apikeys.subtitle}</div>
              </div>
              <button type="button" onClick={handleCreateKey} className="c2a-btn c2a-btn--primary">
                <Plus size={13} />
                {c.apikeys.createBtn}
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {apiKeys.map((item) => {
                const pct = Math.min(100, Math.round((item.usedUsd / item.limitUsd) * 100));
                return (
                  <div key={item.id} className="c2a-panel">
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                      <div style={{ minWidth: 0, maxWidth: "100%" }}>
                        <div style={{ fontSize: 12.5, fontWeight: 600 }}>{item.name}</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4, minWidth: 0 }}>
                          <code
                            className="mono"
                            style={{
                              background: "var(--console-subtle)",
                              padding: "2px 6px",
                              borderRadius: 4,
                              fontSize: 11,
                              color: "var(--console-fg2)",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                              maxWidth: "100%",
                            }}
                          >
                            {item.maskedKey}
                          </code>
                          <button
                            type="button"
                            onClick={() => handleCopyKey(item.maskedKey)}
                            className="c2a-btn"
                            style={{ padding: "2px 5px", border: 0, background: "transparent" }}
                            aria-label="Copy key"
                          >
                            <Copy size={12} />
                          </button>
                        </div>
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                        {item.channels.map((chName) => (
                          <span
                            key={chName}
                            style={{
                              padding: "2px 7px",
                              borderRadius: 99,
                              fontSize: 10,
                              background: "var(--console-selected)",
                              color: "var(--console-selected-text)",
                            }}
                          >
                            {chName}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(190px, 100%), 1fr))", gap: 10, marginTop: 10 }}>
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 4 }}>
                          <span style={{ color: "var(--console-fg3)" }}>{c.apikeys.quotaLabel}</span>
                          <span className="mono" style={{ fontWeight: 600 }}>
                            ${item.usedUsd.toFixed(2)} / ${item.limitUsd.toFixed(2)}
                          </span>
                        </div>
                        <div style={{ height: 5, borderRadius: 99, background: "var(--console-subtle)", overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${Math.max(4, pct)}%`, background: "var(--console-accent)" }} />
                        </div>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          background: "var(--console-bg)",
                          border: "1px solid var(--console-border)",
                          borderRadius: 5,
                          padding: "5px 10px",
                          fontSize: 11,
                        }}
                      >
                        <span style={{ color: "var(--console-fg3)" }}>{c.apikeys.weeklyBudget}</span>
                        <span className="mono">
                          {item.weeklyReqs} · ↺ {item.resetIn}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {scene === "studio" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{c.studio.title}</div>
              <div style={{ fontSize: 11.5, color: "var(--console-fg3)" }}>{c.studio.subtitle}</div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: 10 }}>
              <div className="c2a-panel">
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, marginBottom: 4 }}>
                  <ShieldCheck size={14} style={{ color: "var(--console-healthy-text)" }} />
                  {c.studio.promptFilterTitle}
                </div>
                <div style={{ fontSize: 11, color: "var(--console-fg3)", marginBottom: 10 }}>{c.studio.promptFilterDesc}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  {guards.map((g) => (
                    <div
                      key={g.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                        border: "1px solid var(--console-border)",
                        background: "var(--console-bg)",
                        borderRadius: 5,
                        padding: "7px 10px",
                      }}
                    >
                      <div>
                        <div style={{ fontSize: 11.5, fontWeight: 500 }}>{lang === "zh" ? g.nameZh : g.nameEn}</div>
                        <div className="mono" style={{ fontSize: 10, color: "var(--console-fg3)" }}>
                          {g.hits} hits / 7d
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-pressed={g.enabled}
                        onClick={() => {
                          const nextState = !g.enabled;
                          setGuards((prev) => prev.map((row) => (row.id === g.id ? { ...row, enabled: nextState } : row)));
                          showToast(
                            c.studio.toggledToast
                              .replace("{name}", lang === "zh" ? g.nameZh : g.nameEn)
                              .replace("{state}", nextState ? (lang === "zh" ? "启用" : "enabled") : lang === "zh" ? "关闭" : "paused"),
                          );
                        }}
                        className={`c2a-btn mono${g.enabled ? " c2a-btn--primary" : ""}`}
                        style={{ fontSize: 10.5 }}
                      >
                        {g.enabled ? "ON" : "OFF"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="c2a-panel" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, marginBottom: 4 }}>
                    <ImageIcon size={14} style={{ color: "var(--console-accent)" }} />
                    {c.studio.imageStudioTitle}
                  </div>
                  <div style={{ fontSize: 11.5, color: "var(--console-fg3)", lineHeight: 1.55 }}>{c.studio.imageStudioDesc}</div>
                </div>
                <div
                  style={{
                    marginTop: 14,
                    padding: 12,
                    borderRadius: 5,
                    border: "1px dashed var(--console-border)",
                    background: "var(--console-bg)",
                  }}
                >
                  <div className="mono" style={{ fontSize: 10.5, color: "var(--console-fg3)" }}>
                    POST /v1/images/jobs · upscale_fit=cover
                  </div>
                  <div style={{ marginTop: 8, display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {["gpt-image-1.5", "grok-imagine", "2K / 4K", "/image-studio"].map((tag) => (
                      <span
                        key={tag}
                        className="mono"
                        style={{
                          padding: "2px 7px",
                          borderRadius: 4,
                          fontSize: 10,
                          background: "var(--console-surface)",
                          border: "1px solid var(--console-border)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {toast && (
          <div key={toast.id} className="c2a-toast" role="status" aria-live="polite">
            <Check size={13} />
            <span>{toast.text}</span>
          </div>
        )}
      </div>
    </div>
  );
}
