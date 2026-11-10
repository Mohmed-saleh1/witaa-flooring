import type { Metadata } from "next";
import localFont from "next/font/local";
import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import { brand } from "@/content/site";
import { siteUrl } from "@/lib/format";
import "./globals.css";

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const latin = Inter({
  subsets: ["latin"],
  variable: "--font-latin",
  display: "swap",
});

const heading = localFont({
  src: "./fonts/LiftaSwash-Regular.otf",
  weight: "400",
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: `${brand.name} | ${brand.descriptor}`,
    template: `%s | ${brand.name}`,
  },
  description: `${brand.name} تقدّم حلول الأرضيات للمساحات المختلفة. ${brand.slogan}`,
  openGraph: {
    locale: "ar_SA",
    siteName: brand.name,
    title: `${brand.name} | ${brand.descriptor}`,
    description: brand.heroBody,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${arabic.variable} ${latin.variable} ${heading.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
