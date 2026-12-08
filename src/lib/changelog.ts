import { readFileSync } from "node:fs";
import { join } from "node:path";

export interface VersionMeta {
  version: string;
  date: string;
  isPreRelease: boolean;
  summary: string;
}

export interface ChangelogIndex {
  latest: string | null;
  total: number;
  versions: VersionMeta[];
}

const VERSIONS_DIR = join(process.cwd(), "public", "docs", "changelog", "versions");

let cachedIndex: ChangelogIndex | null = null;

export function getChangelogIndex(): ChangelogIndex {
  if (cachedIndex) return cachedIndex;
  const raw = readFileSync(join(VERSIONS_DIR, "index.json"), "utf8");
  cachedIndex = JSON.parse(raw) as ChangelogIndex;
  return cachedIndex;
}

export function getLatestVersion(): string {
  return getChangelogIndex().latest ?? "3.2.6";
}

export function readChangelogVersion(version: string): string {
  const raw = readFileSync(join(VERSIONS_DIR, `${version}.md`), "utf8");
  // Strip top ## vX.Y.Z heading because the page renders an editorial release header
  return raw.replace(/^##\s+.*\n+/, "");
}
