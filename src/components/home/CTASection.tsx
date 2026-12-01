import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Copy, ExternalLink, Rocket, Terminal } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";
import { getLocalizedPath } from "@/i18n/routes";
import { SITE_LINKS } from "@/lib/constants";

export function CTASection() {
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(SITE_LINKS.deployScript).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <section className="section-y bg-background">
      <div className="container max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[32px] border border-slate-800 bg-[#070b17] px-6 py-14 text-center text-white shadow-2xl sm:px-12 md:py-20"
        >
          {/* Prism Top Border Highlight + Ambient Mesh */}
          <div className="prism-line absolute inset-x-0 top-0 h-[2px]" />
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-600/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 right-1/4 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 font-mono text-xs text-sky-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              MIT Open Source · Self-Hosted
            </span>

            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
              {t.cta.title}
              <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                {t.cta.titleLine2}
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 sm:text-base md:text-lg">{t.cta.subtitle}</p>

            {/* Quick Copy Command inside Obsidian Card */}
            <div className="mx-auto mt-7 flex max-w-xl items-center justify-between gap-2 rounded-2xl border border-white/12 bg-white/[0.05] p-1.5 pl-4 backdrop-blur-md">
              <div className="flex min-w-0 items-center gap-2 overflow-x-auto">
                <Terminal className="h-4 w-4 shrink-0 text-cyan-400" />
                <code className="truncate font-mono text-xs text-sky-100">{SITE_LINKS.deployScript}</code>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? t.common.copied : t.common.copy}</span>
              </button>
            </div>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <Link to={getLocalizedPath("/deploy", language)} className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="hero"
                  className="h-12 w-full rounded-xl px-8 text-base font-semibold shadow-xl hover:scale-[1.02] sm:w-auto"
                >
                  <Rocket className="h-4 w-4" />
                  {t.cta.deployBtn}
                </Button>
              </Link>
              <a href={SITE_LINKS.github} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 w-full rounded-xl border-white/20 bg-white/[0.06] px-7 text-base font-semibold text-white hover:bg-white/15 hover:text-white sm:w-auto"
                >
                  {t.cta.githubBtn}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <a href={SITE_LINKS.demo} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="ghost"
                  className="h-12 w-full rounded-xl px-6 text-base font-semibold text-slate-300 hover:bg-white/10 hover:text-white sm:w-auto"
                >
                  <ExternalLink className="h-4 w-4" />
                  {t.cta.demoBtn}
                </Button>
              </a>
            </div>

            <p className="mt-7 text-xs text-slate-400">{t.cta.communityNote}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
