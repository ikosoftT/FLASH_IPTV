import { notFound } from "next/navigation";
import { Workspace } from "@/components/admin/Workspace";
import { emptyAnalytics } from "@/lib/analytics";
import { seedPosts } from "@/lib/server/posts";
import { adminRoute } from "@/lib/server/workspace";
export const dynamic = "force-dynamic";
export default async function PreviewPage({
  params,
}: {
  params: Promise<{ section?: string[] }>;
}) {
  if (process.env.NODE_ENV !== "development") notFound();
  const route = adminRoute((await params).section);
  if (!route) notFound();
  const post = seedPosts.find((post) => post.id === route.id);
  if (route.section === "editor" && !route.isNew && !post) notFound();
  return (
    <Workspace
      key={`${route.section}-${route.id ?? ""}`}
      section={route.section}
      initialData={{ ...emptyAnalytics(), published: seedPosts.length }}
      initialPosts={seedPosts}
      preview
      editorPost={post}
      newPost={route.isNew}
    />
  );
}
