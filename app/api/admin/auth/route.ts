import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export async function GET(request: Request) {
  const expected = process.env.ADMIN_PASSWORD;

  if (!expected) {
    return NextResponse.json(
      {
        error:
          "ADMIN_PASSWORD не задан в переменных окружения. Добавь его в Vercel и передеплой.",
      },
      { status: 500 }
    );
  }

  const provided = request.headers.get("x-admin-password") || "";

  if (!provided || !safeEqual(provided, expected)) {
    return NextResponse.json({ error: "Неверный пароль" }, { status: 401 });
  }

  return NextResponse.json({ ok: true });
}
