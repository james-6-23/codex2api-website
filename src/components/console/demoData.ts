export type ConsoleScene = "dashboard" | "accounts" | "scheduler" | "apikeys" | "studio";
export type ChannelKey = "all" | "codex" | "claude" | "grok" | "antigravity" | "kiro" | "opencode";
export type HealthTier = "healthy" | "warm" | "risky" | "banned";
export type SchedulerMode = "round_robin" | "remaining_quota" | "fill_first";
export type SchedulerEngine = "legacy" | "shadow" | "indexed";
export type TimeRangeKey = "1h" | "6h" | "24h" | "7d" | "30d";

export interface DemoAccount {
  id: string;
  email: string;
  channel: Exclude<ChannelKey, "all">;
  plan: string;
  tier: HealthTier;
  score: number;
  concurrency: string;
  window5hPct: number;
  window5hUsd: string;
  window7dPct: number;
  window7dUsd: string;
  latencyMs: number;
}

export interface DemoApiKey {
  id: string;
  name: string;
  maskedKey: string;
  channels: string[];
  usedUsd: number;
  limitUsd: number;
  weeklyReqs: string;
  resetIn: string;
}

export const CHANNEL_META: Record<
  Exclude<ChannelKey, "all">,
  { label: string; color: string; bg: string }
> = {
  codex: { label: "Codex", color: "var(--console-ch-codex)", bg: "var(--console-ch-codex-bg)" },
  claude: { label: "Claude", color: "var(--console-ch-claude)", bg: "var(--console-ch-claude-bg)" },
  grok: { label: "Grok", color: "var(--console-ch-grok)", bg: "var(--console-ch-grok-bg)" },
  antigravity: {
    label: "Antigravity",
    color: "var(--console-ch-antigravity)",
    bg: "var(--console-ch-antigravity-bg)",
  },
  kiro: { label: "Kiro", color: "var(--console-ch-kiro)", bg: "var(--console-ch-kiro-bg)" },
  opencode: { label: "OpenCode", color: "var(--console-ch-opencode)", bg: "var(--console-ch-opencode-bg)" },
};

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: "acc-1",
    email: "prod-codex-01@***.dev",
    channel: "codex",
    plan: "Pro",
    tier: "healthy",
    score: 99,
    concurrency: "4 / 8",
    window5hPct: 24,
    window5hUsd: "$14.20",
    window7dPct: 38,
    window7dUsd: "$86.40",
    latencyMs: 284,
  },
  {
    id: "acc-2",
    email: "claude-oauth-04@***.ai",
    channel: "claude",
    plan: "Max 20x",
    tier: "healthy",
    score: 97,
    concurrency: "3 / 6",
    window5hPct: 41,
    window5hUsd: "$22.85",
    window7dPct: 52,
    window7dUsd: "$142.10",
    latencyMs: 318,
  },
  {
    id: "acc-3",
    email: "ag-cloudcode-02@***.io",
    channel: "antigravity",
    plan: "OAuth",
    tier: "healthy",
    score: 95,
    concurrency: "2 / 6",
    window5hPct: 18,
    window5hUsd: "$6.40",
    window7dPct: 29,
    window7dUsd: "$41.90",
    latencyMs: 245,
  },
  {
    id: "acc-4",
    email: "kiro-builder-09@***.aws",
    channel: "kiro",
    plan: "Builder ID",
    tier: "warm",
    score: 81,
    concurrency: "2 / 3",
    window5hPct: 68,
    window5hUsd: "$18.10",
    window7dPct: 64,
    window7dUsd: "$94.50",
    latencyMs: 412,
  },
  {
    id: "acc-5",
    email: "grok-imagine-03@***.x",
    channel: "grok",
    plan: "SuperGrok",
    tier: "healthy",
    score: 94,
    concurrency: "1 / 4",
    window5hPct: 31,
    window5hUsd: "$9.75",
    window7dPct: 44,
    window7dUsd: "$53.20",
    latencyMs: 356,
  },
  {
    id: "acc-6",
    email: "zen-pool-07@***.sh",
    channel: "opencode",
    plan: "Zen",
    tier: "healthy",
    score: 96,
    concurrency: "2 / 6",
    window5hPct: 15,
    window5hUsd: "$4.80",
    window7dPct: 22,
    window7dUsd: "$27.60",
    latencyMs: 268,
  },
  {
    id: "acc-7",
    email: "codex-team-19@***.org",
    channel: "codex",
    plan: "Team",
    tier: "risky",
    score: 62,
    concurrency: "1 / 1",
    window5hPct: 92,
    window5hUsd: "$31.40",
    window7dPct: 87,
    window7dUsd: "$168.00",
    latencyMs: 690,
  },
];

export const INITIAL_API_KEYS: DemoApiKey[] = [
  {
    id: "key-1",
    name: "Engineering Codex CLI",
    maskedKey: "sk-c2a-prod-••••••8f21",
    channels: ["Codex", "Claude", "Kiro"],
    usedUsd: 64.2,
    limitUsd: 200,
    weeklyReqs: "4,820 / 15,000",
    resetIn: "3d 14h",
  },
  {
    id: "key-2",
    name: "Design Image Studio",
    maskedKey: "sk-c2a-img-••••••3a9c",
    channels: ["Codex", "Grok"],
    usedUsd: 28.5,
    limitUsd: 80,
    weeklyReqs: "612 / 2,000",
    resetIn: "5d 02h",
  },
  {
    id: "key-3",
    name: "CI Review Agents",
    maskedKey: "sk-c2a-ci-••••••e714",
    channels: ["Antigravity", "OpenCode"],
    usedUsd: 19.4,
    limitUsd: 100,
    weeklyReqs: "2,190 / 10,000",
    resetIn: "1d 19h",
  },
];

export const RANGE_TELEMETRY: Record<
  TimeRangeKey,
  {
    requests: string;
    ttft: string;
    tokens: string;
    successRate: string;
    points: number[];
  }
> = {
  "1h": {
    requests: "2,418",
    ttft: "286ms",
    tokens: "18.4M",
    successRate: "99.7%",
    points: [32, 46, 41, 58, 64, 52, 71, 79, 68, 84, 77, 91],
  },
  "6h": {
    requests: "14,890",
    ttft: "298ms",
    tokens: "112.6M",
    successRate: "99.6%",
    points: [40, 51, 48, 62, 74, 69, 82, 76, 88, 92, 85, 95],
  },
  "24h": {
    requests: "48,920",
    ttft: "312ms",
    tokens: "384.2M",
    successRate: "99.4%",
    points: [28, 36, 54, 72, 84, 79, 91, 86, 77, 89, 94, 88],
  },
  "7d": {
    requests: "312.4k",
    ttft: "324ms",
    tokens: "2.41B",
    successRate: "99.3%",
    points: [45, 58, 62, 71, 68, 83, 89, 80, 92, 87, 95, 91],
  },
  "30d": {
    requests: "1.28M",
    ttft: "331ms",
    tokens: "9.86B",
    successRate: "99.2%",
    points: [35, 44, 52, 60, 67, 73, 78, 82, 85, 90, 88, 96],
  },
};

export const TOP_MODELS = [
  { name: "gpt-5.4-codex", pct: 42, color: "var(--console-accent)" },
  { name: "claude-sonnet-4-6", pct: 26, color: "var(--console-ch-claude)" },
  { name: "gemini-2.5-pro", pct: 15, color: "var(--console-cyan)" },
  { name: "grok-4 / imagine", pct: 10, color: "var(--console-violet)" },
  { name: "opencode-zen", pct: 7, color: "var(--console-healthy-text)" },
];
