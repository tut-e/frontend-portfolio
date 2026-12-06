"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactSchema,
  type ContactFormValues,
  type Locale,
} from "@/lib/validations/contact";
import { sendContactMessage } from "@/app/actions/send-message";
import { useLanguage } from "@/components/providers/language-provider";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";

const MAX_MESSAGE_LENGTH = 1000;

const errorMessages: Record<string, { ru: string; en: string }> = {
  name_min: {
    ru: "Введите ваше имя (минимум 2 символа)",
    en: "Please enter your name (at least 2 characters)",
  },
  name_max: {
    ru: "Слишком длинное имя",
    en: "Name is too long",
  },
  contact_min: {
    ru: "Укажите Telegram или Email для ответа",
    en: "Please provide your Telegram or Email",
  },
  contact_max: {
    ru: "Слишком длинный контакт",
    en: "Contact info is too long",
  },
  message_min: {
    ru: "Напишите хотя бы пару слов (минимум 10 символов)",
    en: "Please write at least 10 characters",
  },
  message_max: {
    ru: "Сообщение не должно превышать 1000 символов",
    en: "Message must be under 1000 characters",
  },
};

const getErrorText = (msg: string | undefined, locale: Locale) => {
  if (!msg) return null;
  return errorMessages[msg]?.[locale] ?? msg;
};

export function ContactForm() {
  const { locale } = useLanguage();
  const [serverStatus, setServerStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const t =
    locale === "ru"
      ? {
          nameLabel: "Как к вам обращаться",
          namePlaceholder: "Иван Петров",
          contactLabel: "Telegram или Email для ответа",
          contactPlaceholder: "@username или name@company.ru",
          messageLabel: "Сообщение",
          messagePlaceholder:
            "Расскажите коротко о задаче, вакансии или проекте...",
          submitting: "Отправка...",
          submit: "Отправить сообщение",
        }
      : {
          nameLabel: "Your name",
          namePlaceholder: "John Doe",
          contactLabel: "Telegram or Email for reply",
          contactPlaceholder: "@username or name@company.com",
          messageLabel: "Message",
          messagePlaceholder:
            "Briefly describe your task, job offer, or project...",
          submitting: "Sending...",
          submit: "Send message",
        };

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      contact: "",
      message: "",
      website: "",
    },
  });

  const messageValue = watch("message") ?? "";
  const messageLength = messageValue.length;

  const onSubmit = async (values: ContactFormValues) => {
    setServerStatus(null);
    const result = await sendContactMessage(values, locale);

    if (result.success) {
      setServerStatus({ type: "success", text: result.message });
      reset();
    } else {
      setServerStatus({ type: "error", text: result.message });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--muted)]/30 p-6"
    >
      {/* Невидимое honeypot-поле от ботов */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {/* Поле: Имя */}
      <div className="space-y-1.5">
        <label htmlFor="name" className="block text-sm font-medium">
          {t.nameLabel}
        </label>
        <input
          id="name"
          type="text"
          placeholder={t.namePlaceholder}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          {...register("name")}
          className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3.5 text-sm transition-colors placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--accent)] focus:outline-none"
        />
        {errors.name && (
          <p id="name-error" role="alert" className="text-xs text-red-500">
            {getErrorText(errors.name.message, locale)}
          </p>
        )}
      </div>

      {/* Поле: Контакт */}
      <div className="space-y-1.5">
        <label htmlFor="contact" className="block text-sm font-medium">
          {t.contactLabel}
        </label>
        <input
          id="contact"
          type="text"
          placeholder={t.contactPlaceholder}
          aria-invalid={!!errors.contact}
          aria-describedby={errors.contact ? "contact-error" : undefined}
          {...register("contact")}
          className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3.5 text-sm transition-colors placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--accent)] focus:outline-none"
        />
        {errors.contact && (
          <p id="contact-error" role="alert" className="text-xs text-red-500">
            {getErrorText(errors.contact.message, locale)}
          </p>
        )}
      </div>

      {/* Поле: Сообщение */}
      <div className="space-y-1.5">
        <label htmlFor="message" className="block text-sm font-medium">
          {t.messageLabel}
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder={t.messagePlaceholder}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
          className="min-h-[100px] max-h-[320px] w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--background)] p-3.5 text-sm transition-colors placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--accent)] focus:outline-none"
        />
        <div className="flex items-start justify-between gap-2">
          <div className="min-h-4">
            {errors.message && (
              <p
                id="message-error"
                role="alert"
                className="text-xs text-red-500"
              >
                {getErrorText(errors.message.message, locale)}
              </p>
            )}
          </div>
          <span
            className={`shrink-0 font-mono text-[11px] tabular-nums transition-colors ${
              messageLength > MAX_MESSAGE_LENGTH
                ? "text-red-500"
                : messageLength > 900
                  ? "text-amber-500"
                  : "text-[var(--muted-foreground)]"
            }`}
          >
            {messageLength} / {MAX_MESSAGE_LENGTH}
          </span>
        </div>
      </div>

      {/* Кнопка отправки */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--foreground)] px-6 text-sm font-medium text-[var(--background)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{t.submitting}</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>{t.submit}</span>
          </>
        )}
      </button>

      {/* Уведомление об ответе сервера */}
      {serverStatus && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2.5 rounded-lg border p-3 text-xs ${
            serverStatus.type === "success"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              : "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400"
          }`}
        >
          {serverStatus.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span>{serverStatus.text}</span>
        </div>
      )}
    </form>
  );
}
