import { useState } from "react";
import type { Language } from "@/i18n/routes";
import { translations } from "@/i18n/translations";
import { ConsoleWindow } from "./ConsoleWindow";
import type { ConsoleScene } from "./demoData";

interface ConsoleShowcaseProps {
  lang: Language;
  latestVersion: string;
}

export function ConsoleShowcase({ lang, latestVersion }: ConsoleShowcaseProps) {
  const t = translations[lang].demo;
  const [mode, setMode] = useState<"interactive" | "screenshots">("interactive");
  const [scene, setScene] = useState<ConsoleScene>("dashboard");
  const [shotIndex, setShotIndex] = useState(0);

  const sceneTabs: Array<{ id: ConsoleScene; label: string }> = [
    { id: "dashboard", label: t.tabs.dashboard },
    { id: "accounts", label: t.tabs.accounts },
    { id: "scheduler", label: t.tabs.scheduler },
    { id: "apikeys", label: t.tabs.apikeys },
    { id: "studio", label: t.console.nav.studio },
  ];

  const activeShot = t.screenshotCaptions[shotIndex] ?? t.screenshotCaptions[0];

  return (
    <div className="code-shell" style={{ borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-lg)" }}>
      {/* Hardware-Grade Control Header */}
      <div className="code-shell__bar">
        <div className="tab-strip" role="tablist" aria-label="Console preview mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "interactive"}
            className={`tab-btn${mode === "interactive" ? " is-active" : ""}`}
            onClick={() => setMode("interactive")}
          >
            {t.modeInteractive}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "screenshots"}
            className={`tab-btn${mode === "screenshots" ? " is-active" : ""}`}
            onClick={() => setMode("screenshots")}
          >
            {t.modeScreenshots}
          </button>
        </div>

        {mode === "interactive" ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem", minWidth: 0 }}>
            {sceneTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={scene === tab.id}
                onClick={() => setScene(tab.id)}
                className="mono"
                style={{
                  border: "1px solid",
                  borderColor: scene === tab.id ? "color-mix(in srgb, var(--accent) 48%, transparent)" : "transparent",
                  background: scene === tab.id ? "var(--console-selected)" : "transparent",
                  color: scene === tab.id ? "var(--console-selected-text)" : "var(--fg-muted)",
                  borderRadius: 6,
                  padding: "0.24rem 0.62rem",
                  fontSize: "0.73rem",
                  cursor: "pointer",
                  fontWeight: scene === tab.id ? 600 : 400,
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        ) : (
          <span className="mono" style={{ fontSize: "0.74rem", color: "var(--fg-muted)" }}>
            {String(shotIndex + 1).padStart(2, "0")} / {String(t.screenshotCaptions.length).padStart(2, "0")} · {activeShot.file}
          </span>
        )}
      </div>

      {/* Body */}
      {mode === "interactive" ? (
        <ConsoleWindow lang={lang} latestVersion={latestVersion} scene={scene} onSceneChange={setScene} />
      ) : (
        <div>
          <div style={{ background: "var(--bg)", padding: "clamp(0.75rem, 2vw, 1.5rem)", borderBottom: "1px solid var(--line)" }}>
            <img
              src={`/screenshots/${activeShot.file}`}
              alt={activeShot.title}
              loading="lazy"
              decoding="async"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                borderRadius: 8,
                border: "1px solid var(--line-strong)",
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", padding: "1rem 1.25rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "0.5rem" }}>
              <strong style={{ fontFamily: "var(--display)", fontWeight: 600, fontSize: "0.98rem", color: "var(--fg)" }}>
                {activeShot.title}
              </strong>
              <span style={{ fontSize: "0.88rem", color: "var(--fg-muted)" }}>{activeShot.desc}</span>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
              {t.screenshotCaptions.map((shot, idx) => (
                <button
                  key={shot.file}
                  type="button"
                  aria-pressed={shotIndex === idx}
                  onClick={() => setShotIndex(idx)}
                  className="mono"
                  style={{
                    border: "1px solid",
                    borderColor: shotIndex === idx ? "rgba(255, 255, 255, 0.2)" : "var(--line-strong)",
                    background: shotIndex === idx ? "#2563eb" : "var(--surface-2)",
                    color: shotIndex === idx ? "#ffffff" : "var(--fg-muted)",
                    borderRadius: 7,
                    padding: "0.28rem 0.68rem",
                    fontSize: "0.73rem",
                    cursor: "pointer",
                  }}
                >
                  {String(idx + 1).padStart(2, "0")} {shot.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
