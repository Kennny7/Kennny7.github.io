export interface GitHubRepoData {
  stars: number;
  forks: number;
  language: string | null;
  description: string | null;
  updatedAt: string;
}

const repoCache = new Map<string, GitHubRepoData | null>();

export async function fetchGitHubRepo(repoUrl: string): Promise<GitHubRepoData | null> {
  if (repoCache.has(repoUrl)) return repoCache.get(repoUrl) ?? null;

  try {
    // Extract owner/repo from URL like https://github.com/Kennny7/repo-name
    const match = repoUrl.match(/github\.com\/([^/]+)\/([^/]+)/);
    if (!match) return null;
    const [, owner, rawRepo] = match;
    const repo = rawRepo.replace(/\.git$/, '').replace(/\/$/, '');

    const headers: HeadersInit = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'Kennny7-Portfolio-Builder',
    };
    const token = process.env.GITHUB_TOKEN || import.meta.env.GITHUB_TOKEN;
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}`, { headers });
    if (!response.ok) {
      repoCache.set(repoUrl, null);
      return null;
    }

    const data = await response.json();
    const result: GitHubRepoData = {
      stars: data.stargazers_count,
      forks: data.forks_count,
      language: data.language,
      description: data.description,
      updatedAt: data.pushed_at ?? data.updated_at,
    };
    repoCache.set(repoUrl, result);
    return result;
  } catch (error) {
    console.warn(`Failed to fetch GitHub data for ${repoUrl}:`, error);
    repoCache.set(repoUrl, null);
    return null;
  }
}