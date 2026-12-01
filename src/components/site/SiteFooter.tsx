import { Github, MessageCircle, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/useLanguage";
import { getLocalizedPath } from "@/i18n/routes";
import { SITE_LINKS } from "@/lib/constants";
import { BrandLogo } from "./BrandLogo";

type FooterLink = {
  label: string;
  href: string;
  internal?: boolean;
};

export function SiteFooter() {
  const { language, t } = useLanguage();

  const sections: Array<{ title: string; links: FooterLink[] }> = [
    {
      title: t.footer.product.title,
      links: [
        { label: t.footer.product.features, href: "/#features", internal: true },
        { label: t.footer.product.deploy, href: "/deploy", internal: true },
        { label: t.footer.product.integrate, href: "/integrate", internal: true },
        { label: t.footer.product.liveDemo, href: SITE_LINKS.demo },
      ],
    },
    {
      title: t.footer.resources.title,
      links: [
        { label: t.footer.resources.docs, href: "/docs", internal: true },
        { label: t.footer.resources.apiRef, href: "/docs?doc=API", internal: true },
        { label: t.footer.resources.architecture, href: "/docs?doc=ARCHITECTURE", internal: true },
        { label: t.footer.resources.changelog, href: "/changelog", internal: true },
      ],
    },
    {
      title: t.footer.community.title,
      links: [
        { label: t.footer.community.github, href: SITE_LINKS.github },
        { label: t.footer.community.issues, href: SITE_LINKS.issues },
        { label: t.footer.community.qqGroup, href: SITE_LINKS.qqGroup },
        { label: t.footer.community.telegram, href: SITE_LINKS.telegram },
      ],
    },
  ];

  const socialLinks = [
    { label: "GitHub", href: SITE_LINKS.github, icon: Github },
    { label: "Telegram", href: SITE_LINKS.telegram, icon: Send },
    { label: "QQ Group", href: SITE_LINKS.qqGroup, icon: MessageCircle },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-border/70 bg-background">
      {/* Subtle Prism Hairline */}
      <div className="prism-line h-px w-full opacity-70" />

      <div className="container py-14 md:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 md:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <BrandLogo className="h-9 w-9 rounded-xl" />
              <div>
                <div className="font-display text-lg font-extrabold text-foreground">Codex2API</div>
                <div className="font-mono text-[11px] text-muted-foreground">codex2api.site · MIT Open Source</div>
              </div>
            </div>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-muted-foreground">{t.footer.tagline}</p>

            <div className="flex items-center gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <social.icon className="h-3.5 w-3.5" />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {sections.map((section) => (
            <div key={section.title} className="md:col-span-2 lg:col-span-2">
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-foreground">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.internal ? (
                      <Link
                        to={getLocalizedPath(link.href, language)}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border/70 pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground sm:text-sm">
            {t.footer.copyright.replace("{year}", String(new Date().getFullYear()))}
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>{t.footer.madeWith}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
