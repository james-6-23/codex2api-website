import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { rehypeHeadingIds } from "@/lib/headings";

interface MarkdownRendererProps {
  content: string;
  className?: string;
  onDocLink?: (docId: string) => void;
}

type PrismModule = typeof import("prismjs");

const normalizeLanguage = (lang: string) => {
  const l = lang.toLowerCase();
  if (l === "js") return "javascript";
  if (l === "ts") return "typescript";
  if (["sh", "shell", "zsh", "terminal"].includes(l)) return "bash";
  if (l === "py") return "python";
  if (l === "yml") return "yaml";
  return l;
};

let prismPromise: Promise<PrismModule> | null = null;
const loadedLangs = new Map<string, Promise<unknown>>();

const loadPrismCore = () => {
  prismPromise ??= import("prismjs");
  return prismPromise;
};

const loaders: Record<string, () => Promise<unknown>> = {
  javascript: () => import("prismjs/components/prism-javascript"),
  typescript: async () => {
    await loadLang("javascript");
    return import("prismjs/components/prism-typescript");
  },
  bash: () => import("prismjs/components/prism-bash"),
  json: () => import("prismjs/components/prism-json"),
  yaml: () => import("prismjs/components/prism-yaml"),
  toml: () => import("prismjs/components/prism-toml"),
  go: () => import("prismjs/components/prism-go"),
  sql: () => import("prismjs/components/prism-sql"),
  python: () => import("prismjs/components/prism-python"),
  nginx: () => import("prismjs/components/prism-nginx"),
  docker: () => import("prismjs/components/prism-docker"),
};

async function loadLang(language: string) {
  await loadPrismCore();
  const normalized = normalizeLanguage(language);
  const loader = loaders[normalized];
  if (!loader) return;
  if (!loadedLangs.has(normalized)) {
    loadedLangs.set(normalized, loader());
  }
  await loadedLangs.get(normalized);
}

function CodeBlock({ className, children }: { className?: string; children: string }) {
  const [copied, setCopied] = useState(false);
  const codeRef = useRef<HTMLElement>(null);
  const language = className?.replace("language-", "") || "text";

  useEffect(() => {
    let active = true;
    const el = codeRef.current;
    if (!el) return;

    loadPrismCore()
      .then(async (Prism) => {
        await loadLang(language);
        if (active) Prism.highlightElement(el);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [children, language]);

  const handleCopy = async () => {
    await navigator.clipboard?.writeText(children);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="group relative my-4 max-w-full">
      <div className="absolute right-2.5 top-2.5 z-10 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code"
          className="rounded-lg border border-border/60 bg-background/90 p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>
      <div className="absolute left-3.5 top-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground/70">
        {language}
      </div>
      <pre className="max-w-full overflow-x-auto rounded-xl border border-border bg-card px-4 pb-4 pt-9 text-sm shadow-sm">
        <code ref={codeRef} className={`language-${normalizeLanguage(language)}`}>
          {children}
        </code>
      </pre>
    </div>
  );
}

export function MarkdownRenderer({ content, className, onDocLink }: MarkdownRendererProps) {
  return (
    <div className={cn("max-w-full [overflow-wrap:anywhere]", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHeadingIds]}
        components={{
          h1: ({ children, id }) => (
            <h1 id={id} className="mb-6 mt-8 scroll-mt-24 border-b border-border pb-4 text-3xl font-bold text-foreground first:mt-0 md:text-4xl">
              {children}
            </h1>
          ),
          h2: ({ children, id }) => (
            <h2 id={id} className="mb-4 mt-10 scroll-mt-24 text-2xl font-semibold text-foreground md:text-[26px]">
              {children}
            </h2>
          ),
          h3: ({ children, id }) => (
            <h3 id={id} className="mb-3 mt-7 scroll-mt-24 text-xl font-semibold text-foreground">
              {children}
            </h3>
          ),
          h4: ({ children, id }) => (
            <h4 id={id} className="mb-2 mt-5 scroll-mt-24 text-lg font-semibold text-foreground">
              {children}
            </h4>
          ),
          p: ({ children }) => <p className="mb-4 leading-7 text-muted-foreground">{children}</p>,
          a: ({ href, children }) => {
            const docMatch = href && !href.startsWith("http") ? href.match(/^(?:\.\/|docs\/)?([A-Za-z0-9_-]+)\.md(?:#.*)?$/) : null;
            if (docMatch && onDocLink) {
              return (
                <button
                  type="button"
                  onClick={() => onDocLink(docMatch[1])}
                  className="inline text-left text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
                >
                  {children}
                </button>
              );
            }
            return (
              <a
                href={href}
                className="text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
                target={href?.startsWith("http") ? "_blank" : undefined}
                rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {children}
              </a>
            );
          },
          ul: ({ children }) => (
            <ul className="mb-4 ml-5 list-outside list-disc space-y-2 text-muted-foreground sm:ml-6">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-4 ml-5 list-outside list-decimal space-y-2 text-muted-foreground sm:ml-6">{children}</ol>
          ),
          li: ({ children }) => <li className="leading-7">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="my-4 rounded-r-xl border-l-4 border-primary/50 bg-muted/40 py-2.5 pl-4 pr-3 text-muted-foreground">
              {children}
            </blockquote>
          ),
          code: ({ className: codeClass, children, ...props }) => {
            const isBlock = codeClass?.includes("language-") || String(children).includes("\n");
            const codeString = String(children).replace(/\n$/, "");
            if (isBlock) {
              return <CodeBlock className={codeClass}>{codeString}</CodeBlock>;
            }
            return (
              <code className="break-all rounded bg-muted px-1.5 py-0.5 font-mono text-[13px] text-primary" {...props}>
                {children}
              </code>
            );
          },
          pre: ({ children }) => <>{children}</>,
          table: ({ children }) => (
            <div className="my-6 max-w-full overflow-x-auto rounded-xl border border-border">
              <table className="w-full border-collapse text-sm">{children}</table>
            </div>
          ),
          thead: ({ children }) => <thead className="bg-muted/60">{children}</thead>,
          th: ({ children }) => (
            <th className="border-b border-border px-3.5 py-3 text-left font-semibold text-foreground">{children}</th>
          ),
          td: ({ children }) => (
            <td className="border-b border-border/70 px-3.5 py-2.5 align-top leading-6 text-muted-foreground">{children}</td>
          ),
          hr: () => <hr className="my-8 border-border" />,
          img: ({ src, alt }) => (
            <img src={src} alt={alt} className="my-6 max-w-full rounded-xl border border-border shadow-md" />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
