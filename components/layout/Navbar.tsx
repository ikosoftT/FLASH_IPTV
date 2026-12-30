"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Layers3,
  LifeBuoy,
  Menu,
  Radio,
  Sparkles,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

const links = [
  { label: "Discover", href: "/features", icon: Compass },
  { label: "Channels", href: "/channels", icon: Radio },
  { label: "Plans", href: "/pricing", icon: Layers3 },
  { label: "Journal", href: "/blog", icon: BookOpen },
  { label: "Support", href: "/support", icon: LifeBuoy },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-navbar">
      <div className="site-scroll-progress" aria-hidden="true" />
      <div className="site-container site-nav-inner">
        <Link
          href="/"
          aria-label="Flash 4K home"
          onClick={() => setOpen(false)}
        >
          <BrandLogo />
        </Link>
        <nav aria-label="Main navigation" className="site-desktop-nav">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname.startsWith(link.href) ? "page" : undefined}
            >
              <link.icon size={14} strokeWidth={1.9} aria-hidden="true" />
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="site-nav-actions">
          <Link
            href={pathname === "/" ? "#pricing-preview" : "/pricing"}
            onClick={() => setOpen(false)}
            className="site-nav-trial"
            aria-label="View plans"
          >
            <Sparkles size={14} strokeWidth={1.9} aria-hidden="true" />
            <span>View plans</span>
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
          <button
            className="site-mobile-menu-button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="site-mobile-nav site-container"
          aria-label="Mobile navigation"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={pathname.startsWith(link.href) ? "page" : undefined}
            >
              <span className="site-mobile-nav-label">
                <link.icon size={17} strokeWidth={1.9} aria-hidden="true" />
                {link.label}
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
          <Link href="/free-trial" onClick={() => setOpen(false)}>
            <span className="site-mobile-nav-label">
              <Sparkles size={17} strokeWidth={1.9} aria-hidden="true" />
              Start a free trial
            </span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}
