import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  contact: z.string().trim().min(5).max(200),
  topic: z.string().min(1).max(100),
  message: z.string().trim().max(2000).optional(),
});

export async function POST(req: Request) {
  let data: z.infer<typeof schema>;
  try {
    data = schema.parse(await req.json());
  } catch {
    return NextResponse.json({ ok: false, error: "Некорректные данные" }, { status: 400 });
  }

  const text = [
    "📩 Новая заявка с сайта",
    `Имя: ${data.name}`,
    `Контакт: ${data.contact}`,
    `Тема: ${data.topic}`,
    data.message ? `Сообщение: ${data.message}` : "",
  ].filter(Boolean).join("\n");

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (token && chatId) {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
    if (!res.ok) return NextResponse.json({ ok: false }, { status: 502 });
  } else {
    console.log("[contact] Telegram не настроен, заявка:\n" + text);
  }

  return NextResponse.json({ ok: true });
}
