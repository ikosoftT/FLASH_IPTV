"use client";
import Link from "next/link";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="site-container flex min-h-[70vh] flex-col items-start justify-center py-20">
      <h1 className="mb-5 mt-6 text-4xl tracking-tight">
        Let’s try that frame again.
      </h1>
      <p className="mb-8 text-sm text-white/50">
        Something interrupted this page. Your saved content is still there.
      </p>
      <div className="flex gap-3">
        <button className="site-button light" onClick={reset}>
          Try again
        </button>
        <Link href="/" className="site-button text">
          Back to home ↗
        </Link>
      </div>
    </main>
  );
}
