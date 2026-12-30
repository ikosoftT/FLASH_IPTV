export async function adminFetch<T>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  const result = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...options?.headers },
    cache: "no-store",
  });
  const body = await result.json();
  if (result.status === 401)
    throw new Error("Your session expired. Sign in again at /admin/login.");
  if (!result.ok)
    throw new Error(body.error || "The request failed. Try again.");
  return body as T;
}
