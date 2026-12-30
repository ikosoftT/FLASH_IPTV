import {
  createHmac,
  createHash,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const SESSION_COOKIE = "flash_admin";
export const SESSION_SECONDS = 60 * 60 * 8;

export function authConfigured() {
  return (
    (process.env.ADMIN_PASSWORD?.length ?? 0) >= 16 &&
    (process.env.ADMIN_SESSION_SECRET?.length ?? 0) >= 32
  );
}

function signingKey() {
  if (!authConfigured())
    throw new Error("Admin credentials are not configured.");
  return `${process.env.ADMIN_SESSION_SECRET}:${process.env.ADMIN_PASSWORD}`;
}

export function checkPassword(password: string) {
  if (!authConfigured()) return false;
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(password), digest(process.env.ADMIN_PASSWORD!));
}

export function createSession() {
  const payload = `${Math.floor(Date.now() / 1000) + SESSION_SECONDS}.${randomBytes(24).toString("hex")}`;
  return `${payload}.${createHmac("sha256", signingKey()).update(payload).digest("hex")}`;
}

export function validSession(token: string | undefined) {
  if (!token || !authConfigured()) return false;
  const [expires, nonce, signature, extra] = token.split(".");
  if (
    extra ||
    !/^\d+$/.test(expires ?? "") ||
    !/^[a-f0-9]{48}$/.test(nonce ?? "") ||
    !/^[a-f0-9]{64}$/.test(signature ?? "")
  )
    return false;
  const now = Math.floor(Date.now() / 1000);
  if (Number(expires) <= now || Number(expires) > now + SESSION_SECONDS)
    return false;
  const expected = createHmac("sha256", signingKey())
    .update(`${expires}.${nonce}`)
    .digest();
  return timingSafeEqual(expected, Buffer.from(signature, "hex"));
}

export async function isAdmin() {
  return validSession((await cookies()).get(SESSION_COOKIE)?.value);
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

export function sameOrigin(request: Request) {
  const value = request.headers.get("origin");
  if (!value) return false;
  try {
    const origin = new URL(value);
    const target = new URL(request.url);
    // Next.js may normalize the internal request URL behind a proxy. The Host
    // header retains the browser-facing authority and cannot be set by page JS.
    const host = request.headers.get("host") || target.host;
    const forwardedProtocol = request.headers.get("x-forwarded-proto");
    const protocol =
      forwardedProtocol === "https" || forwardedProtocol === "http"
        ? `${forwardedProtocol}:`
        : target.protocol;
    return origin.host === host && origin.protocol === protocol;
  } catch {
    return false;
  }
}
