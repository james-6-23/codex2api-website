import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Camera, KeyRound, LayoutDashboard, MonitorPlay, Sparkles, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/useLanguage";
import { ConsoleWindow } from "@/components/console/ConsoleWindow";
import type { ConsoleScene } from "@/components/console/demoData";

export function DemoSection() {
  const { language, t } = useLanguage();
  const [viewMode, setViewMode] = useState<"interactive" | "screenshots">("interactive");
  const [activeScene, setActiveScene] = useState<ConsoleScene>("dashboard");
  const [request, setRequest] = useState<{ scene: ConsoleScene; nonce: number }>();
  const [activeShot, setActiveShot] = useState(0);

  const jumpScene = (scene: ConsoleScene) => {
    setViewMode("interactive");
    setRequest((prev) => ({ scene, nonce: (prev?.nonce ?? 0) + 1 }));
  };

  const handleSceneChange = useCallback((scene: ConsoleScene) => {
    setActiveScene(scene);
  }, []);

  const tabs: Array<{ id: ConsoleScene; label: string; icon: typeof LayoutDashboard }> = [
    { id: "dashboard", label: t.demo.tabs.dashboard, icon: LayoutDashboard },
    { id: "accounts", label: t.demo.tabs.accounts, icon: Users },
    { id: "scheduler", label: t.demo.tabs.scheduler, icon: Activity },
    { id: "apikeys", label: t.demo.tabs.apikeys, icon: KeyRound },
    { id: "studio", label: language === "zh" ? "生图与防护" : "Studio & Guard", icon: Sparkles },
  ];

  const shots = t.demo.screenshotCaptions;
  const currentShot = shots[activeShot] ?? shots[0];

  return (
    <section id="demo" className="relative pb-20 pt-2 md:pb-28">
      <div className="container max-w-6xl">
        {/* Elevated Prism-Halo Showcase Frame */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Ambient Prism Glow */}
          <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[36px] bg-gradient-to-r from-blue-500/20 via-cyan-400/15 to-violet-500/20 blur-3xl dark:from-blue-500/25 dark:via-cyan-400/15 dark:to-violet-500/25" />

          <div className="overflow-hidden rounded-[26px] border border-border/90 bg-card/90 p-2 shadow-2xl backdrop-blur-xl sm:p-3">
            {/* Integrated Stage Control Bar */}
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/70 bg-muted/50 px-3 py-2 sm:px-4">
              {/* Left: Mode Toggle */}
              <div className="inline-flex rounded-xl border border-border/80 bg-background p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode("interactive")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all",
                    viewMode === "interactive"
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <MonitorPlay className="h-3.5 w-3.5" />
                  {t.demo.modeInteractive}
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("screenshots")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all",
                    viewMode === "screenshots"
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Camera className="h-3.5 w-3.5" />
                  {t.demo.modeScreenshots}
                </button>
              </div>

              {/* Right: Scene Pills or Screenshot Picker */}
              {viewMode === "interactive" ? (
                <div className="flex max-w-full items-center gap-1 overflow-x-auto">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => jumpScene(tab.id)}
                      className={cn(
                        "flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                        activeScene === tab.id
                          ? "bg-background font-semibold text-primary shadow-sm ring-1 ring-border"
                          : "text-muted-foreground hover:bg-background/60 hover:text-foreground",
                      )}
                    >
                      <tab.icon className="h-3.5 w-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex max-w-full items-center gap-1 overflow-x-auto">
                  {shots.map((shot, idx) => (
                    <button
                      key={shot.file}
                      type="button"
                      onClick={() => setActiveShot(idx)}
                      className={cn(
                        "shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all",
                        activeShot === idx
                          ? "bg-background font-semibold text-primary shadow-sm ring-1 ring-border"
                          : "text-muted-foreground hover:bg-background/60 hover:text-foreground",
                      )}
                    >
                      {shot.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Stage Viewport */}
            {viewMode === "interactive" ? (
              <ConsoleWindow
                request={request}
                onSceneChange={handleSceneChange}
                className="h-[600px] rounded-2xl border border-border/80 md:h-[630px]"
              />
            ) : (
              <div className="overflow-hidden rounded-2xl border border-border/80 bg-background">
                <div className="flex items-center justify-between border-b border-border/70 bg-muted/30 px-4 py-2.5">
                  <div>
                    <div className="text-sm font-semibold text-foreground">{currentShot.title}</div>
                    <div className="text-xs text-muted-foreground">{currentShot.desc}</div>
                  </div>
                  <span className="hidden rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline">
                    /admin/ · {currentShot.file}
                  </span>
                </div>
                <div className="bg-slate-950/5 p-2 sm:p-4 dark:bg-black/30">
                  <img
                    src={`/screenshots/${currentShot.file}`}
                    alt={currentShot.title}
                    className="w-full rounded-xl border border-border/70 object-cover shadow-md"
                  />
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
