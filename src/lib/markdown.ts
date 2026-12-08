import { Marked, type Tokens } from "marked";
import { createHighlighter, type BundledLanguage, type Highlighter } from "shiki";
import { DOC_ITEMS } from "@/content/docs";
import { getLocalizedPath, type Language } from "@/i18n/routes";
import { SITE_LINKS } from "@/lib/constants";
import { createSlugger, type MarkdownHeading } from "@/lib/headings";
import { slugify } from "@/lib/utils";

const VALID_DOC_IDS = new Set(DOC_ITEMS.map((d) => d.id));

const PRELOAD_LANGS = [
  "bash",
  "sh",
  "shell",
  "json",
  "yaml",
  "toml",
  "go",
  "python",
  "typescript",
  "javascript",
  "sql",
  "nginx",
  "dockerfile",
  "http",
  "ini",
  "markdown",
  "diff",
  "html",
  "css",
  "text",
] as const;

let highlighterPromise: Promise<Highlighter> | null = null;

function getHighlighterInstance(): Promise<Highlighter> {
  highlighterPromise ??= createHighlighter({
    themes: ["github-light", "github-dark"],
    langs: [...PRELOAD_LANGS],
  });
  return highlighterPromise;
}

export interface HighlightedToken {
  content: string;
  /** Inline CSS custom properties: `--shiki-light` / `--shiki-dark` (+ font-style when set). */
  style: string;
}

/**
 * Build-time, per-line dual-theme tokenization for hand-built code panels.
 * Emits the same `--shiki-light` / `--shiki-dark` variables as Markdown code blocks,
 * so theme switching stays pure CSS with zero client JS.
 */
export async function highlightLines(code: string, lang: string): Promise<HighlightedToken[][]> {
  const highlighter = await getHighlighterInstance();
  const loaded = new Set(highlighter.getLoadedLanguages());
  const safeLang = (loaded.has(lang) ? lang : "text") as BundledLanguage | "text";
  const { tokens } = highlighter.codeToTokens(code, {
    lang: safeLang,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
  });
  return tokens.map((line) =>
    line.map((tok) => ({
      content: tok.content,
      style: Object.entries(tok.htmlStyle ?? {})
        .map(([k, v]) => `${k}:${v}`)
        .join(";"),
    })),
  );
}

function normalizeLang(raw?: string): string {
  const l = (raw ?? "").trim().toLowerCase().split(/\s+/)[0] || "text";
  if (l === "js") return "javascript";
  if (l === "ts") return "typescript";
  if (["sh", "shell", "zsh", "terminal", "console"].includes(l)) return "bash";
  if (l === "py") return "python";
  if (l === "yml") return "yaml";
  if (["env", "dotenv", "properties", "conf"].includes(l)) return "ini";
  if (l === "docker") return "dockerfile";
  if (l === "md") return "markdown";
  return l;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripInlineMarkdown(src: string): string {
  return src
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`+([^`]*)`+/g, "$1")
    .replace(/(\*\*|__)(.+?)\1/g, "$2")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/<[^>]+>/g, "")
    .trim();
}

export interface RenderedMarkdown {
  html: string;
  headings: MarkdownHeading[];
  hasMermaid: boolean;
}

export async function renderMarkdown(
  source: string,
  options: { lang: Language; rewriteDocLinks?: boolean } = { lang: "zh", rewriteDocLinks: true },
): Promise<RenderedMarkdown> {
  const highlighter = await getHighlighterInstance();
  const loadedLangs = new Set(highlighter.getLoadedLanguages());
  const slug = createSlugger();
  const headings: MarkdownHeading[] = [];
  let hasMermaid = false;
  const copyLabel = options.lang === "zh" ? "复制" : "Copy";
  const copiedLabel = options.lang === "zh" ? "已复制" : "Copied";

  const marked = new Marked({ gfm: true, breaks: false });
  const tokens = marked.lexer(source);
  const codeHtmlByIndex = new Map<number, string>();
  let codeCounter = 0;

  const walkTokens = async (list: unknown[]) => {
    for (const tok of list) {
      if (!tok || typeof tok !== "object") continue;
      const t = tok as Record<string, unknown>;
      if (t.type === "code") {
        const idx = codeCounter++;
        const rawLang = typeof t.lang === "string" ? t.lang.trim().toLowerCase() : "";
        const text = typeof t.text === "string" ? t.text : "";
        if (rawLang === "mermaid") {
          hasMermaid = true;
          codeHtmlByIndex.set(
            idx,
            `<div class="mermaid-box" data-mermaid-source="${escapeHtml(text)}"><pre class="mermaid">${escapeHtml(text)}</pre></div>`,
          );
        } else {
          const norm = normalizeLang(rawLang);
          const shikiLang = loadedLangs.has(norm) ? norm : "text";
          let highlighted: string;
          try {
            highlighted = highlighter.codeToHtml(text, {
              lang: shikiLang,
              themes: { light: "github-light", dark: "github-dark" },
              defaultColor: false,
            });
          } catch {
            highlighted = `<pre class="shiki"><code>${escapeHtml(text)}</code></pre>`;
          }
          const displayLang = rawLang || "text";
          codeHtmlByIndex.set(
            idx,
            `<div class="code-block"><div class="code-block__head"><span>${escapeHtml(displayLang)}</span><button type="button" class="copy-btn" data-copy="${escapeHtml(text)}" data-label-copy="${copyLabel}" data-label-copied="${copiedLabel}">${copyLabel}</button></div>${highlighted}</div>`,
          );
        }
      }
      if (Array.isArray(t.tokens)) await walkTokens(t.tokens);
      if (Array.isArray(t.items)) await walkTokens(t.items);
    }
  };
  await walkTokens(tokens as unknown[]);

  let renderCodeIdx = 0;

  marked.use({
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Heading) {
        const plain = stripInlineMarkdown(token.text);
        const id = slug(plain);
        headings.push({ level: token.depth, text: plain, id });
        const inner = this.parser.parseInline(token.tokens);
        return `<h${token.depth} id="${id}">${inner}</h${token.depth}>\n`;
      },
      code() {
        const out = codeHtmlByIndex.get(renderCodeIdx++);
        return out ? `${out}\n` : "";
      },
      table(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Table) {
        const headCells = token.header
          .map((cell, i) => {
            const align = token.align[i] ? ` style="text-align:${token.align[i]}"` : "";
            return `<th${align}>${this.parser.parseInline(cell.tokens)}</th>`;
          })
          .join("");
        const bodyRows = token.rows
          .map((row) => {
            const tds = row
              .map((cell, i) => {
                const align = token.align[i] ? ` style="text-align:${token.align[i]}"` : "";
                return `<td${align}>${this.parser.parseInline(cell.tokens)}</td>`;
              })
              .join("");
            return `<tr>${tds}</tr>`;
          })
          .join("");
        return `<div class="table-wrap"><table><thead><tr>${headCells}</tr></thead><tbody>${bodyRows}</tbody></table></div>\n`;
      },
      link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Link) {
        const text = this.parser.parseInline(token.tokens);
        let href = token.href || "";
        const titleAttr = token.title ? ` title="${escapeHtml(token.title)}"` : "";

        if (href.startsWith("#")) {
          const targetId = slugify(decodeURIComponent(href.slice(1)));
          return `<a href="#${escapeHtml(targetId)}"${titleAttr}>${text}</a>`;
        }

        if (options.rewriteDocLinks && !href.startsWith("http") && !href.startsWith("../")) {
          const docMatch = href.match(/^(?:\.\/|docs\/)?([A-Za-z0-9_-]+)\.md(?:#(.*))?$/);
          if (docMatch && VALID_DOC_IDS.has(docMatch[1])) {
            const anchor = docMatch[2] ? `#${slugify(decodeURIComponent(docMatch[2]))}` : "";
            const dest = getLocalizedPath(`/docs/${docMatch[1]}`, options.lang) + anchor;
            return `<a href="${escapeHtml(dest)}"${titleAttr}>${text}</a>`;
          }
        }

        if (href.startsWith("../")) {
          href = `${SITE_LINKS.github}/blob/main/${href.replace(/^\.\.\//, "")}`;
        }

        const isExternal = /^https?:\/\//.test(href);
        const relAttr = isExternal ? ` target="_blank" rel="noopener noreferrer"` : "";
        return `<a href="${escapeHtml(href)}"${titleAttr}${relAttr}>${text}</a>`;
      },
    },
  });

  const html = marked.parser(tokens);
  return { html, headings, hasMermaid };
}
