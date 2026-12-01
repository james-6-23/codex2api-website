import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Github, Moon, Sun, Rocket, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { useLanguage } from "@/i18n/useLanguage";
import { getLocalizedPath, stripLanguagePrefix } from "@/i18n/routes";
import { SITE_LINKS } from "@/lib/constants";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { BrandLogo } from "./BrandLogo";

export function SiteNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { language, t } = useLanguage();
  const location = useLocation();
  const currentBase = stripLanguagePrefix(location.pathname);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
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
      <nav
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
          isScrolled ? "border-b border-border bg-background/80 shadow-sm backdrop-blur-xl" : "bg-transparent",
        )}
      >
        <div className="container">
          <div className="flex h-16 items-center justify-between md:h-20">
            {/* Logo */}
            <Link
              to={getLocalizedPath("/", language)}
              className="flex min-w-[155px] items-center gap-2.5 md:min-w-[180px] md:gap-3"
            >
              <BrandLogo className="h-8 w-8 shrink-0 md:h-9 md:w-9" />
              <span className="whitespace-nowrap text-lg font-bold tracking-tight text-foreground md:text-xl">
                Codex2API
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="ml-6 hidden items-center md:flex">
              <div className="flex items-center gap-7">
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
                        "whitespace-nowrap text-sm font-medium transition-colors lg:text-[15px]",
                        active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <a
                  href={SITE_LINKS.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-foreground lg:text-[15px]"
                >
                  {t.nav.liveDemo}
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                </a>
              </div>
            </div>

            <div className="flex-1" />

            {/* Desktop Actions */}
            <div className="hidden items-center gap-2.5 md:flex">
              <LanguageSwitcher />
              {mounted && (
                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={toggleTheme}
                  className="rounded-lg bg-muted/80 p-2 transition-colors hover:bg-muted"
                  aria-label="Toggle theme"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={resolvedTheme}
                      initial={{ y: -8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 8, opacity: 0 }}
                      transition={{ duration: 0.14 }}
                    >
                      {resolvedTheme === "dark" ? (
                        <Sun className="h-4 w-4 text-foreground" />
                      ) : (
                        <Moon className="h-4 w-4 text-foreground" />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </motion.button>
              )}
              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub repository"
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 md:hidden">
              <LanguageSwitcher />
              {mounted && (
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="rounded-lg bg-muted/80 p-2 text-foreground transition-colors hover:bg-muted"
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
                className="p-2 text-muted-foreground transition-colors hover:text-foreground"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background pt-20 md:hidden"
          >
            <nav className="container flex flex-col gap-5 py-8">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                >
                  <Link
                    to={link.href}
                    className="block text-2xl font-semibold text-foreground"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="flex flex-col gap-3 pt-6">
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
                  className="flex items-center justify-center gap-2 rounded-lg border border-border py-3 text-sm font-medium text-foreground"
                >
                  <ExternalLink className="h-4 w-4" />
                  {t.nav.liveDemo}
                </a>
                <a
                  href={SITE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground"
                >
                  <Github className="h-5 w-5" />
                  GitHub
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
