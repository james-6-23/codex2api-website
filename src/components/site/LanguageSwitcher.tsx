import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Check } from "lucide-react";
import { useLanguage } from "@/i18n/useLanguage";
import { getLocalizedPath, type Language } from "@/i18n/routes";
import { cn } from "@/lib/utils";

const languages: { code: Language; label: string; short: string }[] = [
  { code: "zh", label: "简体中文", short: "中文" },
  { code: "en", label: "English", short: "EN" },
];

export function LanguageSwitcher() {
  const { language } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const currentLang = languages.find((l) => l.code === language) ?? languages[0];

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={`Select language (current: ${currentLang.label})`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="flex h-8 items-center gap-1.5 rounded-xl border border-border/70 bg-background/80 px-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-muted"
      >
        <Globe className="h-4 w-4 text-muted-foreground" />
        <span>{currentLang.short}</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} aria-hidden="true" />
            <motion.ul
              role="listbox"
              aria-label="Language"
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.14 }}
              className="absolute right-0 top-full z-50 mt-2 min-w-[136px] overflow-hidden rounded-xl border border-border bg-popover p-1 shadow-xl"
            >
              {languages.map((lang) => {
                const selected = language === lang.code;
                return (
                  <li key={lang.code} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      onClick={() => {
                        navigate(`${getLocalizedPath(location.pathname, lang.code)}${location.search}${location.hash}`);
                        setIsOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors",
                        selected ? "bg-accent font-medium text-accent-foreground" : "text-foreground hover:bg-muted",
                      )}
                    >
                      <span>{lang.label}</span>
                      {selected && <Check className="h-4 w-4 text-primary" />}
                    </button>
                  </li>
                );
              })}
            </motion.ul>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
