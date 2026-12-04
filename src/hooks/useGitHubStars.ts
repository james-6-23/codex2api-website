import { useState, useEffect } from "react";
import { SITE_LINKS } from "@/lib/constants";

interface RepoStats {
  stars: number | null;
  forks: number | null;
  version: string;
  loading: boolean;
  formattedStars: string;
  formattedForks: string;
}

type FetchedStats = {
  stars: number | null;
  forks: number | null;
  version: string | null;
};

interface GitHubRelease {
  tag_name?: string;
  draft?: boolean;
  prerelease?: boolean;
}

const FALLBACK_VERSION = "3.2.6";
const statsRequests = new Map<string, Promise<FetchedStats>>();

async function fetchStats(repo: string): Promise<FetchedStats> {
  const stats: FetchedStats = { stars: null, forks: null, version: null };
  try {
    const repoRes = await fetch(`https://api.github.com/repos/${repo}`);
    if (repoRes.ok) {
      const data = await repoRes.json();
      stats.stars = typeof data.stargazers_count === "number" ? data.stargazers_count : null;
      stats.forks = typeof data.forks_count === "number" ? data.forks_count : null;
    }

    const relRes = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=10`);
    if (relRes.ok) {
      const releases: GitHubRelease[] = await relRes.json();
      const latest = releases.find((r) => !r.draft && !r.prerelease);
      stats.version = latest?.tag_name?.replace(/^v/, "") ?? null;
    }
  } catch {
    // Graceful fallback when rate-limited or offline
  }
  return stats;
}

function formatCount(count: number | null): string {
  if (count === null) return "Open Source";
  if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
  return count.toString();
}

export function useGitHubStats(repo: string = SITE_LINKS.repo): RepoStats {
  const [stats, setStats] = useState<FetchedStats | null>(null);

  useEffect(() => {
    let active = true;
    let request = statsRequests.get(repo);
    if (!request) {
      request = fetchStats(repo);
      statsRequests.set(repo, request);
    }
    request.then((res) => {
      if (active) setStats(res);
    });
    return () => {
      active = false;
    };
  }, [repo]);

  return {
    stars: stats?.stars ?? null,
    forks: stats?.forks ?? null,
    version: stats?.version ?? FALLBACK_VERSION,
    loading: stats === null,
    formattedStars: stats?.stars != null ? formatCount(stats.stars) : "Star",
    formattedForks: stats?.forks != null ? formatCount(stats.forks) : "Fork",
  };
}
