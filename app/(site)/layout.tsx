import Image from "next/image";
import { whatsappUrl } from "@/lib/whatsapp";
import { CursorWaves } from "@/components/layout/CursorWaves";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollMotion } from "@/components/ui/ScrollMotion";
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="public-site">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <CursorWaves />
      <ScrollMotion />
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
      <a
        className="direct-chat"
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Flash 4K on WhatsApp"
      >
        <i className="direct-chat-ring" aria-hidden="true" />
        <i className="direct-chat-ring second" aria-hidden="true" />
        <Image
          src="/imgs/whatsapp-logo.svg"
          alt=""
          width={28}
          height={28}
          unoptimized
        />
      </a>
    </div>
  );
}
