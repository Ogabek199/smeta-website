import { readChatEnv, runChat } from "../vite-ai-chat.js";

export async function POST(request: Request) {
  let payload: { messages?: unknown; lang?: unknown; context?: unknown } = {};
  try {
    payload = (await request.json()) as typeof payload;
  } catch {
    return Response.json({ error: "So‘rovni o‘qib bo‘lmadi." }, { status: 400 });
  }

  const result = await runChat(payload, readChatEnv());
  return Response.json(result.body, { status: result.status });
}

export function GET() {
  return Response.json({ error: "Faqat POST so‘rovi qabul qilinadi." }, { status: 405 });
}
