<div align="center">

<p align="center">
  <strong>English</strong> • <a href="README.ru.md">Русский</a>
</p>

</div>

# tut-e — Frontend Engineer Portfolio

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://frontend-portfolio-seven-psi.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Motion-v14-FFF312?style=for-the-badge&logo=framer&logoColor=black)](https://motion.dev)

A minimalist portfolio website focused on performance, accessibility (A11y), and thoughtful micro-interactions.

</div>

---

## Key Features

- **Interactive Case Studies Instead of Screenshots:** Embedded live sandboxes inside project cards (filtering via `URLSearchParams`, cart calculations, and dynamic analytics) + architectural breakdowns.
- **Command Palette (`Ctrl + K` / `Cmd + K`):** Fast keyboard navigation, copying email, downloading a CV, and switching themes or languages (works regardless of the active keyboard layout).
- **Live GitHub API Integration:** Latest commit widget in the Hero section featuring a seamless marquee and server-side caching (`'use cache'` + `cacheLife`).
- **Internationalization (`RU | EN`):** Instant switching of UI language, currencies, and validation messages without a page reload.
- **Micro-interactions & UX:**
  - Magnetic custom cursor powered by Motion (`useSpring`), adapting to fine pointer devices (`pointer: fine`);
  - Smooth inertial scrolling with **Lenis**;
  - FOUC-free light and dark theme switching.
- **Contact Form with Telegram Integration:** Client- and server-side validation using **React Hook Form + Zod**, honeypot spam protection, and direct submission to a Telegram bot via Server Actions.

---

## Getting Started

1. **Clone the repository:**

   ```bash
   git clone https://github.com/tut-e/frontend-portfolio
   cd portfolio
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Update the `.env.local` file in the root directory by adding your Telegram bot credentials:

   ```env
   TELEGRAM_BOT_TOKEN=your_bot_token
   TELEGRAM_CHAT_ID=your_chat_id
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

---

## Project Architecture

The project is built on **Next.js App Router** with a clear separation of server and client logic, strict data typing, and UI layer isolation.

### Directory Structure

```text
src/
├── app/                      # Routing, metadata, and server logic
│   ├── actions/              # Server Actions (contact form handling)
│   ├── opengraph-image.tsx   # Dynamic OG preview generation
│   ├── layout.tsx            # Root layout with provider wrappers
│   └── page.tsx              # Entry point and page section composition
├── components/
│   ├── layout/               # Structural components (Header, Footer, etc.)
│   ├── providers/            # Global contexts (theme, localization, smooth-scroll)
│   ├── sections/             # Major semantic blocks (Hero, Projects, Skills, Contact)
│   └── ui/                   # Atomic and interactive UI elements
├── data/
│   └── portfolio.ts          # Typed content (projects, tech stack, translations)
└── lib/
    ├── validations/          # Input data validation schemas (contact form)
    └── github.ts             # GitHub API integration (fetching commit data)
```

### Key Architectural Decisions

- **Server Actions & Validation:** Contact form submissions are handled via `app/actions/send-message.ts` without extra API endpoints, backed by strict server-side validation in `lib/validations/contact.ts`.
- **External API Integration:** The `lib/github.ts` module fetches recent activity from GitHub and passes it to the UI badge (`github-commit-badge.tsx`).
- **State Management via Providers:** Language switching (`language-provider`), theming (`theme-provider`), and smooth scrolling (`smooth-scroll-provider`) are encapsulated in client providers without turning the entire page into a Client Component.
- **Data-Driven Approach:** All content is centralized in `data/portfolio.ts`, allowing updates to projects, skills, and copy without touching the layout markup.
