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
    <footer className="border-t border-border bg-card py-12 dark:bg-background md:py-20">
      <div className="container">
        <div className="mb-10 grid grid-cols-1 gap-8 sm:grid-cols-2 md:mb-16 md:grid-cols-5 md:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 md:col-span-2">
            <div className="mb-4 flex items-center gap-2.5">
              <BrandLogo className="h-8 w-8" />
              <span className="text-lg font-bold text-foreground">Codex2API</span>
            </div>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-muted-foreground">{t.footer.tagline}</p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="mb-4 font-semibold text-foreground">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.internal ? (
                      <Link
                        to={getLocalizedPath(link.href, language)}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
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

        <div className="flex flex-col items-start justify-between gap-3 border-t border-border pt-8 sm:items-center md:flex-row">
          <p className="text-sm text-muted-foreground">
            {t.footer.copyright.replace("{year}", String(new Date().getFullYear()))}
          </p>
          <p className="text-sm text-muted-foreground">{t.footer.madeWith}</p>
        </div>
      </div>
    </footer>
  );
}
