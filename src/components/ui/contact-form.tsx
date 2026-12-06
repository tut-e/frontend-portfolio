"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { sendContactMessage } from "@/app/actions/send-message";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";

export function ContactForm() {
  const [serverStatus, setServerStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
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

  const onSubmit = async (values: ContactFormValues) => {
    setServerStatus(null);
    const result = await sendContactMessage(values);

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
          Как к вам обращаться
        </label>
        <input
          id="name"
          type="text"
          placeholder="Иван Петров"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          {...register("name")}
          className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3.5 text-sm transition-colors placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--accent)] focus:outline-none"
        />
        {errors.name && (
          <p id="name-error" role="alert" className="text-xs text-red-500">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Поле: Контакт */}
      <div className="space-y-1.5">
        <label htmlFor="contact" className="block text-sm font-medium">
          Telegram или Email для ответа
        </label>
        <input
          id="contact"
          type="text"
          placeholder="@username или name@company.ru"
          aria-invalid={!!errors.contact}
          aria-describedby={errors.contact ? "contact-error" : undefined}
          {...register("contact")}
          className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3.5 text-sm transition-colors placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--accent)] focus:outline-none"
        />
        {errors.contact && (
          <p id="contact-error" role="alert" className="text-xs text-red-500">
            {errors.contact.message}
          </p>
        )}
      </div>

      {/* Поле: Сообщение */}
      <div className="space-y-1.5">
        <label htmlFor="message" className="block text-sm font-medium">
          Сообщение
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Расскажите коротко о задаче, вакансии или проекте..."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
          className="w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--background)] p-3.5 text-sm transition-colors placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--accent)] focus:outline-none"
        />
        {errors.message && (
          <p id="message-error" role="alert" className="text-xs text-red-500">
            {errors.message.message}
          </p>
        )}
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
            <span>Отправка...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Отправить сообщение</span>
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
