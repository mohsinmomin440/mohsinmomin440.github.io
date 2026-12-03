import { Manrope, Inter, DM_Sans } from "next/font/google";
import "./globals.css";
import { SITE_METADATA } from "@/data/portfolio";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  // Preload for better performance
  preload: true,
  weight: ["400", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  // Preload for better performance
  preload: true,
  weight: ["400", "500", "600"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  // Preload for better performance
  preload: true,
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mohsinmomin440.github.io";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  keywords: SITE_METADATA.keywords,
  authors: [{ name: SITE_METADATA.author, url: SITE_METADATA.github }],
  creator: SITE_METADATA.author,
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/images/me.webp", type: "image/webp" },
    ],
    apple: "/images/me.webp",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    siteName: SITE_METADATA.siteName,
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: `${SITE_METADATA.author} — Full Stack Developer & App Developer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: ["/images/og-preview.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#F8FAFC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen bg-[#F8FAFC] text-[#243B53] antialiased selection:bg-[#D9E4F0] selection:text-[#243B53]">
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="Mohsin Momin" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#243B53] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
