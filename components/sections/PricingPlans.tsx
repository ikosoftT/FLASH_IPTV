"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Monitor,
  CalendarDays,
  CalendarRange,
  BadgePercent,
} from "lucide-react";
import { pricingConfig } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppMark } from "@/components/ui/WhatsAppMark";

const paymentMethods = [
  { name: "Visa", src: "/imgs/payments/visa.svg", width: 62, height: 20 },
  {
    name: "Mastercard",
    src: "/imgs/payments/mastercard.svg",
    width: 30,
    height: 24,
  },
  { name: "PayPal", src: "/imgs/payments/paypal.svg", width: 70, height: 19 },
  {
    name: "Apple Pay",
    src: "/imgs/payments/apple-pay.svg",
    width: 54,
    height: 22,
  },
  {
    name: "Google Pay",
    src: "/imgs/payments/google-pay.svg",
    width: 59,
    height: 22,
  },
  {
    name: "Tether (USDT)",
    src: "/imgs/payments/tether.svg",
    width: 20,
    height: 20,
    label: "USDT",
  },
  {
    name: "Bitcoin (BTC)",
    src: "/imgs/payments/bitcoin.svg",
    width: 20,
    height: 20,
    label: "BTC",
  },
];

export function PricingPlans({ standalone = false }: { standalone?: boolean }) {
  useEffect(() => {
    const plans = document.getElementById("pricing-preview");
    if (!plans) return;
    const observer = new IntersectionObserver(([entry]) => {
      document.documentElement.toggleAttribute("data-plans-visible", entry.isIntersecting);
    });
    observer.observe(plans);
    return () => {
      observer.disconnect();
      document.documentElement.removeAttribute("data-plans-visible");
    };
  }, []);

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
              <h2>Plans for every screen.</h2>
            </div>
            <p>Choose simultaneous screens, then select a duration.</p>
          </div>
        )}
        <div className="site-pricing-selector" data-reveal>
          <span>
            <Monitor size={16} /> Screens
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
        <div className="site-pricing-grid" aria-live="polite">
          {pricingConfig.plansByDevices[devices].map((plan) => (
            <div
              className={`site-plan ${plan.months === 12 ? "featured" : ""}`}
              key={plan.months}
            >
              <div className="site-plan-heading">
                {plan.months === 12 ? (
                  <BadgePercent />
                ) : plan.months === 6 ? (
                  <CalendarRange />
                ) : (
                  <CalendarDays />
                )}
                {plan.months === 12 && <small>BEST VALUE</small>}
              </div>
              <h3>{plan.label}</h3>
              <div className="site-plan-price">
                <strong>{formatCurrency(plan.price)}</strong>
                <span>USD total</span>
              </div>
              <div className="site-plan-monthly">
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                  minimumFractionDigits: 2,
                }).format(plan.price / plan.months)}{" "}
                per month · {devices} {devices === 1 ? "screen" : "screens"}
              </div>
              <a
                href={whatsappUrl(
                  `Hello Flash 4K, I’d like the ${plan.label} plan for ${devices} device${devices > 1 ? "s" : ""} at $${plan.price}. Please share activation and payment details.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="site-plan-button"
              >
                <WhatsAppMark />
                Choose {plan.months} months
                <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
        <div className="plan-inclusions">
          <h3>Included in every plan</h3>{" "}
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
        <div className="site-payments" data-reveal>
          <div className="site-payments-head">
            <span>Accepted payments</span>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <WhatsAppMark size={15} /> Direct messages
            </a>
          </div>
          <ul
            className="site-payments-list"
            aria-label="Accepted payment methods"
          >
            {paymentMethods.map((method) => (
              <li
                key={method.name}
                className={method.label ? "site-payment-compact" : undefined}
              >
                <Image
                  src={method.src}
                  alt={method.name}
                  width={method.width}
                  height={method.height}
                  unoptimized
                />
                {method.label && <span>{method.label}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
