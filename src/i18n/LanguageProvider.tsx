import { createContext, useEffect, useMemo, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { getLanguageFromPath, type Language } from "./routes";
import { translations, type TranslationSchema } from "./translations";

export interface LanguageContextValue {
  language: Language;
  t: TranslationSchema;
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: "zh",
  t: translations.zh,
});

const STORAGE_KEY = "codex2api-website-lang";

function detectInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // ignore
  }
  if (typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("en")) {
    return "en";
  }
  return "zh";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const pathLang = getLanguageFromPath(pathname);
  const language: Language = pathLang ?? detectInitialLanguage();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // ignore
    }
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    document.title =
      language === "zh"
        ? "Codex2API — 多渠道 AI 账号池与生产级 OpenAI / Anthropic 统一网关"
        : "Codex2API — Production-Ready Multi-Channel AI Gateway";
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      t: translations[language],
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
