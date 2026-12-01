import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/useLanguage";
import { getLocalizedPath } from "@/i18n/routes";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ChannelLogo } from "@/components/site/ChannelLogo";

export function ChannelsSection() {
  const { language, t } = useLanguage();

  return (
    <section id="channels" className="section-y bg-muted/40">
      <div className="container">
        <SectionHeader
          badge={t.channels.badge}
          title={t.channels.title}
          subtitle={t.channels.subtitle}
          className="mb-10 md:mb-14"
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.channels.items.map((channel, index) => (
            <motion.div
              key={channel.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="group relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-xl"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/80 bg-background shadow-sm transition-transform duration-300 group-hover:scale-105 dark:bg-muted/60">
                    <ChannelLogo channel={channel.id} size={24} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">{channel.name}</h3>
                    <span className="text-xs font-medium text-muted-foreground">{channel.vendor}</span>
                  </div>
                </div>
                <Link
                  to={getLocalizedPath("/integrate", language)}
                  aria-label={channel.name}
                  className="rounded-lg p-1.5 text-muted-foreground opacity-70 transition-all group-hover:bg-muted group-hover:text-primary group-hover:opacity-100"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{channel.description}</p>

              <div className="mb-4 rounded-xl bg-muted/60 px-3 py-2 text-xs text-muted-foreground">
                <span className="font-mono text-[11px]">{channel.credentials}</span>
              </div>

              <div className="mt-auto flex flex-wrap gap-1.5">
                {channel.protocols.map((proto) => (
                  <span
                    key={proto}
                    className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-foreground/80"
                  >
                    {proto}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
