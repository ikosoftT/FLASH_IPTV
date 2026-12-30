import { NextResponse } from "next/server";
import { isAdmin, sameOrigin } from "./auth";

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function authorize(request: Request) {
  if (!(await isAdmin()))
    throw new HttpError(401, "Your session expired. Sign in again.");
  if (request.method !== "GET" && !sameOrigin(request))
    throw new HttpError(
      403,
      "This request must come from the admin workspace.",
    );
}

export async function readJson(
  request: Request,
  maxBytes = 150_000,
): Promise<unknown> {
  if (!request.headers.get("content-type")?.includes("application/json"))
    throw new HttpError(415, "Expected JSON.");
  const reader = request.body?.getReader();
  if (!reader) throw new HttpError(400, "Request body is missing.");
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > maxBytes) {
      await reader.cancel();
      throw new HttpError(413, "The request is too large.");
    }
    chunks.push(value);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, "Invalid JSON.");
  }
}

export function apiError(error: unknown) {
  if (error instanceof HttpError)
    return NextResponse.json(
      { error: error.message },
      { status: error.status },
    );
  console.error(
    "Admin operation failed",
    error instanceof Error ? error.name : "Unknown error",
  );
  return NextResponse.json(
    {
      error:
        "The operation could not be completed. Check your database connection and try again.",
    },
    { status: 503 },
  );
}
