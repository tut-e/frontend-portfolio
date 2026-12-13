"use client";

import { useState } from "react";
import { ArrowUpRight, Layers, Play } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { useLanguage } from "@/components/providers/language-provider";
import { useKworkMode } from "@/hooks/use-kwork-mode";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { MarketplaceDemo, FinPulseDemo } from "@/components/ui/project-demos";

interface ProjectItem {
  id: string;
  title: string;
  subtitle: { ru: string; en: string };
  description: { ru: string; en: string };
  architecture: { ru: string[]; en: string[] };
  tags: string[];
  demoUrl: string;
  repoUrl: string;
  DemoComponent: React.ComponentType;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "wb-marketplace",
    title: "Wildberries Clone — Marketplace SPA",
    subtitle: {
      ru: "E-Commerce SPA с фильтрацией, дебаунсом и URL-синхронизацией",
      en: "E-Commerce SPA with live filtering, debounce & URL synchronization",
    },
    description: {
      ru: "Одностраничный маркетплейс без тяжелых UI-библиотек. Реализован живой поиск, синхронизация фильтров с URLSearchParams, избранное и корзина с расчетом скидок.",
      en: "Single-page marketplace built without heavy UI libraries. Features debounced search, URLSearchParams filter sync, wishlist, and a cart with automatic discount calculation.",
    },
    architecture: {
      ru: [
        "Глобальный стейт корзины и избранного на Context API + useReducer с персистентностью в localStorage.",
        "Оптимизация рендеринга каталога через useMemo и кастомный хук useDebounce.",
        "Синхронизация параметров фильтрации и сортировки с URLSearchParams (можно делиться ссылкой на подборку).",
        "Система дизайн-токенов на CSS Variables и адаптивная сетка с Skeleton-заглушками.",
      ],
      en: [
        "Predictable global cart & wishlist state via Context API + useReducer persisted to localStorage.",
        "Catalog rendering optimization using useMemo and a custom useDebounce hook.",
        "Two-way sync of filters and sorting with URLSearchParams for shareable search links.",
        "CSS Variables design token system and responsive grid with Skeleton loading states.",
      ],
    },
    tags: [
      "React 18",
      "JavaScript (ES6+)",
      "React Router",
      "Context API",
      "CSS Variables",
      "Vite",
    ],
    demoUrl: "https://wb-marketplace-react.vercel.app/",
    repoUrl: "https://github.com/tut-e/wb-marketplace-react",
    DemoComponent: MarketplaceDemo,
  },
  {
    id: "finpulse-dashboard",
    title: "FinPulse — Fintech Admin Dashboard",
    subtitle: {
      ru: "Аналитическая панель управления с интерактивными графиками и юнит-экономикой",
      en: "Analytical admin panel with interactive charts and unit economics",
    },
    description: {
      ru: "Многостраничный финтех-дашборд с визуализацией денежных потоков (Chart.js), динамическими срезами по периодам, центром уведомлений и темой без мерцания при загрузке.",
      en: "Multi-page fintech dashboard with Chart.js cash flow visualization, dynamic period slicing, notification center, and zero-flicker theme switching.",
    },
    architecture: {
      ru: [
        "Интерактивная визуализация Cash Flow, структуры расходов и прибыли на базе Chart.js с авто-перерисовкой под тему.",
        "Синхронная инициализация светлой/тёмной темы до первого рендера для исключения FOUC.",
        "Модульная архитектура из 6 разделов: дашборд, реестр транзакций с сортировкой, счета, B2B-клиенты и юнит-экономика.",
        "Полная адаптивность (320px–1920px+) с выдвижным drawer-меню и копированием реквизитов в один клик.",
      ],
      en: [
        "Interactive Cash Flow, expense breakdown, and profit charts via Chart.js with automatic theme adaptation.",
        "Synchronous light/dark theme initialization before first paint to prevent FOUC.",
        "Modular 6-page architecture: dashboard, sortable transactions table, wallets, B2B clients, and unit economics.",
        "Full responsiveness (320px–1920px+) with mobile drawer navigation and one-click credential copying.",
      ],
    },
    tags: [
      "React",
      "Chart.js",
      "JavaScript (ES6+)",
      "CSS Grid",
      "Vite",
      "Lucide",
    ],
    demoUrl: "https://fintech-admin-dashboard-alpha.vercel.app/",
    repoUrl: "https://github.com/tut-e/fintech-admin-dashboard",
    DemoComponent: FinPulseDemo,
  },
];

function ProjectCard({
  project,
  isKworkMode,
}: {
  project: ProjectItem;
  isKworkMode: boolean;
}) {
  const { locale } = useLanguage();
  const isRu = locale === "ru";
  const [activeTab, setActiveTab] = useState<"demo" | "arch">("demo");
  const Demo = project.DemoComponent;

  return (
    <article className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--muted)]/25 p-4 transition-colors hover:border-[var(--foreground)]/20 sm:p-8">
      <div className="min-w-0 space-y-5">
        {/* Шапка карточки и ссылки */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <h3 className="text-xl font-bold tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm font-medium text-[var(--accent)]">
              {project.subtitle[locale]}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {!isKworkMode && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub ${project.title}`}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-xs font-medium transition-colors hover:bg-[var(--muted)]"
              >
                <SiGithub className="h-3.5 w-3.5" />
                <span>Code</span>
              </a>
            )}
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--foreground)] px-3.5 text-xs font-medium text-[var(--background)] transition-opacity hover:opacity-90"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
          {project.description[locale]}
        </p>

        {/* Переключатель вкладок: Интерактивное демо / Архитектура */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-3">
          <button
            type="button"
            onClick={() => setActiveTab("demo")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === "demo"
                ? "bg-[var(--foreground)] text-[var(--background)]"
                : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
            }`}
          >
            <Play className="h-3 w-3" />
            <span>{isRu ? "Интерактивное демо" : "Interactive Demo"}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("arch")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === "arch"
                ? "bg-[var(--foreground)] text-[var(--background)]"
                : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
            }`}
          >
            <Layers className="h-3 w-3" />
            <span>
              {isRu ? "Архитектура и решения" : "Architecture & Decisions"}
            </span>
          </button>
        </div>

        {/* Контент выбранной вкладки */}
        <div className="min-w-0">
          {activeTab === "demo" ? (
            <Demo />
          ) : (
            <ul className="space-y-2.5 rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-xs leading-relaxed text-[var(--muted-foreground)] sm:p-4">
              {project.architecture[locale].map((point, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Теги технологий */}
      <ul className="mt-6 flex flex-wrap gap-2 pt-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)]"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Projects() {
  const { locale } = useLanguage();
  const isKworkMode = useKworkMode();
  const { sections } = PORTFOLIO_DATA[locale];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-t border-[var(--border)] py-20"
    >
      <div className="mb-12 space-y-2">
        <h2
          id="projects-heading"
          className="text-2xl font-bold tracking-tight sm:text-3xl"
        >
          {sections.projectsTitle}
        </h2>
        <p className="text-[var(--muted-foreground)]">
          {sections.projectsSubtitle}
        </p>
      </div>

      <div className="space-y-8">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            isKworkMode={isKworkMode}
          />
        ))}
      </div>
    </section>
  );
}
