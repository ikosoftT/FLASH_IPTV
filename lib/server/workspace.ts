import type { AdminSection } from "@/components/admin/Workspace";
export function adminRoute(
  parts: string[] = [],
): { section: AdminSection; id?: string; isNew?: boolean } | undefined {
  if (!parts.length) return { section: "overview" };
  if (
    parts.length === 1 &&
    ["traffic", "posts", "issues", "settings"].includes(parts[0])
  )
    return { section: parts[0] as AdminSection };
  if (parts.length === 2 && parts[0] === "posts")
    return { section: "editor", isNew: parts[1] === "new", id: parts[1] };
}
