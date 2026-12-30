import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { authorize, apiError, HttpError, readJson } from "@/lib/server/http";
import { getAdminPost, savePost } from "@/lib/server/posts";

type Context = { params: Promise<{ id: string }> };
export async function GET(request: Request, { params }: Context) {
  try {
    await authorize(request);
    const post = await getAdminPost((await params).id);
    if (!post) throw new HttpError(404, "Article not found.");
    return NextResponse.json(post, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return apiError(error);
  }
}
export async function PUT(request: Request, { params }: Context) {
  try {
    await authorize(request);
    const post = await savePost(await readJson(request), (await params).id);
    revalidatePath("/(site)", "layout");
    revalidatePath("/sitemap.xml");
    return NextResponse.json(post);
  } catch (error) {
    return apiError(error);
  }
}
