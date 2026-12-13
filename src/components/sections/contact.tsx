"use client";

import { PORTFOLIO_DATA, SHARED_INFO } from "@/data/portfolio";
import { useLanguage } from "@/components/providers/language-provider";
import { useKworkMode } from "@/hooks/use-kwork-mode";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { ContactForm } from "@/components/ui/contact-form";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

export function Contact() {
  const { locale } = useLanguage();
  const isKworkMode = useKworkMode();
  const { sections } = PORTFOLIO_DATA[locale];

  const labels =
    locale === "ru"
      ? {
          emailLabel: "Почта (нажмите, чтобы скопировать)",
          socialsLabel: "Соцсети и код",
        }
      : {
          emailLabel: "Email (click to copy)",
          socialsLabel: "Socials & Code",
        };

  // Режим для модерации и клиентов с Kwork
  if (isKworkMode) {
    const kworkContent =
      locale === "ru"
        ? {
            title: "Обсудить и заказать проект",
            subtitle:
              "Работаю через безопасную сделку на Kwork. Напишите мне в чат биржи, чтобы обсудить задачу, сроки и стоимость разработки.",
            badge: "Безопасная сделка • Быстрый старт",
            button: "Перейти в профиль на Kwork",
          }
        : {
            title: "Discuss & Order a Project",
            subtitle:
              "I accept orders via Kwork Safe Deal. Message me on the platform to discuss your task, timeline, and estimate.",
            badge: "Safe Deal • Fast Turnaround",
            button: "Order on Kwork",
          };

    return (
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-20 border-t border-[var(--border)] py-20"
      >
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--muted)]/30 p-8 sm:p-10">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 text-xs font-medium text-[var(--muted-foreground)]">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              <span>{kworkContent.badge}</span>
            </div>

            <div className="space-y-2">
              <h2
                id="contact-heading"
                className="text-2xl font-bold tracking-tight sm:text-3xl"
              >
                {kworkContent.title}
              </h2>
              <p className="text-[var(--muted-foreground)]">
                {kworkContent.subtitle}
              </p>
            </div>

            <div>
              <a
                href={SHARED_INFO.kworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--foreground)] px-6 py-3 text-sm font-medium text-[var(--background)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span>{kworkContent.button}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Стандартный режим (для прямых заходов на сайт)
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-[var(--border)] py-20"
    >
      <div className="grid gap-12 lg:grid-cols-2">
        {/* Левая колонка: прямые контакты и соцсети */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h2
              id="contact-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
            >
              {sections.contactTitle}
            </h2>
            <p className="text-[var(--muted-foreground)]">
              {sections.contactSubtitle}
            </p>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
              {labels.emailLabel}
            </p>
            <CopyEmailButton email={SHARED_INFO.email} />
          </div>

          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
              {labels.socialsLabel}
            </p>
            <div className="flex flex-wrap gap-3">
              {SHARED_INFO.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-sm font-medium transition-colors hover:bg-[var(--muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span>{social.name}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted-foreground)]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Правая колонка: рабочая форма обратной связи */}
        <ContactForm />
      </div>
    </section>
  );
}
