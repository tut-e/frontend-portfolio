import { cacheLife } from "next/cache";
import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";
import { SHARED_INFO } from "@/data/portfolio";
import { T } from "@/components/providers/language-provider";
import { getLatestGithubCommit } from "@/lib/github";

async function getCurrentYear() {
  "use cache";
  cacheLife("days"); // Кэшируем значение, чтобы не пересчитывать на каждый запрос
  return new Date().getFullYear();
}

export default async function Home() {
  const [currentYear, latestCommit] = await Promise.all([
    getCurrentYear(),
    getLatestGithubCommit("tut-e"),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-4xl flex-1 px-6">
        <Hero latestCommit={latestCommit} />

        {/* Слот под секцию интерактивных проектов (#projects) */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="scroll-mt-20 border-t border-[var(--border)] py-20"
        >
          <h2
            id="projects-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            <T ru="Избранные проекты" en="Featured Projects" />
          </h2>
          <p className="mt-2 text-[var(--muted-foreground)]">
            <T
              ru="Секция с интерактивными кейсами скоро появится здесь."
              en="Interactive case studies section coming soon."
            />
          </p>
        </section>

        <Skills />
        <Contact />
      </main>

      <footer>
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-6 text-xs text-neutral-500 sm:flex-row">
          <p>
            © {currentYear} {SHARED_INFO.name}.{" "}
            <T ru="Все права защищены." en="All rights reserved." />
          </p>
          <p className="font-mono">
            Next.js • TypeScript • Tailwind CSS • Motion
          </p>
        </div>
      </footer>
    </div>
  );
}
