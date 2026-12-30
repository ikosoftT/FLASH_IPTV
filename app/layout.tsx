import type { Metadata } from "next";
import "./globals.css";
import { brand } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: `${brand.name} — IPTV Plans for Movies, Series & Live TV`,
  description:
    "Discover Flash 4K IPTV for live TV, sports, movies, and series. Explore plans, compatible devices, and guided setup with WhatsApp support.",
});
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
