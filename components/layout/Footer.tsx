import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { brand, contact } from "@/lib/data";
export function Footer() {
  return (
    <footer id="disclaimer" className="site-footer">
      <div className="site-container">
        <div className="site-footer-top">
          <div>
            <Link href="/" aria-label="Flash 4K home">
              <BrandLogo />
            </Link>
            <p>
              More of what you love.
              <br />A better way to watch it.
            </p>
            <a href={`mailto:${contact.email}`} className="site-footer-email">
              Let’s talk <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="site-footer-links">
            <div>
              <h2>THE EXPERIENCE</h2>
              <Link href="/features">Discover Flash 4K</Link>
              <Link href="/channels">Explore channels</Link>
              <Link href="/pricing">Find your plan</Link>
              <Link href="/free-trial">Try it first</Link>
            </div>
            <div>
              <h2>A LITTLE GUIDANCE</h2>
              <Link href="/blog">The journal</Link>
              <Link href="/support">Get support</Link>
              <Link href="/support#guides">Device setup</Link>
              <Link href="/#faq">Common questions</Link>
            </div>
            <div>
              <h2>THE DETAILS</h2>
              <Link href="/support#legal">Terms & privacy</Link>
              <Link href="/#disclaimer">Service disclaimer</Link>
              <Link href="/admin">
                Admin workspace <ArrowUpRight size={11} />
              </Link>
            </div>
          </div>
        </div>
        <div className="site-footer-wordmark" aria-hidden="true">
          FLASH 4K IPTV
        </div>
        <div className="site-footer-bottom">
          <span>© 2027 {brand.name}</span>
          <a href="#main-content">Back to top ↑</a>
        </div>
        <p className="site-footer-disclaimer">{brand.disclaimer}</p>
      </div>
    </footer>
  );
}
