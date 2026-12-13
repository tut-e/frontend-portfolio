"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import { SHARED_INFO } from "@/data/portfolio";
import { useLanguage } from "@/components/providers/language-provider";
import { useKworkMode } from "@/hooks/use-kwork-mode";
import {
  Briefcase,
  Check,
  Code2,
  Copy,
  ExternalLink,
  FileDown,
  Languages,
  Mail,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { SiGithub, SiTelegram, SiHabr } from "@icons-pack/react-simple-icons";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const { locale, toggleLocale } = useLanguage();
  const isKworkMode = useKworkMode();

  const isRu = locale === "ru";

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.code === "KeyK") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const handleTriggerClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-command-trigger]")) {
        setOpen(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleTriggerClick);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleTriggerClick);
    };
  }, []);

  const runCommand = (callback: () => void) => {
    setOpen(false);
    callback();
  };

  const navigateTo = (hash: string) => {
    const element = document.querySelector(hash);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.hash = hash;
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SHARED_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SHARED_INFO.email}`;
    }
  };

  if (!open) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isRu ? "Командная палитра" : "Command palette"}
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[15vh]"
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <Command
        label={isRu ? "Меню быстрых команд" : "Quick commands menu"}
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] shadow-2xl"
      >
        <div className="flex items-center border-b border-[var(--border)] px-4">
          <Search className="mr-3 h-4 w-4 shrink-0 text-[var(--muted-foreground)]" />
          <Command.Input
            autoFocus
            placeholder={
              isRu
                ? "Введите команду или раздел..."
                : "Type a command or section..."
            }
            className="flex h-12 w-full bg-transparent text-sm outline-none placeholder:text-[var(--muted-foreground)]"
          />
          <kbd className="rounded border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
            ESC
          </kbd>
        </div>

        <Command.List
          data-lenis-prevent
          className="max-h-80 overflow-y-auto p-2 text-sm"
        >
          <Command.Empty className="py-8 text-center text-sm text-[var(--muted-foreground)]">
            {isRu
              ? "Ничего не найдено. Попробуйте другой запрос."
              : "No results found. Try another query."}
          </Command.Empty>

          {/* Группа 1: Навигация */}
          <Command.Group
            heading={isRu ? "Навигация" : "Navigation"}
            className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[var(--muted-foreground)]"
          >
            <Command.Item
              value="проекты кейсы работы projects"
              onSelect={() => runCommand(() => navigateTo("#projects"))}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 aria-selected:bg-[var(--muted)]"
            >
              <Briefcase className="h-4 w-4 text-[var(--muted-foreground)]" />
              <span>{isRu ? "Избранные проекты" : "Featured projects"}</span>
            </Command.Item>

            <Command.Item
              value="навыки стек технологии подход skills"
              onSelect={() => runCommand(() => navigateTo("#skills"))}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 aria-selected:bg-[var(--muted)]"
            >
              <Code2 className="h-4 w-4 text-[var(--muted-foreground)]" />
              <span>
                {isRu ? "Инженерный подход и стек" : "Engineering & stack"}
              </span>
            </Command.Item>

            <Command.Item
              value="контакты заказ связь contact kwork"
              onSelect={() => runCommand(() => navigateTo("#contact"))}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 aria-selected:bg-[var(--muted)]"
            >
              <Mail className="h-4 w-4 text-[var(--muted-foreground)]" />
              <span>
                {isKworkMode
                  ? isRu
                    ? "Заказать на Kwork"
                    : "Order on Kwork"
                  : isRu
                    ? "Контакты и форма связи"
                    : "Contact & form"}
              </span>
            </Command.Item>
          </Command.Group>

          {/* Группа 2: Быстрые действия */}
          <Command.Group
            heading={isRu ? "Действия" : "Actions"}
            className="mt-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[var(--muted-foreground)]"
          >
            {!isKworkMode && (
              <>
                <Command.Item
                  value="скачать резюме cv pdf download"
                  onSelect={() =>
                    runCommand(() => {
                      const link = document.createElement("a");
                      link.href = SHARED_INFO.cvUrl;
                      link.download = "CV_Frontend_Developer.pdf";
                      link.click();
                    })
                  }
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 aria-selected:bg-[var(--muted)]"
                >
                  <FileDown className="h-4 w-4 text-[var(--muted-foreground)]" />
                  <span>
                    {isRu ? "Скачать резюме (CV.pdf)" : "Download CV (CV.pdf)"}
                  </span>
                </Command.Item>

                <Command.Item
                  value="скопировать почту email copy"
                  onSelect={() => runCommand(copyEmail)}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 aria-selected:bg-[var(--muted)]"
                >
                  <div className="flex items-center gap-3">
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4 text-[var(--muted-foreground)]" />
                    )}
                    <span>
                      {isRu
                        ? `Скопировать Email (${SHARED_INFO.email})`
                        : `Copy Email (${SHARED_INFO.email})`}
                    </span>
                  </div>
                </Command.Item>
              </>
            )}

            <Command.Item
              value="переключить тему светлая темная theme"
              onSelect={() =>
                runCommand(() => setTheme(isDark ? "light" : "dark"))
              }
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 aria-selected:bg-[var(--muted)]"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-[var(--muted-foreground)]" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--muted-foreground)]" />
              )}
              <span>
                {isDark
                  ? isRu
                    ? "Включить светлую тему"
                    : "Switch to light theme"
                  : isRu
                    ? "Включить темную тему"
                    : "Switch to dark theme"}
              </span>
            </Command.Item>

            <Command.Item
              value="переключить язык смена языка language english русский"
              onSelect={() => runCommand(toggleLocale)}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 aria-selected:bg-[var(--muted)]"
            >
              <Languages className="h-4 w-4 text-[var(--muted-foreground)]" />
              <span>
                {isRu
                  ? "Switch to English (EN)"
                  : "Переключить на русский (RU)"}
              </span>
            </Command.Item>
          </Command.Group>

          {/* Группа 3: Внешние ссылки */}
          <Command.Group
            heading={isRu ? "Ссылки" : "Links"}
            className="mt-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[var(--muted-foreground)]"
          >
            {isKworkMode ? (
              <Command.Item
                value="открыть kwork кворк профиль заказ"
                onSelect={() =>
                  runCommand(() =>
                    window.open(
                      SHARED_INFO.kworkUrl,
                      "_blank",
                      "noopener,noreferrer",
                    ),
                  )
                }
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 aria-selected:bg-[var(--muted)]"
              >
                <ExternalLink className="h-4 w-4 text-[var(--muted-foreground)]" />
                <span>
                  {isRu ? "Открыть профиль на Kwork" : "Open Kwork profile"}
                </span>
              </Command.Item>
            ) : (
              SHARED_INFO.socials.map((social) => (
                <Command.Item
                  key={social.name}
                  value={`открыть open ${social.name.toLowerCase()}`}
                  onSelect={() =>
                    runCommand(() =>
                      window.open(social.url, "_blank", "noopener,noreferrer"),
                    )
                  }
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 aria-selected:bg-[var(--muted)]"
                >
                  {social.name === "GitHub" && (
                    <SiGithub className="h-4 w-4 text-[var(--muted-foreground)]" />
                  )}
                  {social.name === "Telegram" && (
                    <SiTelegram className="h-4 w-4 text-[var(--muted-foreground)]" />
                  )}
                  {social.name === "Habr" && (
                    <SiHabr className="h-4 w-4 text-[var(--muted-foreground)]" />
                  )}
                  {!["GitHub", "Telegram", "Habr"].includes(social.name) && (
                    <ExternalLink className="h-4 w-4 text-[var(--muted-foreground)]" />
                  )}
                  <span>
                    {isRu ? `Открыть ${social.name}` : `Open ${social.name}`}
                  </span>
                </Command.Item>
              ))
            )}
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}
