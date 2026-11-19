import Script from "next/script";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { ScrollRevealRoot } from "@/components/ui/scroll-reveal-root";
import { getSettings } from "@/lib/queries";

export const instant = false;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();

  return (
    <>
      <Script src="https://www.googletagmanager.com/gtag/js?id=AW-18567661297" strategy="afterInteractive" />
      <Script id="google-ads-gtag" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'AW-18567661297');
        `}
      </Script>
      <a href="#content" className="skip-link">
        تخطي إلى المحتوى
      </a>
      <Header />
      <ScrollRevealRoot />
      <main id="content" className="flex-1">
        {children}
      </main>
      <Footer settings={settings} />
    </>
  );
}
