import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Camera, KeyRound, LayoutDashboard, MonitorPlay, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/useLanguage";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ConsoleWindow } from "@/components/console/ConsoleWindow";
import type { ConsoleScene } from "@/components/console/demoData";

export function DemoSection() {
  const { t } = useLanguage();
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
  ];

  const shots = t.demo.screenshotCaptions;
  const currentShot = shots[activeShot] ?? shots[0];

  return (
    <section id="demo" className="section-y overflow-hidden bg-muted/40">
      <div className="container">
        <SectionHeader
          title={t.demo.title}
          subtitle={t.demo.subtitle}
          className="mb-8 md:mb-12"
        >
          {/* Mode Switcher */}
          <div className="mt-6 inline-flex rounded-full border border-border bg-card p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode("interactive")}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-all",
                viewMode === "interactive"
                  ? "bg-primary text-primary-foreground shadow"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <MonitorPlay className="h-4 w-4" />
              {t.demo.modeInteractive}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("screenshots")}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-all",
                viewMode === "screenshots"
                  ? "bg-primary text-primary-foreground shadow"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Camera className="h-4 w-4" />
              {t.demo.modeScreenshots}
            </button>
          </div>
        </SectionHeader>

        {viewMode === "interactive" ? (
          <>
            {/* Interactive Scene Tabs */}
            <div className="mb-6 flex justify-center md:mb-8">
              <div className="inline-flex max-w-full gap-1 overflow-x-auto rounded-xl border border-border bg-card p-1.5 shadow-sm md:gap-2 md:p-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => jumpScene(tab.id)}
                    aria-pressed={activeScene === tab.id}
                    className={cn(
                      "flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all md:px-5 md:py-2.5",
                      activeScene === tab.id
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                  >
                    <tab.icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="relative mx-auto w-full max-w-[1040px]"
            >
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-blue-500/15 via-cyan-500/10 to-violet-500/15 blur-3xl" />
              <ConsoleWindow
                request={request}
                onSceneChange={handleSceneChange}
                className="relative h-[620px] rounded-2xl border border-border shadow-2xl md:h-[640px]"
              />
            </motion.div>
          </>
        ) : (
          <div className="mx-auto max-w-[1040px]">
            {/* Screenshot Picker Pills */}
            <div className="mb-6 flex flex-wrap justify-center gap-2">
              {shots.map((shot, idx) => (
                <button
                  key={shot.file}
                  type="button"
                  onClick={() => setActiveShot(idx)}
                  className={cn(
                    "rounded-lg border px-3.5 py-2 text-xs font-medium transition-all sm:text-sm",
                    activeShot === idx
                      ? "border-primary bg-primary text-primary-foreground shadow"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
                  )}
                >
                  {shot.title}
                </button>
              ))}
            </div>

            {/* Active Screenshot Frame */}
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
              <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-3">
                <div>
                  <div className="text-sm font-semibold text-foreground">{currentShot.title}</div>
                  <div className="text-xs text-muted-foreground">{currentShot.desc}</div>
                </div>
                <span className="hidden rounded-md bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground sm:inline">
                  {currentShot.file}
                </span>
              </div>
              <div className="bg-slate-950/5 p-2 sm:p-4 dark:bg-black/30">
                <img
                  src={`/screenshots/${currentShot.file}`}
                  alt={currentShot.title}
                  className="w-full rounded-xl border border-border/60 object-cover shadow-md"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
