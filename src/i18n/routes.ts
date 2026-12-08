export type Language = "zh" | "en";

export const SUPPORTED_LANGUAGES: readonly Language[] = ["zh", "en"];

export function stripLanguagePrefix(pathname: string): string {
  const stripped = pathname.replace(/^\/(zh|en)(?=\/|$)/, "");
  return stripped || "/";
}

export function getLocalizedPath(path: string, language: Language): string {
  const [rawPath, hash = ""] = path.split("#");
  const normalized = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
  const clean = stripLanguagePrefix(normalized).replace(/\/+$/, "") || "/";
  const full = clean === "/" ? `/${language}/` : `/${language}${clean}/`;
  return hash ? `${full}#${hash}` : full;
}

export function getAlternateUrls(routePath: string, siteOrigin = "https://codex2api.site") {
  const clean = stripLanguagePrefix(routePath).replace(/\/+$/, "") || "/";
  const zhPath = clean === "/" ? "/zh/" : `/zh${clean}/`;
  const enPath = clean === "/" ? "/en/" : `/en${clean}/`;
  return {
    zhUrl: `${siteOrigin}${zhPath}`,
    enUrl: `${siteOrigin}${enPath}`,
    defaultUrl: `${siteOrigin}${clean === "/" ? "/" : `${clean}/`}`,
  };
}
