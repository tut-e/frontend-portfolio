<div align="center">

<p align="center">
  <a href="README.md">English</a> • <strong>Русский</strong>
</p>

</div>

# tut-e — Frontend Engineer Portfolio

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://frontend-portfolio-seven-psi.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Motion-v14-FFF312?style=for-the-badge&logo=framer&logoColor=black)](https://motion.dev)

Минималистичный сайт-портфолио с акцентом на производительность, доступность (A11y) и продуманную микро-интерактивность.

</div>

---

## Ключевые особенности

- **Интерактивные кейсы вместо скриншотов:** встроенные живые песочницы внутри карточек проектов (фильтрация с `URLSearchParams`, расчёт корзины и динамическая аналитика) + разбор архитектуры.
- **Командная палитра (`Ctrl + K` / `Cmd + K`):** быстрая навигация с клавиатуры, копирование email, скачивание CV, смена темы и языка (работает на любой раскладке клавиатуры).
- **Живая интеграция с GitHub API:** виджет последнего коммита в Hero с бесшовной бегущей строкой и серверным кэшированием (`'use cache'` + `cacheLife`).
- **Мультиязычность (`RU | EN`):** мгновенное переключение языка интерфейса, валют и сообщений валидации без перезагрузки страницы.
- **Микро-интерактивность и UX:**
  - магнитный кастомный курсор на базе Motion (`useSpring`), адаптирующийся под точные устройства ввода (`pointer: fine`);
  - плавный инерционный скролл через **Lenis**;
  - переключение светлой и тёмной темы без мерцания при загрузке (FOUC-free).
- **Форма обратной связи с Telegram-интеграцией:** клиентская и серверная валидация через **React Hook Form + Zod**, защита от спама (honeypot) и отправка заявок через Server Actions напрямую в Telegram-бота.

---

## Локальный запуск

1. **Клонируйте репозиторий:**

   ```bash
   git clone https://github.com/tut-e/frontend-portfolio
   cd portfolio
   ```

2. **Установите зависимости:**

   ```bash
   npm install
   ```

3. **Настройте переменные окружения:**
   Измение файл `.env.local` в корне проекта: добавьте данные вашего Telegram-бота:

   ```env
   TELEGRAM_BOT_TOKEN=your_bot_token
   TELEGRAM_CHAT_ID=your_chat_id
   ```

4. **Запустите сервер разработки:**
   ```bash
   npm run dev
   ```

---

## Архитектура проекта

Проект построен на базе **Next.js App Router** с чётким разделением серверной и клиентской логики, типизацией данных и изоляцией UI-слоя.

### Структура директорий

```text
src/
├── app/                      # Маршрутизация, метаданные и серверная логика
│   ├── actions/              # Server Actions (обработка формы обратной связи)
│   ├── opengraph-image.tsx   # Динамическая генерация OG-превью
│   ├── layout.tsx            # Корневой layout с подключением провайдеров
│   └── page.tsx              # Точка входа и композиция секций страницы
├── components/
│   ├── layout/               # Структурные компоненты (Header, Footer и др.)
│   ├── providers/            # Глобальные контексты (тема, локализация, smooth-scroll)
│   ├── sections/             # Крупные смысловые блоки (Hero, Projects, Skills, Contact)
│   └── ui/                   # Атомарные и интерактивные элементы интерфейса
├── data/
│   └── portfolio.ts          # Типизированный контент (проекты, стек, переводы)
└── lib/
    ├── validations/          # Схемы валидации входящих данных (форма контактов)
    └── github.ts             # Интеграция с GitHub API (получение данных о коммитах)
```

### Ключевые инженерные решения

- **Server Actions & Валидация:** отправка сообщений из контактной формы реализована через `app/actions/send-message.ts` без создания лишних API-эндпоинтов, со строгой проверкой данных на сервере через `lib/validations/contact.ts`.
- **Интеграция с внешними API:** модуль `lib/github.ts` получает актуальную активность из GitHub и передаёт её в UI-бейдж (`github-commit-badge.tsx`).
- **Управление состоянием через Providers:** переключение языков (`language-provider`), тем (`theme-provider`) и плавная прокрутка (`smooth-scroll-provider`) инкапсулированы в клиентские провайдеры, не превращая всю страницу в Client Component.
- **Data-Driven подход:** весь контент вынесен в `data/portfolio.ts`, что позволяет обновлять проекты, навыки и тексты без правки верстки.
