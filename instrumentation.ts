import type { Instrumentation } from "next";

export const onRequestError: Instrumentation.onRequestError = async (
  error,
  request,
) => {
  if (
    process.env.NEXT_RUNTIME !== "nodejs" ||
    !process.env.DATABASE_URL ||
    request.path.startsWith("/api/events")
  )
    return;
  try {
    const { recordIssue } = await import("./lib/server/analytics");
    // Raw server messages and stacks may contain credentials or customer information.
    const reported =
      error instanceof Error
        ? (error as Error & { digest?: string })
        : undefined;
    const message = `Server ${reported?.name || "Error"}${reported?.digest ? ` (reference ${reported.digest})` : ""}`;
    await recordIssue(
      message,
      request.path.split(/[?#]/)[0].slice(0, 300),
      "server",
    );
  } catch {
    console.error("Unable to persist server error report.");
  }
};
