//
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function Home() {
  return (
    <main className="mx-auto min-h-[200vh] max-w-4xl px-6 py-12">
      <header className="flex items-center justify-between">
        <span className="font-mono text-sm font-medium">dev.portfolio</span>
        <ThemeToggle />
      </header>
      <section className="mt-24">
        <h1 className="text-4xl font-bold tracking-tight">
          Архитектура готова
        </h1>
        <p className="mt-4 text-[var(--muted-foreground)]">
          Попробуйте переключить тему или поскроллить страницу вниз.
        </p>
      </section>
    </main>
  );
}
