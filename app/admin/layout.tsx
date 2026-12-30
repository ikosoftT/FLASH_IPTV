import type { Metadata } from "next";
import "./admin.css";

export const metadata: Metadata = {
  title: "Control Center · Flash 4K",
  description: "Private Flash 4K brand workspace.",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  alternates: { canonical: null },
};
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
