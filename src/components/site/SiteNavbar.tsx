import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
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

export function SiteNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { language, t } = useLanguage();
  const { formattedStars, version } = useGitHubStats();
  const location = useLocation();
  const currentBase = stripLanguagePrefix(location.pathname);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      <header className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <nav
          className={cn(
            "mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border px-3.5 transition-all duration-300 md:h-[60px] md:px-4",
            isScrolled
              ? "border-border/90 bg-background/85 shadow-[0_12px_34px_-14px_rgba(15,23,42,0.22)] backdrop-blur-2xl dark:bg-card/85 dark:shadow-[0_16px_42px_-16px_rgba(0,0,0,0.75)]"
              : "border-border/60 bg-background/65 backdrop-blur-xl dark:bg-card/55",
          )}
        >
          {/* Left: Brand + Version Tag */}
          <Link to={getLocalizedPath("/", language)} className="flex items-center gap-2.5">
            <BrandLogo className="h-8 w-8 shrink-0 rounded-lg" />
            <div className="flex items-center gap-2">
              <span className="font-display text-base font-extrabold tracking-tight text-foreground md:text-[17px]">
                Codex2API
              </span>
              <span className="hidden rounded-md border border-primary/25 bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-primary lg:inline-block">
                v{version}
              </span>
            </div>
          </Link>

          {/* Center: Segmented Floating Pill Links */}
          <div className="hidden items-center gap-1 rounded-xl border border-border/60 bg-muted/50 p-1 md:flex">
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
                    "relative rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-background shadow-sm ring-1 ring-border/70 dark:bg-card"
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
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.nav.liveDemo}
              <ExternalLink className="h-3 w-3 opacity-65" />
            </a>
          </div>

          {/* Right: GitHub Star Pill + Controls */}
          <div className="hidden items-center gap-2 md:flex">
            <a
              href={SITE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background/80 px-2.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-muted"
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
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/70 bg-background/80 text-foreground transition-colors hover:bg-muted"
                aria-label="Toggle theme"
              >
                {resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-1.5 md:hidden">
            <LanguageSwitcher />
            {mounted && (
              <button
                type="button"
                onClick={toggleTheme}
                className="rounded-lg bg-muted/80 p-2 text-foreground"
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
              className="rounded-lg p-2 text-muted-foreground hover:text-foreground"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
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
            <nav className="container flex flex-col gap-4 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-xl border border-border/60 bg-card px-4 py-3.5 text-lg font-semibold text-foreground"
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
                  className="flex items-center justify-center gap-2 rounded-xl border border-border py-3 text-sm font-medium text-foreground"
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
