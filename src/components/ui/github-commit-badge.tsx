"use client";

import { GitCommitHorizontal, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import type { LatestCommitData } from "@/lib/github";

export function GithubCommitBadge({ data }: { data: LatestCommitData | null }) {
  const { locale } = useLanguage();

  if (!data) return null;

  return (
    <a
      href={data.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        locale === "ru"
          ? `Последний коммит на GitHub: ${data.message}`
          : `Latest GitHub commit: ${data.message}`
      }
      className="group inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--muted)]/40 px-3 py-1.5 text-xs text-[var(--muted-foreground)] transition-colors hover:border-[var(--foreground)]/30 hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      <GitCommitHorizontal className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
      <span className="shrink-0 font-mono text-[11px] font-medium text-[var(--foreground)]">
        {data.repo}:
      </span>
      <span className="truncate font-mono text-[11px]">{data.message}</span>
      <ArrowUpRight className="h-3 w-3 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
    </a>
  );
}
