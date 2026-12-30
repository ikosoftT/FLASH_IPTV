import { NextResponse } from "next/server";
import { authorize, apiError, readJson, HttpError } from "@/lib/server/http";
import { db } from "@/lib/server/db";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await authorize(request);
    const { id } = await params;
    if (!/^\d+$/.test(id)) throw new HttpError(400, "Invalid issue ID.");
    const body = await readJson(request, 1024);
    if (
      !body ||
      typeof body !== "object" ||
      !("resolved" in body) ||
      typeof body.resolved !== "boolean"
    )
      throw new HttpError(400, "Choose an issue status.");
    const result =
      await db()`UPDATE issues SET resolved = ${body.resolved} WHERE id = ${id} RETURNING id`;
    if (!result.length) throw new HttpError(404, "Issue not found.");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return apiError(error);
  }
}
