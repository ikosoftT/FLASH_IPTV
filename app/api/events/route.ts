import { after, NextResponse } from "next/server";
import { sameOrigin, isAdmin } from "@/lib/server/auth";
import { db, databaseConfigured } from "@/lib/server/db";
import { eventInput } from "@/lib/server/validation";
import { readJson, apiError, HttpError } from "@/lib/server/http";
import { rateLimit, recordIssue, pruneTelemetry } from "@/lib/server/analytics";

export async function POST(request: Request) {
  try {
    if (!sameOrigin(request))
      throw new HttpError(403, "Invalid request origin.");
    if (!databaseConfigured()) return new NextResponse(null, { status: 204 });
    if (
      request.headers.get("dnt") === "1" ||
      request.headers.get("sec-gpc") === "1" ||
      /bot|crawler|spider|headless/i.test(
        request.headers.get("user-agent") ?? "",
      ) ||
      (await isAdmin())
    )
      return new NextResponse(null, { status: 204 });
    const parsed = eventInput.safeParse(await readJson(request, 4096));
    if (!parsed.success) throw new HttpError(400, "Invalid telemetry event.");
    const event = parsed.data;
    if (/^\/(admin|api)(\/|$)/.test(event.path))
      return new NextResponse(null, { status: 204 });
    if (
      !(await rateLimit("telemetry-global", 5000, 60)) ||
      !(await rateLimit(`telemetry:${event.session}`, 120, 3600))
    )
      throw new HttpError(429, "Telemetry limit reached.");
    if (event.type === "error") {
      await recordIssue(
        event.source === "not-found"
          ? "Page not found"
          : event.message || "Unhandled browser error",
        event.path,
        event.source ?? "browser",
      );
    } else {
      let referrer = "Direct";
      try {
        const url = new URL(event.referrer);
        referrer =
          url.hostname === new URL(request.url).hostname
            ? "Internal"
            : url.hostname;
      } catch {
        /* No external referrer. */
      }
      await db()`INSERT INTO events (path, session, referrer, device) VALUES (${event.path}, ${event.session}, ${referrer}, ${event.device})`;
    }
    after(async () => {
      try {
        if (await rateLimit("telemetry-cleanup", 1, 3600))
          await pruneTelemetry();
      } catch {
        /* Telemetry maintenance must not affect visitors. */
      }
    });
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return apiError(error);
  }
}
