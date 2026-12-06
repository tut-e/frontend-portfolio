"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useLanguage } from "@/components/providers/language-provider";

export function Skills() {
  const { locale } = useLanguage();
  const { sections, skillGroups } = PORTFOLIO_DATA[locale];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-t border-[var(--border)] py-20"
    >
      <div className="mb-12 space-y-2">
        <h2
          id="skills-heading"
          className="text-2xl font-bold tracking-tight sm:text-3xl"
        >
          {sections.skillsTitle}
        </h2>
        <p className="text-[var(--muted-foreground)]">
          {sections.skillsSubtitle}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--muted)]/30 p-6 transition-colors hover:border-[var(--foreground)]/20"
          >
            <div className="space-y-2">
              <h3 className="font-semibold tracking-tight">{group.category}</h3>
              <p className="text-sm text-[var(--muted-foreground)]">
                {group.description}
              </p>
            </div>

            <ul
              className="mt-6 flex flex-wrap gap-2"
              aria-label={group.category}
            >
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 font-mono text-xs"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
