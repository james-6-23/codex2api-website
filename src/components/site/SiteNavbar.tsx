import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { Menu, X, Github, Moon, Sun, Rocket, ExternalLink, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { useLanguage } from "@/i18n/useLanguage";
import { getLocalizedPath, stripLanguagePrefix } from "@/i18n/routes";
import { SITE_LINKS } from "@/lib/constants";
import { useGitHubStats } from "@/hooks/useGitHubStars";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { BrandLogo } from "./BrandLogo";

const ISLAND_SURFACE =
  "pointer-events-none absolute inset-0 -z-10 rounded-2xl border border-border/90 bg-background/92 backdrop-blur-2xl shadow-[0_10px_30px_-12px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,0.85)] dark:border-white/12 dark:bg-card/90 dark:shadow-[0_14px_38px_-14px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)]";

export function SiteNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1440,
  );
  const { language, t } = useLanguage();
  const { formattedStars, version } = useGitHubStats();
  const location = useLocation();
  const currentBase = stripLanguagePrefix(location.pathname);

  useEffect(() => {
    setMounted(true);
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Continuous scroll-linked split physics (0px -> 110px)
  const { scrollY } = useScroll();
  const smoothScroll = useSpring(scrollY, { stiffness: 260, damping: 32, mass: 0.5 });

  // Unified bar dissolves as islands separate all the way to both screen edges
  const unifiedOpacity = useTransform(smoothScroll, [10, 85], [1, 0]);
  const unifiedScaleX = useTransform(smoothScroll, [10, 95], [1, 1.04]);

  // Individual floating islands crystallize and glide flush to left & right viewport edges
  const islandOpacity = useTransform(smoothScroll, [25, 100], [0, 1]);
  const restedWidth = Math.min(1100, Math.max(320, viewportWidth - 20));
  const expandedWidth = Math.max(320, viewportWidth - 20);
  const containerMaxWidth = useTransform(smoothScroll, [0, 110], [restedWidth, expandedWidth]);
  const centerScale = useTransform(smoothScroll, [0, 110], [1, 0.98]);

  const navLinks = [
    { label: t.nav.home, base: "/", href: getLocalizedPath("/", language) },
    { label: t.nav.deploy, base: "/deploy", href: getLocalizedPath("/deploy", language) },
    { label: t.nav.integrate, base: "/integrate", href: getLocalizedPath("/integrate", language) },
    { label: t.nav.docs, base: "/docs", href: getLocalizedPath("/docs", language) },
    { label: t.nav.changelog, base: "/changelog", href: getLocalizedPath("/changelog", language) },
  ];

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <header className="pointer-events-none fixed left-0 right-0 top-0 z-50 px-2.5 pt-3 sm:pt-3.5">
        <motion.nav
          style={{ maxWidth: containerMaxWidth }}
          className="relative mx-auto flex h-14 w-full items-center justify-between md:h-[58px]"
        >
          {/* Unified Bar Backdrop (visible at top of page, dissolves smoothly on scroll) */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: unifiedOpacity, scaleX: unifiedScaleX }}
            className="pointer-events-none absolute inset-0 rounded-2xl border border-border/80 bg-background/85 shadow-[0_8px_28px_-14px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-2xl dark:border-white/10 dark:bg-card/80 dark:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            <div className="prism-line absolute inset-x-10 top-0 h-px opacity-55" />
          </motion.div>

          {/* LEFT ISLAND: Brand Lockup (glides flush to left viewport edge) */}
          <div className="pointer-events-auto relative z-10 flex h-11 items-center px-3 md:h-12 md:px-3.5">
            <motion.div aria-hidden="true" style={{ opacity: islandOpacity }} className={ISLAND_SURFACE}>
              <div className="prism-line absolute inset-x-4 top-0 h-px opacity-75" />
            </motion.div>

            <Link to={getLocalizedPath("/", language)} className="flex items-center gap-2.5">
              <BrandLogo className="h-7 w-7 shrink-0 rounded-lg md:h-8 md:w-8" />
              <div className="flex items-center gap-2">
                <span className="font-display text-[15px] font-extrabold tracking-tight text-foreground md:text-[17px]">
                  Codex2API
                </span>
                <span className="hidden rounded-md border border-primary/25 bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-primary lg:inline-block">
                  v{version}
                </span>
              </div>
            </Link>
          </div>

          {/* CENTER ISLAND: Segmented Navigation Pill */}
          <motion.div
            style={{ scale: centerScale }}
            className="pointer-events-auto relative z-10 hidden h-11 items-center px-1.5 md:flex"
          >
            <motion.div
              aria-hidden="true"
              style={{ opacity: unifiedOpacity }}
              className="pointer-events-none absolute inset-0 -z-10 rounded-xl border border-border/60 bg-muted/45"
            />
            <motion.div aria-hidden="true" style={{ opacity: islandOpacity }} className={ISLAND_SURFACE}>
              <div className="prism-line absolute inset-x-6 top-0 h-px opacity-85" />
            </motion.div>

            <div className="flex items-center gap-0.5">
              {navLinks.map((link) => {
                const active =
                  link.base === "/"
                    ? currentBase === "/"
                    : currentBase === link.base || currentBase.startsWith(`${link.base}/`);
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={cn(
                      "relative rounded-xl px-3 py-1.5 text-[13px] font-medium transition-colors",
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-xl bg-background shadow-sm ring-1 ring-border/80 dark:bg-muted/90"
                      />
                    )}
                    {link.label}
                  </Link>
                );
              })}
              <a
                href={SITE_LINKS.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {t.nav.liveDemo}
                <ExternalLink className="h-3 w-3 opacity-65" />
              </a>
            </div>
          </motion.div>

          {/* RIGHT ISLAND (Desktop): GitHub Star + Language + Theme (glides flush to right edge) */}
          <div className="pointer-events-auto relative z-10 hidden h-12 items-center gap-1.5 px-2.5 md:flex">
            <motion.div aria-hidden="true" style={{ opacity: islandOpacity }} className={ISLAND_SURFACE}>
              <div className="prism-line absolute inset-x-4 top-0 h-px opacity-75" />
            </motion.div>

            <a
              href={SITE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-border/70 bg-background/85 px-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-muted"
            >
              <Github className="h-3.5 w-3.5" />
              <Star className="h-3 w-3 text-warning" />
              <span className="font-mono">{formattedStars}</span>
            </a>

            <LanguageSwitcher />

            {mounted && (
              <button
                type="button"
                onClick={toggleTheme}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-border/70 bg-background/85 text-foreground transition-colors hover:border-primary/40 hover:bg-muted"
                aria-label="Toggle theme"
              >
                {resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            )}
          </div>

          {/* RIGHT ISLAND (Mobile): Controls */}
          <div className="pointer-events-auto relative z-10 flex h-11 items-center gap-1.5 px-2 md:hidden">
            <motion.div aria-hidden="true" style={{ opacity: islandOpacity }} className={ISLAND_SURFACE} />
            <LanguageSwitcher />
            {mounted && (
              <button
                type="button"
                onClick={toggleTheme}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-border/70 bg-background/85 text-foreground"
                aria-label="Toggle theme"
              >
                {resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="flex h-8 w-8 items-center justify-center rounded-xl text-muted-foreground hover:text-foreground"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Overlay Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 bg-background/95 pt-24 backdrop-blur-xl md:hidden"
          >
            <nav className="container flex flex-col gap-3.5 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-2xl border border-border/70 bg-card px-4 py-3.5 text-lg font-semibold text-foreground"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-3">
                <Link to={getLocalizedPath("/deploy", language)} onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="hero" className="w-full py-6 text-base">
                    <Rocket className="h-5 w-5" />
                    {t.hero.deployBtn}
                  </Button>
                </Link>
                <a
                  href={SITE_LINKS.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-border py-3 text-sm font-medium text-foreground"
                >
                  <ExternalLink className="h-4 w-4" />
                  {t.nav.liveDemo}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
