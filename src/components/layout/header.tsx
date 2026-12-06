import { ThemeToggle } from "@/components/ui/theme-toggle";
import { CommandShortcut } from "@/components/ui/command-shortcut";
import { Command } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
        <a
          href="#"
          className="font-mono text-sm font-semibold tracking-tight transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          dev.portfolio
        </a>

        <nav aria-label="Основная навигация" className="hidden gap-6 sm:flex">
          <a
            href="#projects"
            className="text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
          >
            Проекты
          </a>
          <a
            href="#skills"
            className="text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
          >
            Подход и стек
          </a>
          <a
            href="#contact"
            className="text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
          >
            Контакты
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Открыть командную палитру (Ctrl+K или Cmd+K)"
            data-command-trigger
            className="hidden h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--muted)]/50 px-3 text-xs text-[var(--muted-foreground)] transition-colors hover:border-[var(--foreground)]/30 hover:text-[var(--foreground)] sm:flex"
          >
            <Command className="h-3.5 w-3.5" />
            <span>Поиск</span>
            <CommandShortcut />
          </button>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
