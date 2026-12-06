import { z } from "zod";

export type Locale = "ru" | "en";

export function getContactSchema(locale: Locale = "ru") {
  const isRu = locale === "ru";

  return z.object({
    name: z
      .string()
      .trim()
      .min(
        2,
        isRu
          ? "Имя должно содержать минимум 2 символа"
          : "Name must be at least 2 characters",
      )
      .max(60, isRu ? "Имя слишком длинное" : "Name is too long"),
    contact: z
      .string()
      .trim()
      .min(
        3,
        isRu
          ? "Укажите Telegram (@username) или Email"
          : "Please enter Telegram (@username) or Email",
      )
      .max(100, isRu ? "Слишком длинное значение" : "Value is too long"),
    message: z
      .string()
      .trim()
      .min(
        10,
        isRu
          ? "Сообщение должно содержать минимум 10 символов"
          : "Message must be at least 10 characters",
      )
      .max(
        1000,
        isRu
          ? "Сообщение не должно превышать 1000 символов"
          : "Message must not exceed 1000 characters",
      ),
    // Honeypot-поле для защиты от спам-ботов
    website: z.string().max(0).optional(),
  });
}

export const contactSchema = getContactSchema("ru");

export type ContactFormValues = z.infer<typeof contactSchema>;
