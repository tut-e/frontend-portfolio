import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";
import { PROFILE } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-4xl flex-1 px-6">
        <Hero />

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
            Избранные проекты
          </h2>
          <p className="mt-2 text-[var(--muted-foreground)]">
            Секция с интерактивными кейсами скоро появится здесь.
          </p>
        </section>

        <Skills />
        <Contact />
      </main>

      <footer className="border-t border-[var(--border)] py-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-6 text-xs text-[var(--muted-foreground)] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Все права защищены.
          </p>
          <p className="font-mono">
            Next.js • TypeScript • Tailwind CSS • Motion
          </p>
        </div>
      </footer>
    </div>
  );
}
