import { NextResponse } from "next/server";
import {
  createAuthToken,
  isStudioAuthorized,
  STUDIO_AUTH_COOKIE,
  verifyAccessCode,
} from "@/lib/studio-auth";

export async function GET() {
  const authorized = await isStudioAuthorized();
  return NextResponse.json({ authorized });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { code?: string };
    const code = String(body.code || "");

    if (!verifyAccessCode(code)) {
      return NextResponse.json(
        { error: "Invalid access code" },
        { status: 401 }
      );
    }

    const res = NextResponse.json({ authorized: true });
    res.cookies.set(STUDIO_AUTH_COOKIE, createAuthToken(), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authorized: false });
  res.cookies.set(STUDIO_AUTH_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
