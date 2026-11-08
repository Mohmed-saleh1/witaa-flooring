import { HomePage } from "@/components/home/home-page";
import { brand, features } from "@/content/site";
import { siteUrl } from "@/lib/format";
import {
  getCategories,
  getFeaturedProduct,
  getPublishedProjects,
  getSettings,
  getSolutions,
} from "@/lib/queries";

export default async function Page() {
  const [categories, solutions, featured, projects, settings] = await Promise.all([
    getCategories(),
    getSolutions(),
    getFeaturedProduct(),
    getPublishedProjects(),
    getSettings(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: brand.name,
    description: brand.heroBody,
    url: siteUrl(),
    areaServed: "SA",
    telephone: settings.contactPhone || undefined,
    email: settings.contactEmail || undefined,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomePage
        categories={categories}
        solutions={features.solutions ? solutions : []}
        featured={featured}
        projects={projects}
        settings={settings}
      />
    </>
  );
}
