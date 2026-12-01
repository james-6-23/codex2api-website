import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ChevronLeft, ChevronRight, Edit, Menu, Search, X } from "lucide-react";
import { cn, scrollToAnchor, slugify } from "@/lib/utils";
import { useLanguage } from "@/i18n/useLanguage";
import { SITE_LINKS } from "@/lib/constants";
import { DOC_ITEMS, SIDEBAR_DOC_ITEMS, fetchDocMarkdown, getDocSummary, getDocTitle, type DocItem } from "@/content/docs";
import { MarkdownRenderer } from "@/components/docs/MarkdownRenderer";
import { TableOfContents } from "@/components/docs/TableOfContents";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { ErrorBlock } from "@/components/ui/error-block";
import { SiteFooter } from "@/components/site/SiteFooter";

const CATEGORY_ORDER: Array<DocItem["category"]> = ["gettingStarted", "operations", "channels", "reference"];

export default function DocsPage() {
  const { language, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDoc = searchParams.get("doc") || "README";

  const [activeDocId, setActiveDocId] = useState(
    DOC_ITEMS.some((d) => d.id === initialDoc) ? initialDoc : "README",
  );
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pendingAnchorRef = useRef<string | null>(null);

  useEffect(() => {
    const paramDoc = searchParams.get("doc");
    if (paramDoc && DOC_ITEMS.some((d) => d.id === paramDoc) && paramDoc !== activeDocId) {
      setActiveDocId(paramDoc);
    }
  }, [searchParams, activeDocId]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);

    fetchDocMarkdown(activeDocId)
      .then((md) => {
        if (!active) return;
        setContent(md);
        setLoading(false);
        const anchor = pendingAnchorRef.current;
        pendingAnchorRef.current = null;
        if (anchor) {
          window.requestAnimationFrame(() => scrollToAnchor(slugify(anchor), 96));
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      })
      .catch(() => {
        if (!active) return;
        setError(true);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [activeDocId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const selectDoc = useCallback(
    (docId: string, anchor?: string) => {
      if (docId === activeDocId && anchor) {
        scrollToAnchor(slugify(anchor), 96);
        return;
      }
      pendingAnchorRef.current = anchor ?? null;
      setActiveDocId(docId);
      setSearchParams({ doc: docId }, { replace: true });
      setSearchOpen(false);
      setMobileMenuOpen(false);
    },
    [activeDocId, setSearchParams],
  );

  const activeDoc = useMemo(
    () => DOC_ITEMS.find((d) => d.id === activeDocId) ?? DOC_ITEMS[0],
    [activeDocId],
  );
  const currentIndex = SIDEBAR_DOC_ITEMS.findIndex((d) => d.id === activeDoc.id);
  const prevDoc = currentIndex > 0 ? SIDEBAR_DOC_ITEMS[currentIndex - 1] : null;
  const nextDoc = currentIndex >= 0 && currentIndex < SIDEBAR_DOC_ITEMS.length - 1 ? SIDEBAR_DOC_ITEMS[currentIndex + 1] : null;

  const filteredSearch = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DOC_ITEMS;
    return DOC_ITEMS.filter(
      (item) =>
        item.titleZh.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.summaryZh.toLowerCase().includes(q) ||
        item.summaryEn.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q),
    );
  }, [query]);

  const sidebarContent = (
    <nav className="space-y-6">
      {CATEGORY_ORDER.map((cat) => {
        const items = SIDEBAR_DOC_ITEMS.filter((d) => d.category === cat);
        return (
          <div key={cat}>
            <h4 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t.docsPage.categories[cat]}
            </h4>
            <ul className="space-y-1">
              {items.map((item) => {
                const active = item.id === activeDoc.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => selectDoc(item.id)}
                      className={cn(
                        "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
                        active
                          ? "bg-primary/12 font-semibold text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      <BookOpen className="h-3.5 w-3.5 shrink-0 opacity-75" />
                      <span className="truncate">{getDocTitle(item, language)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Cmd+K Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-24 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.docsPage.searchPlaceholder}
                  className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto p-2">
                {filteredSearch.length === 0 ? (
                  <p className="py-8 text-center text-sm text-muted-foreground">{t.docsPage.searchEmpty}</p>
                ) : (
                  filteredSearch.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectDoc(item.id)}
                      className="flex w-full flex-col rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-muted"
                    >
                      <span className="text-sm font-semibold text-foreground">{getDocTitle(item, language)}</span>
                      <span className="mt-0.5 text-xs text-muted-foreground">{getDocSummary(item, language)}</span>
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main 3-column Layout */}
      <div className="pt-20 md:pt-24">
        <div className="container mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-6">
          <div className="flex gap-8">
            {/* Desktop Left Sidebar */}
            <aside className="hidden w-64 shrink-0 lg:block">
              <div className="sticky top-24">
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="mb-5 flex w-full items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <Search className="h-4 w-4" />
                  <span className="flex-1 text-left">{t.docsPage.searchTrigger}</span>
                  <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px]">⌘K</kbd>
                </button>
                <div className="max-h-[calc(100vh-11rem)] overflow-y-auto pr-2">{sidebarContent}</div>
              </div>
            </aside>

            {/* Center Article */}
            <main className="min-w-0 flex-1">
              <motion.article
                key={activeDoc.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="max-w-none xl:max-w-4xl"
              >
                {loading ? (
                  <LoadingSpinner />
                ) : error ? (
                  <ErrorBlock title="Failed to load document" description="Please refresh or view the guide on GitHub." />
                ) : (
                  <MarkdownRenderer
                    content={content}
                    onDocLink={(docId, anchor) => {
                      if (DOC_ITEMS.some((d) => d.id === docId)) {
                        selectDoc(docId, anchor);
                      }
                    }}
                  />
                )}

                {/* Footer meta & Prev/Next */}
                <div className="mt-10 border-t border-border pt-6">
                  <div className="mb-6 flex items-center justify-between text-sm text-muted-foreground">
                    <a
                      href={`${SITE_LINKS.github}/blob/main/${activeDoc.githubPath}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
                    >
                      <Edit className="h-4 w-4" />
                      {t.docsPage.editOnGithub}
                    </a>
                    <span className="font-mono text-xs">{activeDoc.githubPath}</span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {prevDoc ? (
                      <button
                        type="button"
                        onClick={() => selectDoc(prevDoc.id)}
                        className="group flex flex-col items-start rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/40"
                      >
                        <span className="mb-1 flex items-center gap-1 text-xs text-muted-foreground">
                          <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                          {t.docsPage.previous}
                        </span>
                        <span className="font-semibold text-foreground">{getDocTitle(prevDoc, language)}</span>
                      </button>
                    ) : (
                      <div />
                    )}
                    {nextDoc ? (
                      <button
                        type="button"
                        onClick={() => selectDoc(nextDoc.id)}
                        className="group flex flex-col items-start rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/40 sm:items-end sm:text-right"
                      >
                        <span className="mb-1 flex items-center gap-1 text-xs text-muted-foreground">
                          {t.docsPage.next}
                          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                        <span className="font-semibold text-foreground">{getDocTitle(nextDoc, language)}</span>
                      </button>
                    ) : (
                      <div />
                    )}
                  </div>
                </div>
              </motion.article>
            </main>

            {/* Desktop Right TOC */}
            <aside className="hidden w-56 shrink-0 xl:block">
              <div className="sticky top-28">
                <TableOfContents content={content} title={t.docsPage.onThisPage} />
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Mobile Docs Menu FAB */}
      <button
        type="button"
        onClick={() => setMobileMenuOpen(true)}
        aria-label={t.docsPage.openMenu}
        className="fixed bottom-6 right-6 z-40 rounded-full bg-primary p-4 text-primary-foreground shadow-xl lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-72 overflow-y-auto border-r border-border bg-background p-5"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="font-bold text-foreground">{t.docsPage.openMenu}</span>
                <button type="button" onClick={() => setMobileMenuOpen(false)}>
                  <X className="h-5 w-5 text-muted-foreground" />
                </button>
              </div>
              {sidebarContent}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <SiteFooter />
    </div>
  );
}
