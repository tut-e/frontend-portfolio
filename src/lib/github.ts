import { cacheLife } from "next/cache";

export interface LatestCommitData {
  repo: string;
  message: string;
  url: string;
  date: string;
}

const GITHUB_HEADERS: HeadersInit = {
  Accept: "application/vnd.github.v3+json",
  "User-Agent": "NextJS-Portfolio-App",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

export async function getLatestGithubCommit(
  username = "tut-e",
): Promise<LatestCommitData | null> {
  "use cache";
  cacheLife("hours"); // Кэшируем на 1 час, чтобы не упереться в лимиты GitHub API

  try {
    // 1. Получаем самый свежеобновлённый публичный репозиторий
    const reposRes = await fetch(
      `https://api.github.com/users/${username}/repos?sort=pushed&direction=desc&per_page=5&type=owner`,
      { headers: GITHUB_HEADERS },
    );

    if (!reposRes.ok) return null;

    const repos = await reposRes.json();
    if (!Array.isArray(repos) || repos.length === 0) return null;

    // Берём первый не-форк репозиторий (или самый первый, если все форки)
    const targetRepo = repos.find((r: any) => !r.fork) ?? repos[0];

    // 2. Получаем последний коммит из этого репозитория
    const commitsRes = await fetch(
      `https://api.github.com/repos/${targetRepo.full_name}/commits?per_page=1`,
      { headers: GITHUB_HEADERS },
    );

    if (!commitsRes.ok) return null;

    const commits = await commitsRes.json();
    const latest = commits[0];

    if (!latest?.commit) return null;

    return {
      repo: targetRepo.name,
      message: latest.commit.message.split("\n")[0], // Берем только первую строку коммита
      url: latest.html_url,
      date: latest.commit.author?.date ?? targetRepo.pushed_at,
    };
  } catch {
    return null;
  }
}
