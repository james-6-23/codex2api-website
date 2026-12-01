import { motion } from "framer-motion";
import { Github, MessageCircle, Send } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLanguage } from "@/i18n/useLanguage";
import { SITE_LINKS } from "@/lib/constants";

export function FAQSection() {
  const { language, t } = useLanguage();

  return (
    <section id="faq" className="section-y border-t border-border/60 bg-muted/25">
      <div className="container max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4"
          >
            <div className="lg:sticky lg:top-28">
              <span className="mb-4 inline-flex rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                FAQ
              </span>
              <h2 className="font-display text-2xl font-extrabold tracking-tight leading-[1.18] text-foreground sm:text-3xl md:text-4xl">
                {t.faq.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{t.faq.subtitle}</p>

              <div className="mt-7 space-y-2.5">
                <a
                  href={SITE_LINKS.issues}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/40"
                >
                  <Github className="h-4 w-4 text-primary" />
                  <span>{language === "zh" ? "GitHub Issues 提问" : "Ask on GitHub Issues"}</span>
                </a>
                <a
                  href={SITE_LINKS.qqGroup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/40"
                >
                  <MessageCircle className="h-4 w-4 text-cyan-500" />
                  <span>{language === "zh" ? `QQ 交流群 (${SITE_LINKS.qqGroupId})` : `QQ Group (${SITE_LINKS.qqGroupId})`}</span>
                </a>
                <a
                  href={SITE_LINKS.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/40"
                >
                  <Send className="h-4 w-4 text-violet-500" />
                  <span>Telegram</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Minimalist Divider Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-8"
          >
            <div className="bento-card px-6 py-2 sm:px-8">
              <Accordion type="single" collapsible className="divide-y divide-border/70">
                {t.faq.items.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border-none">
                    <AccordionTrigger className="py-5 text-left text-base font-semibold text-foreground hover:text-primary hover:no-underline md:text-[17px]">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
