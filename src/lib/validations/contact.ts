import { z } from "zod";

export type Locale = "ru" | "en";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "name_min").max(60, "name_max"),
  contact: z.string().trim().min(3, "contact_min").max(100, "contact_max"),
  message: z.string().trim().min(10, "message_min").max(1000, "message_max"),
  // Honeypot-поле для защиты от спам-ботов
  website: z.string().max(0).optional(),
});

export function getContactSchema(_locale: Locale = "ru") {
  return contactSchema;
}

export type ContactFormValues = z.infer<typeof contactSchema>;
