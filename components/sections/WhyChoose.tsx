import { whyChoose } from "@/lib/data";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { FadeUp, Stagger, staggerItem } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChoose() {
  return (
    <section className="section-pad relative overflow-hidden border-y border-white/10 bg-white/[0.018]">
      <div className="pointer-events-none absolute inset-0 premium-grid opacity-60" />
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <FadeUp>
            <SectionHeading
              eyebrow="Why choose us"
              title="Built like a streaming command center"
              description="Flash 4K IPTV focuses on live sports, fast WhatsApp activation, clear package choices, and guided setup across every major device."
              align="left"
            />
            <div className="mt-8 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-ink/60 text-center">
              {["Stable", "Fast", "4K Ready"].map((item) => (
                <div key={item} className="border-r border-white/10 px-3 py-5 text-sm font-semibold text-platinum/72 last:border-r-0">
                  {item}
                </div>
              ))}
            </div>
          </FadeUp>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {whyChoose.map((item, index) => (
              <Card
                key={item.title}
                variants={staggerItem}
                className={index === 0 ? "group relative overflow-hidden border-champagne/20 sm:col-span-2" : "group relative overflow-hidden border-white/10"}
              >
                <div className="relative">
                  <item.icon className="h-7 w-7 text-champagne transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(216,180,106,0.3)]" aria-hidden="true" />
                  <h3 className="mt-5 text-xl font-semibold text-white transition-colors duration-300 group-hover:text-champagne-light">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-platinum/62">{item.description}</p>
                </div>
              </Card>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
