"use client";

import { PORTFOLIO_DATA, SHARED_INFO } from "@/data/portfolio";
import { useLanguage } from "@/components/providers/language-provider";
import { GithubCommitBadge } from "@/components/ui/github-commit-badge";
import type { LatestCommitData } from "@/lib/github";
import { ArrowDownRight, FileDown } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  latestCommit?: LatestCommitData | null;
}

export function Hero({ latestCommit }: HeroProps) {
  const { locale } = useLanguage();
  const profile = PORTFOLIO_DATA[locale].profile;

  return (
    <section aria-labelledby="hero-heading" className="py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="space-y-6"
      >
        {/* Бейджи: статус доступности и последний коммит GitHub */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--muted)]/60 px-3.5 py-1.5 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              {profile.isAvailable && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              )}
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  profile.isAvailable ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
            </span>
            <span>{profile.status}</span>
          </div>

          <GithubCommitBadge data={latestCommit ?? null} />
        </div>

        {/* Заголовок и позиционирование */}
        <div className="space-y-4">
          <p className="font-mono text-sm text-[var(--accent)]">
            {SHARED_INFO.name} — {profile.role}
          </p>
          <h1
            id="hero-heading"
            className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            {profile.headline}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
            {profile.bio}
          </p>
        </div>

        {/* Целевые кнопки */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#projects"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--foreground)] px-6 text-sm font-medium text-[var(--background)] transition-transform hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <span>{profile.ctaProjects}</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <a
            href={SHARED_INFO.cvUrl}
            download="CV_Frontend_Developer.pdf"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] px-6 text-sm font-medium transition-colors hover:bg-[var(--muted)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <FileDown className="h-4 w-4" />
            <span>{profile.ctaCv}</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
