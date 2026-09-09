// lib/github.ts
interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  homepage: string | null;
  language: string;
  stargazers_count: number;
  topics: string[];
}

export interface ProcessedRepo {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
}

export async function getGitHubRepos(
  username: string
): Promise<ProcessedRepo[]> {
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github.v3+json',
    };

    // Add GitHub token if available (increases rate limits)
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const response = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=10`,
      {
        headers,
        next: { revalidate: 3600 }, // Cache for 1 hour
      }
    );

    if (!response.ok) {
      console.error(`GitHub API error: ${response.status}`);
      return [];
    }

    const repos: GitHubRepo[] = await response.json();

    // Process repos to match your Project interface
    return repos.map((repo) => ({
      id: repo.id,
      title: repo.name,
      description: repo.description || 'No description provided',
      tags: repo.language ? [repo.language, ...(repo.topics || [])] : repo.topics || [],
      link: repo.homepage || undefined,
      github: repo.html_url,
    }));
  } catch (error) {
    console.error('Failed to fetch GitHub repos:', error);
    return [];
  }
}

export async function getGitHubStats(username: string) {
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github.v3+json',
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const response = await fetch(`https://api.github.com/users/${username}`, {
      headers,
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error('Failed to fetch GitHub stats:', error);
    return null;
  }
}
