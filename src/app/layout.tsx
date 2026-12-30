import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileNav from "@/components/MobileNav";
import { education, me } from "@/data/site";
import "./globals.css";

const display = Red_Hat_Display({ variable: "--font-display", subsets: ["latin"] });
const text = Red_Hat_Text({ variable: "--font-text", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(me.url || "http://localhost:3000"),
  title: { default: `${me.name} | ${me.role}`, template: `%s | ${me.name}` },
  description: `${education.short} and full stack developer building websites and mobile apps with React.js, Next.js, PostgreSQL, Supabase and Flutter. See my projects, experience and CV.`,
  openGraph: { type: "website", siteName: me.name },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#2c3e50" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${text.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only z-30 rounded-md bg-white px-4 py-2 text-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}
