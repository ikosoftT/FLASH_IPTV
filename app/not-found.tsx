import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NotFoundTracker } from "@/components/analytics/Tracker";
export default function NotFound() {
  return (
    <div className="public-site">
      <NotFoundTracker />
      <main className="site-container flex min-h-[80vh] flex-col items-start justify-center py-20">
        <h1 className="mt-6 text-5xl font-normal tracking-tighter sm:text-7xl">
          A little off track.
          <br />
          <span className="text-white/40">A fresh start?</span>
        </h1>
        <p className="mb-8 mt-6 text-sm text-white/50">
          This page is no longer here. There’s still plenty to discover.
        </p>
        <Link href="/" className="site-button light">
          Back to the experience <ArrowUpRight size={16} />
        </Link>
      </main>
    </div>
  );
}
