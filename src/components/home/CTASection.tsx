import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";
import { getLocalizedPath } from "@/i18n/routes";
import { SITE_LINKS } from "@/lib/constants";

export function CTASection() {
  const { language, t } = useLanguage();

  return (
    <section className="section-y relative overflow-hidden">
      <div className="hero-gradient absolute inset-0" />
      <div className="bg-grid absolute inset-0 opacity-15" />

      {/* Subtle Ambient Orbs */}
      <motion.div
        animate={{ scale: [1, 1.18, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/4 top-1/4 hidden h-64 w-64 rounded-full bg-white/20 blur-3xl sm:block"
      />
      <motion.div
        animate={{ scale: [1.18, 1, 1.18], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 right-1/4 hidden h-64 w-64 rounded-full bg-cyan-200/25 blur-3xl sm:block"
      />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <h2 className="mb-4 text-3xl font-bold leading-tight text-white sm:text-4xl md:mb-6 md:text-5xl lg:text-6xl">
            {t.cta.title}
            <br className="hidden sm:block" />
            {t.cta.titleLine2}
          </h2>

          <p className="mx-auto mb-8 max-w-2xl text-base text-white/85 sm:text-lg md:mb-10 md:text-xl">
            {t.cta.subtitle}
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link to={getLocalizedPath("/deploy", language)} className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full gap-2 border-2 border-transparent bg-white px-8 py-6 text-base font-semibold text-primary shadow-xl transition-all hover:scale-105 hover:bg-white/95 hover:shadow-2xl sm:w-auto sm:text-lg"
              >
                <Rocket className="h-5 w-5" />
                {t.cta.deployBtn}
              </Button>
            </Link>

            <a href={SITE_LINKS.github} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="w-full gap-2 border-2 border-white/35 bg-transparent px-8 py-6 text-base font-semibold text-white hover:bg-white/15 hover:text-white sm:w-auto sm:text-lg"
              >
                {t.cta.githubBtn}
                <ArrowRight className="h-5 w-5" />
              </Button>
            </a>

            <a href={SITE_LINKS.demo} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="w-full gap-2 border-2 border-white/25 bg-white/10 px-7 py-6 text-base font-semibold text-white hover:bg-white/20 hover:text-white sm:w-auto sm:text-lg"
              >
                <ExternalLink className="h-4 w-4" />
                {t.cta.demoBtn}
              </Button>
            </a>
          </div>

          <p className="mt-8 text-sm text-white/75">{t.cta.communityNote}</p>
        </motion.div>
      </div>
    </section>
  );
}
