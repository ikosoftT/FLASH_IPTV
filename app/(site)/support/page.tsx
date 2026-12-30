import { CinemaHeader } from "@/components/sections/CinemaHeader";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, MonitorPlay } from "lucide-react";
import { FAQ } from "@/components/sections/FAQ";
import { contact, supportFaqs } from "@/lib/data";
import { createMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
export const metadata: Metadata = createMetadata({
  title: "A Little Help — Setup & Support | Flash 4K IPTV",
  description:
    "Get help with Flash 4K IPTV activation, device setup, player apps, EPG guides, and buffering. Contact our support team on WhatsApp or by email.",
  path: "/support",
});
const guides = [
  {
    title: "Smart TV",
    slug: "setup-iptv-on-smart-tv",
    body: "Find a compatible player and connect your account.",
  },
  {
    title: "Fire Stick",
    slug: "install-iptv-on-fire-stick",
    body: "Get your streaming stick ready for your first frame.",
  },
  {
    title: "Android TV",
    slug: "setup-iptv-on-android-tv",
    body: "A little guidance for your Android TV or streaming box.",
  },
  {
    title: "iPhone & iPad",
    slug: "watch-iptv-on-iphone-and-ipad",
    body: "Bring your entertainment along on a smaller screen.",
  },
  {
    title: "Windows & Mac",
    slug: "watch-iptv-on-windows-or-mac",
    body: "Set up a compatible player on your desktop or laptop.",
  },
  {
    title: "Buffering help",
    slug: "why-iptv-buffers-and-how-to-fix-it",
    body: "Check your network and find a smoother way to watch.",
  },
];
export default function SupportPage() {
  return (
    <>
      <CinemaHeader
        id="contact"
        title="Playback help."
        accent="Device guides."
        description="Get help connecting your player, resolving playback issues, or managing your subscription."
        posters={["6811252847", "6817068146", "286621192"]}
      />
      <section className="site-support-grid site-container">
        <div className="site-info-card">
          <MessageCircle size={27} strokeWidth={1.5} />
          <h2>Let’s talk it through.</h2>
          <p>
            Activation, player setup, or a quick question. Send your device
            name, app, and a description of what you need.
          </p>
          <a
            href={whatsappUrl()}
            className="site-text-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Message on WhatsApp <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="site-info-card">
          <Mail size={26} strokeWidth={1.5} />
          <h2>Drop us a note.</h2>
          <p>
            Prefer email? Share the details of your question and our team will
            help with the next step.
          </p>
          <a href={`mailto:${contact.email}`} className="site-text-link">
            Send an email <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="site-info-card">
          <MonitorPlay size={26} strokeWidth={1.5} />
          <h2>Find your own way.</h2>
          <p>
            Our journal has practical guides to device setup, EPG, connection
            quality, and common playback issues.
          </p>
          <Link href="/blog" className="site-text-link">
            Explore the journal <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section id="guides" className="site-container site-section-block">
        <h2>A good place to start.</h2>
        <div className="site-guide-grid">
          {guides.map((guide) => (
            <Link href={`/blog/${guide.slug}`} key={guide.slug}>
              <MonitorPlay size={25} strokeWidth={1.3} />
              <h3>{guide.title}</h3>
              <p>{guide.body}</p>
              <span>
                Read the guide <ArrowUpRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <FAQ items={supportFaqs} title="Let’s clear a few things up." />
      <section id="legal" className="site-container site-legal">
        <h2>The details behind the experience.</h2>
        <h3>Service & subscriptions</h3>
        <p>
          Channel availability, playback quality, and supported features vary by
          region, player, device, and package. Confirm the content, duration,
          payment terms, and any cancellation or refund conditions with support
          before purchasing. Use the service only where you have the required
          viewing rights.
        </p>
        <h3>Privacy & website analytics</h3>
        <p>
          Our first-party analytics record page paths, referring domains, device
          categories, and a random session ID stored for the lifetime of your
          browser tab. Traffic records are retained for up to 180 days. We do
          not store your IP address or full referrer URLs. Do Not Track and
          Global Privacy Control are respected. Browser error messages are
          scrubbed for common sensitive values; server reports use an error name
          and reference instead of a stack trace. Messages sent through WhatsApp
          or email are handled by those services. Contact{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a> with privacy
          questions.
        </p>
        <h3>Independent platform</h3>
        <p>
          Flash 4K IPTV is independent of device manufacturers, sports
          organizations, and third-party content owners. Confirm regional
          availability and the rights that apply to your viewing before
          subscribing.
        </p>
      </section>
    </>
  );
}
