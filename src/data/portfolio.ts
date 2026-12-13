import { Locale } from "@/components/providers/language-provider";

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export const SHARED_INFO = {
  name: "tut-e",
  email: "arlec6ismine@gmail.com",
  cvUrl: "/cv.pdf", // PDF-файл в public/cv.pdf
  kworkUrl: "https://kwork.ru/user/tut-e", // <-- Вставь сюда свою ссылку на Kwork
  socials: [
    { name: "Telegram", url: "https://t.me/arle_is_mine" },
    { name: "GitHub", url: "https://github.com/tut-e" },
    { name: "LinkedIn", url: "https://ru.linkedin.com/" },
  ],
};

export const PORTFOLIO_DATA: Record<
  Locale,
  {
    nav: { projects: string; skills: string; contact: string; search: string };
    profile: {
      role: string;
      status: string;
      isAvailable: boolean;
      headline: string;
      bio: string;
      ctaProjects: string;
      ctaCv: string;
    };
    sections: {
      projectsTitle: string;
      projectsSubtitle: string;
      skillsTitle: string;
      skillsSubtitle: string;
      contactTitle: string;
      contactSubtitle: string;
    };
    skillGroups: SkillGroup[];
    footer: {
      rights: string;
    };
  }
> = {
  ru: {
    nav: {
      projects: "Проекты",
      skills: "Подход и стек",
      contact: "Контакты",
      search: "Поиск",
    },
    profile: {
      role: "Frontend Engineer",
      status: "Открыт к предложениям",
      isAvailable: true,
      headline: "Создаю быстрые, доступные и отзывчивые веб-интерфейсы.",
      bio: "Специализируюсь на экосистеме React и Next.js. Превращаю сложные бизнес-задачи в чистую архитектуру, уделяя особое внимание производительности, микро-интерактивности и 100% доступности.",
      ctaProjects: "Смотреть проекты",
      ctaCv: "Скачать CV (PDF)",
    },
    sections: {
      projectsTitle: "Избранные проекты",
      projectsSubtitle:
        "Интерактивные кейсы с разбором архитектуры и живым демо.",
      skillsTitle: "Инженерный подход и стек",
      skillsSubtitle:
        "Инструменты, которые я выбираю под конкретные задачи продукта.",
      contactTitle: "Давайте обсудим проект",
      contactSubtitle:
        "Напишите мне напрямую в мессенджер, скопируйте почту в один клик или оставьте заявку через форму.",
    },
    skillGroups: [
      {
        category: "UI, архитектура и анимации",
        description:
          "Построение масштабируемых дизайн-систем и плавных интерфейсов.",
        items: [
          "Next.js (App Router)",
          "React 19",
          "TypeScript",
          "Tailwind CSS",
          "Motion (Framer Motion)",
          "Radix UI / Accessibility",
        ],
      },
      {
        category: "Управление состоянием и данные",
        description: "Надежная работа с серверным кэшем, формами и валидацией.",
        items: [
          "TanStack Query",
          "Zustand",
          "React Hook Form",
          "Zod",
          "Server Actions",
          "REST / GraphQL",
        ],
      },
      {
        category: "Тестирование и качество кода",
        description:
          "Гарантия стабильности, строгая типизация и чистота репозитория.",
        items: [
          "Vitest",
          "Playwright (E2E)",
          "ESLint / Prettier",
          "Husky & Commitlint",
          "Web Vitals / Lighthouse",
        ],
      },
      {
        category: "Инфраструктура и сборка",
        description:
          "Оптимизация бандла, контейнеризация и автоматизация деплоя.",
        items: [
          "Git / GitHub Actions",
          "Docker",
          "Vercel / Nginx",
          "Vite / Webpack",
          "Figma (Dev Mode)",
        ],
      },
    ],
    footer: {
      rights: "Все права защищены.",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      skills: "Approach & Stack",
      contact: "Contact",
      search: "Search",
    },
    profile: {
      role: "Frontend Engineer",
      status: "Open to work",
      isAvailable: true,
      headline: "Building fast, accessible, and responsive web interfaces.",
      bio: "Specializing in the React and Next.js ecosystem. Turning complex business requirements into clean architecture with a strong focus on performance, micro-interactions, and 100% accessibility.",
      ctaProjects: "View projects",
      ctaCv: "Download CV (PDF)",
    },
    sections: {
      projectsTitle: "Featured Projects",
      projectsSubtitle:
        "Interactive case studies with architecture breakdown and live demos.",
      skillsTitle: "Engineering Approach & Stack",
      skillsSubtitle: "Tools I choose based on specific product challenges.",
      contactTitle: "Let's discuss your project",
      contactSubtitle:
        "Message me directly, copy my email in one click, or send a request via the form.",
    },
    skillGroups: [
      {
        category: "UI, Architecture & Motion",
        description:
          "Building scalable design systems and fluid user interfaces.",
        items: [
          "Next.js (App Router)",
          "React 19",
          "TypeScript",
          "Tailwind CSS",
          "Motion (Framer Motion)",
          "Radix UI / Accessibility",
        ],
      },
      {
        category: "State Management & Data",
        description:
          "Reliable handling of server cache, forms, and schema validation.",
        items: [
          "TanStack Query",
          "Zustand",
          "React Hook Form",
          "Zod",
          "Server Actions",
          "REST / GraphQL",
        ],
      },
      {
        category: "Testing & Code Quality",
        description:
          "Ensuring stability, strict type safety, and repository hygiene.",
        items: [
          "Vitest",
          "Playwright (E2E)",
          "ESLint / Prettier",
          "Husky & Commitlint",
          "Web Vitals / Lighthouse",
        ],
      },
      {
        category: "Infrastructure & Build",
        description:
          "Bundle optimization, containerization, and deployment automation.",
        items: [
          "Git / GitHub Actions",
          "Docker",
          "Vercel / Nginx",
          "Vite / Webpack",
          "Figma (Dev Mode)",
        ],
      },
    ],
    footer: {
      rights: "All rights reserved.",
    },
  },
};
