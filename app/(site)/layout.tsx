import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { getPublishedProjects, getSettings } from "@/lib/queries";

export const instant = false;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, projects] = await Promise.all([getSettings(), getPublishedProjects()]);

  return (
    <>
      <a href="#content" className="skip-link">
        تخطي إلى المحتوى
      </a>
      <Header hasProjects={projects.length > 0} />
      <main id="content" className="flex-1">
        {children}
      </main>
      <Footer settings={settings} hasProjects={projects.length > 0} />
    </>
  );
}
