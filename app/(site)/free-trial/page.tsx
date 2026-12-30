import { CinemaHeader } from "@/components/sections/CinemaHeader";
import type { Metadata } from "next";
import { ArrowUpRight, MonitorPlay, ShieldCheck, Wifi } from "lucide-react";
import { WhatsAppMark } from "@/components/ui/WhatsAppMark";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { FAQ } from "@/components/sections/FAQ";
import { contact } from "@/lib/data";
import { createMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
export const metadata: Metadata = createMetadata({
  title: "Try the Experience — Free IPTV Trial | Flash 4K",
  description:
    "Request a Flash 4K IPTV trial. Check your device, player, internet connection, EPG, and playback quality with personal setup guidance before choosing a plan.",
  path: "/free-trial",
});
export default function FreeTrialPage() {
  return (
    <>
      <CinemaHeader
        title="Your first frame."
        accent="On your TV."
        description="Test the picture, channel guide, and playback on your own device before choosing a plan."
        posters={["6831740731", "1896873728", "1217954531"]}
      />
      <section className="site-trial-grid site-container">
        <div>
          <h2>
            Your device.
            <br />
            Your connection.
            <br />
            Your experience.
          </h2>
          <p>
            Tell us which device you use. We’ll help you find a compatible
            player, share trial details, and get you ready to check the things
            that matter to you.
          </p>
          <a
            href={whatsappUrl(contact.trialWhatsAppMessage)}
            className="site-button light"
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppMark size={18} /> Request your trial{" "}
            <ArrowUpRight size={16} />
          </a>
          <p className="mt-5 text-xs">
            Trial availability and duration are confirmed by support.
          </p>
        </div>
        <ImageWithFallback
          src="/imgs/posters/288945826.webp"
          quality={90}
          alt="Movie poster artwork for In the Line of Fire"
          className="site-trial-photo"
          priority
          sizes="(max-width: 700px) 100vw, 50vw"
        />
      </section>
      <section className="site-container site-support-grid">
        {[
          {
            icon: MonitorPlay,
            title: "Make it your setup.",
            body: "Use your everyday TV, streaming stick, phone, or computer. Compatibility is better checked than guessed.",
          },
          {
            icon: Wifi,
            title: "Test the real thing.",
            body: "Check playback, channel loading, and your EPG on your own network. Try the content you care about most.",
          },
          {
            icon: ShieldCheck,
            title: "Choose with clarity.",
            body: "Ask your questions, check the experience, and choose a subscription when you’re ready.",
          },
        ].map((item) => (
          <div className="site-info-card" key={item.title}>
            <item.icon size={26} strokeWidth={1.5} />
            <h2>{item.title}</h2>
            <p>{item.body}</p>
          </div>
        ))}
      </section>
      <FAQ />
    </>
  );
}
