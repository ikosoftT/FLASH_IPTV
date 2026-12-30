"use client";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  MessageCircle,
  Monitor,
  Sparkles,
} from "lucide-react";
import { pricingConfig } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";
export function PricingPlans({ standalone = false }: { standalone?: boolean }) {
  const [devices, setDevices] = useState<1 | 2 | 3>(1);
  return (
    <section
      id="pricing-preview"
      className={`site-pricing ${standalone ? "standalone" : ""}`}
    >
      <div className="site-container">
        {!standalone && (
          <div className="site-section-heading" data-reveal>
            <div>
              <h2>
                A little commitment.
                <br />
                <span>A world to discover.</span>
              </h2>
            </div>
            <p>
              Keep it flexible or settle in for longer.
              <br />
              Great entertainment starts with the right fit.
            </p>
          </div>
        )}
        <div className="site-pricing-selector" data-reveal>
          <span>
            <Monitor size={16} /> How many screens feel like home?
          </span>
          <div role="group" aria-label="Number of simultaneous devices">
            {([1, 2, 3] as const).map((count) => (
              <button
                key={count}
                onClick={() => setDevices(count)}
                className={count === devices ? "active" : ""}
                aria-pressed={count === devices}
              >
                {count} {count === 1 ? "screen" : "screens"}
              </button>
            ))}
          </div>
        </div>
        <div className="site-pricing-grid" key={devices}>
          {pricingConfig.plansByDevices[devices].map((plan, i) => (
            <div
              className={`site-plan ${plan.months === 12 ? "featured" : ""}`}
              key={plan.months}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
            >
              <div className="site-plan-heading">
                <span>
                  {plan.months === 3
                    ? "A FRESH START"
                    : plan.months === 6
                      ? "GET COMFORTABLE"
                      : "STAY A LITTLE LONGER"}
                </span>
                {plan.months === 12 && <small>BEST VALUE ↗</small>}
              </div>
              <h3>{plan.label}</h3>
              <p>
                {plan.months === 3
                  ? "A little room to explore."
                  : plan.months === 6
                    ? "More of your kind of entertainment."
                    : "Your whole year, in a new frame."}
              </p>
              <div className="site-plan-price">
                <strong>{formatCurrency(plan.price)}</strong>
                <span>USD / {plan.months} months</span>
              </div>
              <div className="site-plan-monthly">
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                  minimumFractionDigits: 2,
                }).format(plan.price / plan.months)}{" "}
                per month equivalent · {devices}{" "}
                {devices === 1 ? "screen" : "screens"}
              </div>
              <a
                href={whatsappUrl(
                  `Hello Flash 4K, I’d like the ${plan.label} plan for ${devices} device${devices > 1 ? "s" : ""} at $${plan.price}. Please share activation and payment details.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="site-plan-button"
              >
                <Sparkles size={15} strokeWidth={1.9} aria-hidden="true" />
                Make it yours
                <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
              <ul>
                {[
                  "Live TV, movies & series",
                  "HD / FHD / 4K where available",
                  "Compatible devices & EPG guide",
                  "Personal setup support",
                ].map((perk) => (
                  <li key={perk}>
                    <Check size={13} />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="site-pricing-foot">
          <span>Activation and payment arranged directly with our team.</span>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={14} /> Need a hand choosing?
          </a>
        </div>
      </div>
    </section>
  );
}
