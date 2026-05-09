import { v4 as uuid } from 'uuid'
import type { GitHubUser, GitHubRepo, ResumeData } from '@/types'

export function buildResumeFromGitHub(
  user: GitHubUser,
  repos: GitHubRepo[]
): Partial<ResumeData> {
  // Unique languages across non-forked repos, sorted by frequency
  const langCount: Record<string, number> = {}
  repos
    .filter((r) => !r.fork && r.language)
    .forEach((r) => {
      langCount[r.language!] = (langCount[r.language!] ?? 0) + 1
    })
  const skills = Object.entries(langCount)
    .sort((a, b) => b[1] - a[1])
    .map(([lang]) => lang)

  // Top 4 non-fork repos by stars
  const projects = repos
    .filter((r) => !r.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 4)
    .map((r) => ({
      id: uuid(),
      name: r.name,
      description: r.description,
      url: r.html_url,
      language: r.language,
      stars: r.stargazers_count,
    }))

  return {
    name: user.name ?? '',
    bio: user.bio ?? '',
    location: user.location,
    github: user.html_url,
    website: user.blog,
    skills,
    projects,
    experience: [],  // user fills these in manually
  }
}

// Fetch all repo languages in detail (secondary enrichment, optional)
export async function fetchRepoLanguages(
  repos: GitHubRepo[],
  token: string
): Promise<string[]> {
  const results = await Promise.allSettled(
    repos.slice(0, 10).map((repo) =>
      fetch(`https://api.github.com/repos/${repo.name}/languages`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => r.json())
    )
  )

  const allLangs = new Set<string>()
  results.forEach((r) => {
    if (r.status === 'fulfilled') {
      Object.keys(r.value).forEach((lang) => allLangs.add(lang))
    }
  })

  return Array.from(allLangs)
}
