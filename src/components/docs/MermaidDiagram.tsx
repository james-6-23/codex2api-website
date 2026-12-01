import { useEffect, useId, useState } from "react";
import { useTheme } from "next-themes";
import { Check, Code2, Copy, Eye, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { cn } from "@/lib/utils";

interface MermaidDiagramProps {
  code: string;
}

let mermaidModulePromise: Promise<typeof import("mermaid")> | null = null;
const loadMermaid = () => {
  mermaidModulePromise ??= import("mermaid");
  return mermaidModulePromise;
};

let renderSeq = 0;

export function MermaidDiagram({ code }: MermaidDiagramProps) {
  const { resolvedTheme } = useTheme();
  const reactId = useId().replace(/:/g, "");
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [showSource, setShowSource] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [copied, setCopied] = useState(false);

  const isDark = resolvedTheme === "dark";

  useEffect(() => {
    let active = true;
    setError(null);

    loadMermaid()
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "loose",
          fontFamily: "'Inter', 'PingFang SC', -apple-system, sans-serif",
          theme: isDark ? "dark" : "base",
          themeVariables: isDark
            ? {
                primaryColor: "#172554",
                primaryTextColor: "#f1f5f9",
                primaryBorderColor: "#3b82f6",
                lineColor: "#60a5fa",
                secondaryColor: "#131c31",
                tertiaryColor: "#0f172a",
                clusterBkg: "#0d1426",
                clusterBorder: "#263654",
                edgeLabelBackground: "#0f172a",
                fontSize: "13px",
              }
            : {
                primaryColor: "#eff6ff",
                primaryTextColor: "#0f172a",
                primaryBorderColor: "#3b82f6",
                lineColor: "#2563eb",
                secondaryColor: "#f8fafc",
                tertiaryColor: "#f1f5f9",
                clusterBkg: "#f8fafc",
                clusterBorder: "#cbd5e1",
                edgeLabelBackground: "#ffffff",
                fontSize: "13px",
              },
          flowchart: {
            htmlLabels: true,
            curve: "basis",
            padding: 16,
            useMaxWidth: true,
          },
        });

        renderSeq += 1;
        const diagramId = `mermaid-${reactId}-${renderSeq}`;
        const { svg: rendered } = await mermaid.render(diagramId, code.trim());
        if (active) {
          setSvg(rendered);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to render Mermaid diagram");
        }
      });

    return () => {
      active = false;
    };
  }, [code, isDark, reactId]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 bg-muted/40 px-3.5 py-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-primary" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Mermaid Diagram
          </span>
        </div>

        <div className="flex items-center gap-1">
          {!showSource && !error && (
            <div className="mr-1 flex items-center gap-0.5 rounded-lg border border-border/80 bg-background p-0.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.15).toFixed(2))))}
                className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label="Zoom out"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                className="px-1.5 font-mono text-[11px] text-muted-foreground hover:text-foreground"
                aria-label="Reset zoom"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.15).toFixed(2))))}
                className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label="Zoom in"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              {zoom !== 1 && (
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Reset"
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowSource((v) => !v)}
            className={cn(
              "inline-flex items-center gap-1 rounded-lg border border-border/80 bg-background px-2.5 py-1 text-xs font-medium transition-colors hover:bg-muted",
              showSource ? "text-primary" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {showSource ? <Eye className="h-3.5 w-3.5" /> : <Code2 className="h-3.5 w-3.5" />}
            <span>{showSource ? "Diagram" : "Source"}</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy Mermaid source"
            className="inline-flex items-center gap-1 rounded-lg border border-border/80 bg-background px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Body */}
      {showSource || error ? (
        <div className="p-4">
          {error && (
            <p className="mb-3 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
              {error}
            </p>
          )}
          <pre className="overflow-x-auto rounded-xl bg-muted/40 p-4 font-mono text-xs leading-relaxed text-foreground">
            <code>{code}</code>
          </pre>
        </div>
      ) : !svg ? (
        <div className="flex items-center justify-center py-14 text-xs text-muted-foreground">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />
        </div>
      ) : (
        <div className="overflow-x-auto bg-background/60 p-4 sm:p-6">
          <div
            className="mx-auto flex justify-center transition-transform duration-150 [&>svg]:h-auto [&>svg]:max-w-full"
            style={{
              width: zoom === 1 ? "100%" : `${Math.round(zoom * 100)}%`,
              minWidth: zoom > 1 ? `${Math.round(zoom * 100)}%` : undefined,
            }}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        </div>
      )}
    </div>
  );
}
