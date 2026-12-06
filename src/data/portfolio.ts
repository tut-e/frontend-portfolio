export const PROFILE = {
  name: "tut-e",
  role: "Frontend Engineer",
  status: "Открыт к предложениям",
  isAvailable: true,
  headline: "Создаю быстрые, доступные и отзывчивые веб-интерфейсы.",
  bio: "Специализируюсь на экосистеме React и Next.js. Превращаю сложные бизнес-задачи в чистую архитектуру, уделяя особое внимание производительности, микро-интерактивности и 100% доступности.",
  email: "arlec6ismine@gmail.com",
  cvUrl: "/cv.pdf", // PDF-файл в public/cv.pdf
  socials: [
    { name: "Telegram", url: "https://t.me/arle_is_mine" },
    { name: "GitHub", url: "https://github.com/tut-e" },
    { name: "LinkedIn", url: "https://ru.linkedin.com/" }, // добавить контакт
  ],
};

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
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
    description: "Оптимизация бандла, контейнеризация и автоматизация деплоя.",
    items: [
      "Git / GitHub Actions",
      "Docker",
      "Vercel / Nginx",
      "Vite / Webpack",
      "Figma (Dev Mode)",
    ],
  },
];
