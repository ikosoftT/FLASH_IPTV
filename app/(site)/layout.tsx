import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppMark } from "@/components/ui/WhatsAppMark";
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
        <WhatsAppMark size={28} />
        <span>Direct messages</span>
      </a>
    </div>
  );
}
