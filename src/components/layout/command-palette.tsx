"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import { PROFILE } from "@/data/portfolio";
import {
  Briefcase,
  Check,
  Code2,
  Copy,
  ExternalLink,
  FileDown,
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

  useEffect(() => {
    // 1. Обработка горячих клавиш Ctrl+K / Cmd+K (работает и на русской раскладке через e.code)
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.code === "KeyK") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    // 2. Открытие по клику на кнопку-триггер в шапке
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

  // Вспомогательная функция: выполнить действие и закрыть палитру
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
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  if (!open) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Командная палитра"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[15vh]"
    >
      {/* Затемненный фон (клик закрывает палитру) */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      {/* Контейнер cmdk */}
      <Command
        label="Меню быстрых команд"
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] shadow-2xl"
      >
        {/* Поле поиска */}
        <div className="flex items-center border-b border-[var(--border)] px-4">
          <Search className="mr-3 h-4 w-4 shrink-0 text-[var(--muted-foreground)]" />
          <Command.Input
            autoFocus
            placeholder="Введите команду или раздел..."
            className="flex h-12 w-full bg-transparent text-sm outline-none placeholder:text-[var(--muted-foreground)]"
          />
          <kbd className="rounded border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
            ESC
          </kbd>
        </div>

        {/* Список команд (data-lenis-prevent нужен для скролла внутри модалки при активном Lenis) */}
        <Command.List
          data-lenis-prevent
          className="max-h-80 overflow-y-auto p-2 text-sm"
        >
          <Command.Empty className="py-8 text-center text-sm text-[var(--muted-foreground)]">
            Ничего не найдено. Попробуйте другой запрос.
          </Command.Empty>

          {/* Группа 1: Навигация */}
          <Command.Group
            heading="Навигация"
            className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[var(--muted-foreground)]"
          >
            <Command.Item
              value="проекты кейсы работы projects"
              onSelect={() => runCommand(() => navigateTo("#projects"))}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 aria-selected:bg-[var(--muted)]"
            >
              <Briefcase className="h-4 w-4 text-[var(--muted-foreground)]" />
              <span>Избранные проекты</span>
            </Command.Item>

            <Command.Item
              value="навыки стек технологии подход skills"
              onSelect={() => runCommand(() => navigateTo("#skills"))}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 aria-selected:bg-[var(--muted)]"
            >
              <Code2 className="h-4 w-4 text-[var(--muted-foreground)]" />
              <span>Инженерный подход и стек</span>
            </Command.Item>

            <Command.Item
              value="контакты форма написать связь contact"
              onSelect={() => runCommand(() => navigateTo("#contact"))}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 aria-selected:bg-[var(--muted)]"
            >
              <Mail className="h-4 w-4 text-[var(--muted-foreground)]" />
              <span>Контакты и форма связи</span>
            </Command.Item>
          </Command.Group>

          {/* Группа 2: Быстрые действия */}
          <Command.Group
            heading="Действия"
            className="mt-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[var(--muted-foreground)]"
          >
            <Command.Item
              value="скачать резюме cv pdf"
              onSelect={() =>
                runCommand(() => {
                  const link = document.createElement("a");
                  link.href = PROFILE.cvUrl;
                  link.download = "CV_Frontend_Developer.pdf";
                  link.click();
                })
              }
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 aria-selected:bg-[var(--muted)]"
            >
              <FileDown className="h-4 w-4 text-[var(--muted-foreground)]" />
              <span>Скачать резюме (CV.pdf)</span>
            </Command.Item>

            <Command.Item
              value="скопировать почту email"
              onSelect={() => runCommand(copyEmail)}
              className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 aria-selected:bg-[var(--muted)]"
            >
              <div className="flex items-center gap-3">
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4 text-[var(--muted-foreground)]" />
                )}
                <span>Скопировать Email ({PROFILE.email})</span>
              </div>
            </Command.Item>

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
              <span>Переключить на {isDark ? "светлую" : "темную"} тему</span>
            </Command.Item>
          </Command.Group>

          {/* Группа 3: Внешние ссылки */}
          <Command.Group
            heading="Ссылки"
            className="mt-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[var(--muted-foreground)]"
          >
            {PROFILE.socials.map((social) => (
              <Command.Item
                key={social.name}
                value={`открыть ${social.name.toLowerCase()}`}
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
                <span>Открыть {social.name}</span>
              </Command.Item>
            ))}
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}
