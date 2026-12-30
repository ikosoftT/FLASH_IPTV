import { NextResponse } from "next/server";
import {
  authConfigured,
  checkPassword,
  createSession,
  sameOrigin,
  SESSION_COOKIE,
  SESSION_SECONDS,
} from "@/lib/server/auth";
import { databaseConfigured } from "@/lib/server/db";
import { rateLimit } from "@/lib/server/analytics";
import { apiError, HttpError, readJson } from "@/lib/server/http";

export async function POST(request: Request) {
  try {
    if (!sameOrigin(request))
      throw new HttpError(403, "Invalid request origin.");
    if (!authConfigured() || !databaseConfigured())
      throw new HttpError(503, "Finish the admin environment setup first.");
    const body = await readJson(request, 2048);
    if (
      !body ||
      typeof body !== "object" ||
      !("password" in body) ||
      typeof body.password !== "string"
    )
      throw new HttpError(400, "Enter your admin password.");
    if (!(await rateLimit("admin-login", 10, 900)))
      throw new HttpError(
        429,
        "Too many sign-in attempts. Try again in 15 minutes.",
      );
    if (!checkPassword(body.password))
      throw new HttpError(401, "The password is incorrect.");
    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE, createSession(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: SESSION_SECONDS,
    });
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch (error) {
    return apiError(error);
  }
}
