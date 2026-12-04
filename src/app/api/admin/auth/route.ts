import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  cleanText,
  isAdminAuthConfigured,
  signAdminToken,
  verifyAdminPin,
  verifyAdminToken,
} from "@/lib/serverDb";

export async function GET(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return NextResponse.json({ authenticated: verifyAdminToken(token) });
}

export async function POST(req: NextRequest) {
  try {
    if (!isAdminAuthConfigured()) {
      return NextResponse.json(
        { error: "Admin authentication is not configured. Set ADMIN_PIN and ADMIN_SESSION_SECRET." },
        { status: 503 }
      );
    }

    const body = (await req.json()) as { pin?: unknown };
    const pin = cleanText(body.pin, 64);

    if (!verifyAdminPin(pin)) {
      return NextResponse.json({ error: "Invalid access PIN." }, { status: 401 });
    }

    const token = signAdminToken();
    const isHttps =
      req.nextUrl.protocol === "https:" ||
      req.headers.get("x-forwarded-proto") === "https";
    const res = NextResponse.json({ ok: true, authenticated: true });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true, authenticated: false });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
