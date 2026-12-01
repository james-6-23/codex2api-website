import { motion } from "framer-motion";
import {
  Activity,
  Container,
  GitFork,
  Layers,
  LayoutDashboard,
  Network,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/i18n/useLanguage";
import { useGitHubStats } from "@/hooks/useGitHubStars";
import { SectionHeader } from "@/components/site/SectionHeader";

const featureIcons: LucideIcon[] = [Network, Users, Activity, LayoutDashboard, ShieldCheck, Container];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0, 0, 0.2, 1] as const },
  },
};

export function FeaturesSection() {
  const { t } = useLanguage();
  const { formattedStars, formattedForks } = useGitHubStats();

  return (
    <section id="features" className="section-y scroll-mt-16 bg-background">
      <div className="container">
        <SectionHeader
          title={t.features.title}
          subtitle={t.features.subtitle}
          className="mb-12 md:mb-16"
          subtitleClassName="mb-8"
        >
          {/* Trust Bar */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            <div className="flex items-center gap-2 text-foreground">
              <Star className="h-5 w-5 text-warning" />
              <span className="font-semibold">{formattedStars}</span>
              <span className="text-muted-foreground">{t.hero.stars}</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <GitFork className="h-5 w-5 text-primary" />
              <span className="font-semibold">{formattedForks}</span>
              <span className="text-muted-foreground">{t.hero.forks}</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Layers className="h-5 w-5 text-success" />
              <span className="font-semibold">6</span>
              <span className="text-muted-foreground">{t.hero.channelsLabel}</span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              {t.hero.stackBadge}
            </span>
          </div>
        </SectionHeader>

        {/* 6 Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {t.features.items.map((feature, index) => {
            const Icon = featureIcons[index] ?? Network;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-card via-card to-primary/[0.04] p-6 transition-all duration-300 hover:border-primary/35 hover:shadow-xl dark:to-primary/[0.08] md:p-8"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md transition-transform duration-300 group-hover:scale-105 md:h-14 md:w-14">
                  <Icon className="h-6 w-6 md:h-7 md:w-7" />
                </div>
                <h3 className="mb-2.5 text-lg font-semibold text-foreground md:text-xl">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{feature.description}</p>
                <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-primary/10 blur-3xl transition-transform duration-500 group-hover:scale-150" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
