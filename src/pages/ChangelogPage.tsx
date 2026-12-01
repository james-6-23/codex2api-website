import { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { Calendar, Menu, Tag, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/useLanguage";
import { getLocalizedPath } from "@/i18n/routes";
import { SiteFooter } from "@/components/site/SiteFooter";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { ErrorBlock } from "@/components/ui/error-block";
import { MarkdownRenderer } from "@/components/docs/MarkdownRenderer";
import { TableOfContents } from "@/components/docs/TableOfContents";

interface VersionMeta {
  version: string;
  date: string;
  isPreRelease: boolean;
  summary: string;
}

interface ChangelogIndex {
  latest: string | null;
  total: number;
  versions: VersionMeta[];
}

let cachedIndex: ChangelogIndex | null = null;
const versionCache = new Map<string, string>();

export default function ChangelogPage() {
  const { language, t } = useLanguage();
  const { version: versionParam } = useParams<{ version?: string }>();
  const navigate = useNavigate();

  const [index, setIndex] = useState<ChangelogIndex | null>(cachedIndex);
  const [indexError, setIndexError] = useState(false);
  const [markdown, setMarkdown] = useState("");
  const [loadingVersion, setLoadingVersion] = useState(false);
  const [versionError, setVersionError] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (cachedIndex) return;
    let active = true;
    fetch("/docs/changelog/versions/index.json")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<ChangelogIndex>;
      })
      .then((data) => {
        if (!active) return;
        cachedIndex = data;
        setIndex(data);
      })
      .catch(() => {
        if (active) setIndexError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!versionParam) return;
    let active = true;
    const cached = versionCache.get(versionParam);
    if (cached) {
      setMarkdown(cached);
      setLoadingVersion(false);
      setVersionError(false);
      return;
    }

    setLoadingVersion(true);
    setVersionError(false);
    fetch(`/docs/changelog/versions/${encodeURIComponent(versionParam)}.md`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.text();
      })
      .then((text) => {
        if (!active) return;
        versionCache.set(versionParam, text);
        setMarkdown(text);
        setLoadingVersion(false);
      })
      .catch(() => {
        if (!active) return;
        setVersionError(true);
        setLoadingVersion(false);
      });

    window.scrollTo({ top: 0, behavior: "auto" });
    return () => {
      active = false;
    };
  }, [versionParam]);

  const versions = useMemo(() => index?.versions ?? [], [index]);
  const activeEntry = useMemo(
    () => versions.find((v) => v.version === versionParam),
    [versions, versionParam],
  );

  // Strip the top ## vX.Y.Z heading from body since VersionCard renders a hero header
  const bodyMarkdown = useMemo(() => {
    if (!markdown) return "";
    return markdown.replace(/^##\s+.*\n+/, "");
  }, [markdown]);

  if (!versionParam && index && versions.length > 0) {
    return <Navigate to={getLocalizedPath(`/changelog/${versions[0].version}`, language)} replace />;
  }

  const selectVersion = (ver: string) => {
    navigate(getLocalizedPath(`/changelog/${ver}`, language));
    setMobileOpen(false);
  };

  const versionList = (
    <div className="space-y-1">
      {versions.map((v) => {
        const active = v.version === versionParam;
        return (
          <button
            key={v.version}
            type="button"
            onClick={() => selectVersion(v.version)}
            className={cn(
              "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors",
              active
                ? "bg-primary/12 font-semibold text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <span className="font-mono">v{v.version}</span>
            <span className="font-mono text-[11px] opacity-70">{v.date}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <main className="pt-20 md:pt-24">
        <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
          {!index && !indexError ? (
            <LoadingSpinner />
          ) : indexError ? (
            <ErrorBlock title={t.changelogPage.error} description={t.changelogPage.errorDesc} />
          ) : (
            <div className="flex gap-8">
              {/* Left Version Sidebar */}
              <aside className="hidden w-64 shrink-0 lg:block">
                <div className="sticky top-24">
                  <div className="mb-3 flex items-center justify-between px-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {t.changelogPage.versions}
                    </h4>
                    <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                      {t.changelogPage.totalReleases.replace("{count}", String(versions.length))}
                    </span>
                  </div>
                  <div className="max-h-[calc(100vh-10rem)] overflow-y-auto pr-2">{versionList}</div>
                </div>
              </aside>

              {/* Center Version Card */}
              <div className="min-w-0 flex-1">
                {loadingVersion ? (
                  <LoadingSpinner />
                ) : versionError || !activeEntry ? (
                  <ErrorBlock title={t.changelogPage.error} description={t.changelogPage.errorDesc} />
                ) : (
                  <article className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
                    <header className="mb-6 border-b border-border pb-6">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/12 px-3 py-1 font-mono text-sm font-bold text-primary">
                          <Tag className="h-3.5 w-3.5" />
                          v{activeEntry.version}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground">
                          <Calendar className="h-3.5 w-3.5" />
                          {activeEntry.date}
                        </span>
                        {activeEntry.isPreRelease && (
                          <span className="rounded-full bg-warning/15 px-2.5 py-0.5 text-xs font-semibold text-warning">
                            {t.changelogPage.betaRelease}
                          </span>
                        )}
                      </div>
                    </header>
                    <MarkdownRenderer content={bodyMarkdown} />
                  </article>
                )}
              </div>

              {/* Right TOC */}
              {activeEntry && (
                <aside className="hidden w-56 shrink-0 xl:block">
                  <div className="sticky top-28">
                    <TableOfContents
                      content={bodyMarkdown}
                      title={t.changelogPage.inVersion.replace("{version}", activeEntry.version)}
                    />
                  </div>
                </aside>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Mobile Version Picker FAB */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label={t.changelogPage.openVersions}
        className="fixed bottom-6 right-6 z-40 rounded-full bg-primary p-4 text-primary-foreground shadow-xl lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-72 overflow-y-auto border-r border-border bg-background p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="font-bold text-foreground">{t.changelogPage.versions}</span>
                <button type="button" onClick={() => setMobileOpen(false)} aria-label={t.changelogPage.closeVersions}>
                  <X className="h-5 w-5 text-muted-foreground" />
                </button>
              </div>
              {versionList}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <SiteFooter />
    </div>
  );
}
