"use server";

import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";

export type ActionResponse = {
  success: boolean;
  message: string;
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function sendContactMessage(
  data: ContactFormValues,
): Promise<ActionResponse> {
  // 1. Повторная валидация на сервере (никогда не доверяем только клиенту)
  const parsed = contactSchema.safeParse(data);

  if (!parsed.success) {
    return {
      success: false,
      message: "Проверьте правильность заполнения полей.",
    };
  }

  // 2. Проверка honeypot-ловушки: если заполнена, имитируем успех для бота, но ничего не шлем
  if (parsed.data.website && parsed.data.website.length > 0) {
    return {
      success: true,
      message: "Сообщение успешно отправлено!",
    };
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.error("Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID");
    return {
      success: false,
      message:
        "Ошибка конфигурации сервера. Напишите мне напрямую в Telegram или на почту.",
    };
  }

  const { name, contact, message } = parsed.data;

  const text = [
    "📩 <b>Новая заявка с сайта-портфолио</b>",
    "",
    `👤 <b>Имя:</b> ${escapeHtml(name)}`,
    `📱 <b>Контакт:</b> ${escapeHtml(contact)}`,
    "",
    `💬 <b>Сообщение:</b>`,
    escapeHtml(message),
  ].join("\n");

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
        }),
      },
    );

    if (!response.ok) {
      const errorDetails = await response.text();
      console.error("Telegram API error:", response.status, errorDetails);
      throw new Error(`Telegram API responded with status ${response.status}`);
    }

    return {
      success: true,
      message: "Спасибо! Сообщение отправлено, я отвечу вам в ближайшее время.",
    };
  } catch (error) {
    console.error("Failed to send Telegram message:", error);
    return {
      success: false,
      message:
        "Не удалось отправить сообщение. Попробуйте еще раз или напишите на почту.",
    };
  }
}
