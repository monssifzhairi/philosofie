import type { Metadata, Viewport } from "next";

import "@fontsource/amiri/arabic-400.css";
import "@fontsource/amiri/arabic-700.css";
import "@fontsource/amiri/latin-400.css";
import "@fontsource/amiri/latin-700.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-300.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-500.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "@fontsource/ibm-plex-sans-arabic/latin-300.css";
import "@fontsource/ibm-plex-sans-arabic/latin-400.css";
import "@fontsource/cormorant-garamond/latin-300.css";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "@fontsource/cormorant-garamond/latin-500.css";

import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/layout.css";
import "@/styles/components.css";
import "@/styles/pages.css";
import "@/styles/interactive.css";
import "@/styles/presentation.css";

import { SITE } from "@/lib/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.baseUrl),
  title: {
    default: "الرغبة · THE DESIRE — متحف فلسفي رقمي",
    template: "%s · الرغبة",
  },
  description: SITE.description,
  keywords: [
    "الرغبة",
    "الفلسفة",
    "درس الرغبة",
    "الرغبة والحاجة",
    "الرغبة والإرادة",
    "الرغبة والسعادة",
    "أفلاطون",
    "سبينوزا",
    "شوبنهاور",
    "نيتشه",
    "فرويد",
    "سارتر",
    "هيغل",
    "متحف رقمي",
  ],
  authors: [{ name: "مشروع الرغبة" }],
  creator: "مشروع الرغبة",
  openGraph: {
    type: "website",
    locale: "ar_MA",
    alternateLocale: "ar",
    url: "/",
    siteName: "الرغبة · THE DESIRE",
    title: "الرغبة · THE DESIRE — متحف فلسفي رقمي",
    description: SITE.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "الرغبة — متحف فلسفي رقمي" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "الرغبة · THE DESIRE",
    description: SITE.description,
    images: ["/og.jpg"],
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  category: "education",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
