import Link from "next/link";
import { ArrowUpRight, Layers3, Play } from "lucide-react";
export function FinalCTA() {
  return (
    <section className="site-final-cta site-container">
      <h2 data-reveal style={{ ["--reveal-delay" as string]: "70ms" }}>
        Your next favourite
        <br />
        <span>is waiting.</span>
      </h2>
      <p data-reveal style={{ ["--reveal-delay" as string]: "130ms" }}>
        A new story. A live moment. A better way to watch.
        <br />
        Let’s find what’s next for you.
      </p>
      <Link
        href="/free-trial"
        className="site-button light"
        data-reveal
        style={{ ["--reveal-delay" as string]: "190ms" }}
      >
        <Play size={15} strokeWidth={1.9} aria-hidden="true" />
        Step into the experience
        <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
      </Link>
      <Link
        href="/pricing"
        className="site-cta-secondary"
        data-reveal
        style={{ ["--reveal-delay" as string]: "240ms" }}
      >
        <Layers3 size={14} strokeWidth={1.9} aria-hidden="true" />
        Or explore our plans
        <ArrowUpRight size={13} aria-hidden="true" />
      </Link>
    </section>
  );
}
