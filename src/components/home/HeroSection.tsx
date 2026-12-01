import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, ExternalLink, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";
import { getLocalizedPath } from "@/i18n/routes";
import { SITE_LINKS } from "@/lib/constants";
import { useGitHubStats } from "@/hooks/useGitHubStars";
import { BrandLogo } from "@/components/site/BrandLogo";
import { ConsoleWindow } from "@/components/console/ConsoleWindow";

const WINDOW_WIDTH = 980;
const WINDOW_HEIGHT = 620;
const MAX_SCALE = 0.92;

function ConsolePreviewFrame() {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.75);

  useLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    const fit = () => setScale(Math.min(MAX_SCALE, Math.max(0.45, el.clientWidth / WINDOW_WIDTH)));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frame}
      className="relative w-full overflow-hidden"
      style={{ height: WINDOW_HEIGHT * scale, borderRadius: 20 * scale }}
    >
      <div
        className="origin-top-left"
        style={{ width: WINDOW_WIDTH, height: WINDOW_HEIGHT, transform: `scale(${scale})` }}
      >
        <ConsoleWindow className="relative h-full w-full rounded-2xl border border-border shadow-2xl" />
      </div>
    </div>
  );
}

export function HeroSection() {
  const { version } = useGitHubStats();
  const { language, t } = useLanguage();

  return (
    <section className="relative flex items-start overflow-hidden pb-16 pt-24 sm:pb-20 sm:pt-28 xl:min-h-[92vh] xl:items-center xl:pb-12 xl:pt-24">
      {/* Layered Background */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/8 via-transparent to-transparent dark:from-primary/12" />
      <div className="absolute inset-0 bg-grid opacity-30 dark:opacity-15" />

      <div className="container relative z-10 mx-auto max-w-[1560px] px-4 py-4 sm:py-6 md:py-10">
        <div className="grid items-center gap-10 xl:grid-cols-[minmax(min-content,4.5fr)_minmax(0,7fr)] xl:gap-8">
          {/* Left: Brand + Pitch + CTAs */}
          <div className="mx-auto max-w-2xl text-center xl:mx-0 xl:max-w-none xl:pl-4 xl:pr-2 xl:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Version Badge */}
              <div className="mb-6 flex flex-wrap items-center justify-center gap-2 sm:mb-8 xl:justify-start">
                <Link
                  to={getLocalizedPath("/changelog", language)}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-primary/15 dark:bg-primary/20"
                >
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <span>
                    v{version} {t.hero.versionBadge}
                  </span>
                </Link>
              </div>

              {/* Brand Lockup */}
              <div className="mb-5 flex items-center justify-center gap-4 sm:mb-6 xl:justify-start">
                <BrandLogo className="h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16" />
                <h1 className="whitespace-nowrap text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  Codex2API
                </h1>
              </div>

              {/* Slogan */}
              <p className="text-xl font-semibold text-foreground/90 sm:text-2xl lg:text-[26px]">
                {t.hero.slogan}
              </p>

              {/* Subtitle */}
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-[17px]">
                {t.hero.subtitle}
              </p>

              {/* Principle Pills */}
              <ul className="mt-6 flex flex-wrap items-center justify-center gap-2 xl:justify-start">
                {t.hero.principles.map((principle) => (
                  <li key={principle}>
                    <a
                      href="#principles"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/75 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary/40 hover:text-foreground sm:text-sm"
                    >
                      <Check className="h-3.5 w-3.5 text-success" />
                      {principle}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="mt-10 sm:mt-12"
            >
              <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap xl:justify-start">
                <Link to={getLocalizedPath("/deploy", language)} className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="hero"
                    className="w-full px-7 py-6 text-base font-semibold shadow-xl hover:scale-[1.02] hover:shadow-2xl sm:w-auto sm:text-lg"
                  >
                    <Rocket className="h-5 w-5" />
                    {t.hero.deployBtn}
                  </Button>
                </Link>
                <Link to={getLocalizedPath("/docs", language)} className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full border-border bg-card/70 px-7 py-6 text-base font-semibold backdrop-blur-sm hover:bg-accent sm:w-auto sm:text-lg"
                  >
                    {t.hero.docsBtn}
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <a
                  href={SITE_LINKS.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button
                    size="lg"
                    variant="secondary"
                    className="w-full px-6 py-6 text-base font-semibold sm:w-auto sm:text-lg"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {t.hero.demoBtn}
                  </Button>
                </a>
              </div>

              <p className="mt-4 text-xs text-muted-foreground sm:text-sm">{t.hero.stackNote}</p>
            </motion.div>
          </div>

          {/* Right: Live Scaled Console Window */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden min-w-0 justify-center lg:flex xl:justify-end xl:pr-4"
          >
            <div className="relative w-full max-w-[900px]">
              <div className="absolute -inset-8 rounded-3xl bg-gradient-to-br from-blue-500/20 via-cyan-400/15 to-violet-500/20 blur-3xl" />
              <ConsolePreviewFrame />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
