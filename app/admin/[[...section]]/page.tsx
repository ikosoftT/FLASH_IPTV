import { notFound } from "next/navigation";
import { Workspace } from "@/components/admin/Workspace";
import { requireAdmin } from "@/lib/server/auth";
import { getAdminPosts } from "@/lib/server/posts";
import { getAnalytics } from "@/lib/server/analytics";
import { emptyAnalytics } from "@/lib/analytics";
import { adminRoute } from "@/lib/server/workspace";
import type { Post } from "@/lib/content";
export const dynamic = "force-dynamic";
export default async function AdminPage({
  params,
}: {
  params: Promise<{ section?: string[] }>;
}) {
  await requireAdmin();
  const route = adminRoute((await params).section);
  if (!route) notFound();
  let data = emptyAnalytics(),
    posts: Post[] = [],
    error: string | undefined;
  try {
    [data, posts] = await Promise.all([getAnalytics(30), getAdminPosts()]);
  } catch {
    error =
      "The database could not be reached. Check DATABASE_URL and run npm run db:setup, then retry.";
  }
  const post = posts.find((post) => post.id === route.id);
  if (route.section === "editor" && !route.isNew && !post && !error) notFound();
  return (
    <Workspace
      key={`${route.section}-${route.id ?? ""}-${posts.map((post) => post.updatedAt).join("")}-${data.views}`}
      section={error && route.section === "editor" ? "posts" : route.section}
      initialData={data}
      initialPosts={posts}
      editorPost={post}
      newPost={route.isNew}
      connectionError={error}
    />
  );
}
