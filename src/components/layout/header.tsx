"use client";

import { useState } from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { CommandShortcut } from "@/components/ui/command-shortcut";
import { Command, Menu, X } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { AnimatePresence, motion } from "motion/react";

export function Header() {
  const { locale } = useLanguage();
  const t = PORTFOLIO_DATA[locale].nav;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "#projects", label: t.projects },
    { href: "#skills", label: t.skills },
    { href: "#contact", label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
        <a
          href="#"
          className="font-mono text-sm font-semibold tracking-tight transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          dev.portfolio
        </a>

        {/* Десктопная навигация */}
        <nav aria-label="Основная навигация" className="hidden gap-6 sm:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Открыть командную палитру (Ctrl+K или Cmd+K)"
            data-command-trigger
            className="hidden h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--muted)]/50 px-3 text-xs text-[var(--muted-foreground)] transition-colors hover:border-[var(--foreground)]/30 hover:text-[var(--foreground)] sm:flex"
          >
            <Command className="h-3.5 w-3.5" />
            <span>{t.search}</span>
            <CommandShortcut />
          </button>

          <LanguageToggle />
          <ThemeToggle />

          {/* Кнопка бургер-меню для мобильных */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--muted)]/50 text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] sm:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Выпадающее мобильное меню */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            aria-label="Мобильная навигация"
            className="overflow-hidden border-b border-[var(--border)] bg-[var(--background)] sm:hidden"
          >
            <div className="flex flex-col space-y-3 px-6 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
