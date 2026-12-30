import { NextResponse } from "next/server";
import { authorize, apiError } from "@/lib/server/http";
import { getAnalytics } from "@/lib/server/analytics";

export async function GET(request: Request) {
  try {
    await authorize(request);
    const days = Number(new URL(request.url).searchParams.get("days"));
    return NextResponse.json(
      await getAnalytics([7, 30, 90].includes(days) ? days : 30),
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return apiError(error);
  }
}
