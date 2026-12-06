import { PROFILE } from "@/data/portfolio";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { ArrowUpRight } from "lucide-react";

export function Contact() {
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
              Давайте обсудим проект
            </h2>
            <p className="text-[var(--muted-foreground)]">
              Напишите мне напрямую в мессенджер, скопируйте почту в один клик
              или оставьте заявку через форму.
            </p>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
              Почта (нажмите, чтобы скопировать)
            </p>
            <CopyEmailButton email={PROFILE.email} />
          </div>

          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
              Соцсети и код
            </p>
            <div className="flex flex-wrap gap-3">
              {PROFILE.socials.map((social) => (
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

        {/* Правая колонка: слот под форму обратной связи (React Hook Form + Zod + Telegram) */}
        <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--muted)]/20 p-6 flex items-center justify-center text-center">
          <p className="text-sm text-[var(--muted-foreground)]">
            Здесь будет форма обратной связи с валидацией Zod и отправкой в
            Telegram-бота.
          </p>
        </div>
      </div>
    </section>
  );
}
