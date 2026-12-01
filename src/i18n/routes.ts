export type Language = "zh" | "en";

export const SUPPORTED_LANGUAGES: readonly Language[] = ["zh", "en"];

export function getLanguageFromPath(pathname: string): Language | null {
  const match = pathname.match(/^\/(zh|en)(?:\/|$)/);
  return match ? (match[1] as Language) : null;
}

export function stripLanguagePrefix(pathname: string): string {
  const stripped = pathname.replace(/^\/(zh|en)(?=\/|$)/, "");
  return stripped || "/";
}

export function getLocalizedPath(path: string, language: Language): string {
  const [rawPath, hash = ""] = path.split("#");
  const clean = stripLanguagePrefix(rawPath.startsWith("/") ? rawPath : `/${rawPath}`);
  const prefix = `/${language}`;
  const full = clean === "/" ? prefix : `${prefix}${clean}`;
  return hash ? `${full}#${hash}` : full;
}
