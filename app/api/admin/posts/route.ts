import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { authorize, apiError, readJson } from "@/lib/server/http";
import { getAdminPosts, savePost } from "@/lib/server/posts";

export async function GET(request: Request) {
  try {
    await authorize(request);
    return NextResponse.json(await getAdminPosts(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return apiError(error);
  }
}
export async function POST(request: Request) {
  try {
    await authorize(request);
    const post = await savePost(await readJson(request));
    revalidatePath("/(site)", "layout");
    revalidatePath("/sitemap.xml");
    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
