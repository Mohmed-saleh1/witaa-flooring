import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { ScrollRevealRoot } from "@/components/ui/scroll-reveal-root";
import { getSettings } from "@/lib/queries";

export const instant = false;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();

  return (
    <>
      <a href="#content" className="skip-link">
        تخطي إلى المحتوى
      </a>
      <Header />
      <ScrollRevealRoot />
      <main id="content" className="font-heading flex-1">
        {children}
      </main>
      <Footer settings={settings} />
    </>
  );
}
