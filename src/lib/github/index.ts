export interface Repo {
  id: number; name: string; full_name: string; description: string | null; homepage: string | null; html_url: string;
  language: string | null; topics?: string[]; stargazers_count: number; forks_count: number; pushed_at: string;
  fork: boolean; archived: boolean; disabled?: boolean;
}
export interface Override { hidden?: boolean; allowArchived?: boolean; displayTitle?: string; highlightNote?: string; previewImage?: string }
export interface GitHubProject {
  id: number; name: string; fullName: string; description: string | null; homepage: string | null; htmlUrl: string;
  language: string | null; topics: string[]; stars: number; forks: number; isPinned: boolean; pushedAt: string; score: number;
  displayTitle?: string; previewImage?: string; highlightNote?: string;
}
export interface GitHubSnapshot { username: string; lastSyncedAt: string; projects: GitHubProject[] }

export const MAX_PROJECTS = 6;
const MONTH = 30 * 24 * 60 * 60 * 1000;
const webUrl = (value: string | null) => (value && /^https?:\/\//.test(value) ? value : null);

export function isEligible(repo: Repo, override: Override = {}): boolean {
  if (override.hidden || repo.fork || repo.disabled) return false;
  if (repo.archived && !override.allowArchived) return false;
  return Boolean(repo.description || webUrl(repo.homepage));
}

export function scoreRepo(repo: Repo, isPinned: boolean, override: Override, now: Date): number {
  const topics = repo.topics ?? [];
  const age = now.getTime() - new Date(repo.pushed_at).getTime();
  let score = 0;
  if (isPinned) score += 50;
  if (topics.includes('featured') || topics.includes('portfolio')) score += 40;
  if (webUrl(repo.homepage)) score += 20;
  if (override.previewImage) score += 15;
  score += Math.min(repo.stargazers_count * 3, 30);
  if (age <= 6 * MONTH) score += 15;
  else if (age <= 12 * MONTH) score += 8;
  if (repo.description && topics.length >= 2) score += 10;
  return score;
}

export function buildProjects(repos: Repo[], overrides: Record<string, Override>, pinned: string[], now: Date): GitHubProject[] {
  return repos
    .filter((repo) => isEligible(repo, overrides[repo.name]))
    .map((repo) => {
      const override = overrides[repo.name] ?? {};
      const isPinned = pinned.includes(repo.name);
      return {
        id: repo.id, name: repo.name, fullName: repo.full_name, description: repo.description, homepage: webUrl(repo.homepage),
        htmlUrl: repo.html_url, language: repo.language, topics: repo.topics ?? [], stars: repo.stargazers_count,
        forks: repo.forks_count, isPinned, pushedAt: repo.pushed_at, score: scoreRepo(repo, isPinned, override, now),
        displayTitle: override.displayTitle, previewImage: override.previewImage, highlightNote: override.highlightNote,
      };
    })
    .sort((a, b) => b.score - a.score || b.pushedAt.localeCompare(a.pushedAt))
    .slice(0, MAX_PROJECTS);
}

/** Retrato novo; em qualquer erro (ou resposta vazia) mantém o anterior. */
export async function syncSnapshot(
  previous: GitHubSnapshot,
  fetchData: () => Promise<{ repos: Repo[]; pinned: string[] }>,
  overrides: Record<string, Override>,
  now = new Date(),
): Promise<GitHubSnapshot> {
  try {
    const { repos, pinned } = await fetchData();
    if (!Array.isArray(repos) || repos.length === 0) return previous;
    return { username: previous.username, lastSyncedAt: now.toISOString(), projects: buildProjects(repos, overrides, pinned, now) };
  } catch (error) {
    console.warn(`GitHub indisponível, mantendo o retrato de ${previous.lastSyncedAt}: ${String(error)}`);
    return previous;
  }
}
