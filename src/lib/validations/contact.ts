import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Имя должно содержать минимум 2 символа")
    .max(60, "Имя слишком длинное"),
  contact: z
    .string()
    .trim()
    .min(3, "Укажите Telegram (@username) или Email")
    .max(100, "Слишком длинное значение"),
  message: z
    .string()
    .trim()
    .min(10, "Сообщение должно содержать минимум 10 символов")
    .max(1000, "Сообщение не должно превышать 1000 символов"),
  // Honeypot-поле для защиты от спам-ботов
  website: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
