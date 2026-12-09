// app/api/auth/validate-reset-token/route.ts
import { NextResponse } from "next/server";
import { findValidPasswordReset } from "@/server/password-reset";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token");

  if (!token) {
    return NextResponse.json(
      { error: "Токен не предоставлен" },
      { status: 400 },
    );
  }

  try {
    const passwordReset = await findValidPasswordReset(token);

    if (!passwordReset) {
      return NextResponse.json(
        { error: "Недействительный или истёкший токен" },
        { status: 400 },
      );
    }

    return NextResponse.json({ valid: true });
  } catch (error) {
    console.error("Ошибка при проверке токена:", error);
    return NextResponse.json(
      { error: "Произошла ошибка при проверке токена" },
      { status: 500 },
    );
  }
}
