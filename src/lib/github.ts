export interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics: string[];
}

export interface GitHubProfile {
  login: string;
  name: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
}

const GITHUB_USERNAME = "Pranyl1basnyat";
const CACHE_KEY = "github-cache";
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour

interface CacheData {
  timestamp: number;
  profile: GitHubProfile;
  repos: GitHubRepo[];
}

export async function fetchGitHubData(): Promise<CacheData> {
  // Try cache first
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const data: CacheData = JSON.parse(cached);
        if (Date.now() - data.timestamp < CACHE_DURATION) {
          return data;
        }
      }
    } catch {
      // Cache unavailable, continue to fetch
    }
  }

  const headers = { Accept: "application/vnd.github+json" };

  const [profileRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
    fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      { headers }
    ),
  ]);

  if (!profileRes.ok || !reposRes.ok) {
    throw new Error("Failed to fetch GitHub data");
  }

  const profile: GitHubProfile = await profileRes.json();
  const repos: GitHubRepo[] = await reposRes.json();

  const data: CacheData = { timestamp: Date.now(), profile, repos };

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch {
      // Storage unavailable
    }
  }

  return data;
}