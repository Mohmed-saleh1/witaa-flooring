import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/format";
import { getCategories, getPublishedProducts, getPublishedProjects, getSolutions } from "@/lib/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const [categories, products, solutions, projects] = await Promise.all([
    getCategories(),
    getPublishedProducts(),
    getSolutions(),
    getPublishedProjects(),
  ]);

  const staticRoutes = ["", "/products", "/solutions", "/projects", "/about", "/contact"].map((path) => ({
    url: `${base}${path || "/"}`,
  }));

  return [
    ...staticRoutes,
    ...categories.map((category) => ({ url: `${base}/products/${category.slug}` })),
    ...products.map((product) => ({ url: `${base}/products/${product.slug}` })),
    ...solutions.map((solution) => ({ url: `${base}/solutions/${solution.slug}` })),
    ...projects.map((project) => ({ url: `${base}/projects/${project.slug}` })),
  ];
}
