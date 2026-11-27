import type { MetadataRoute } from "next";
import { indexable, siteUrl } from "@/config/site";
import { catalog, catalogView } from "@/repositories/catalog";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  const pages = [
    "/",
    "/categories/",
    "/guides/",
    "/tools/",
    "/tools/cabinet-organizer-fit-calculator/",
    "/about/",
    "/contact/",
    "/privacy-policy/",
    "/terms/",
    "/affiliate-disclosure/",
  ];
  if (catalog.products().length > 0) pages.push("/products/");
  if (catalog.products().length > 1) pages.push("/compare/");
  return [
    ...pages.map((path) => ({ url: new URL(path, siteUrl).href })),
    ...catalogView
      .commercialCategories()
      .filter(({ id }) => catalogView.categoryHasContent(id))
      .map(({ slug }) => ({
        url: new URL(`/categories/${slug}/`, siteUrl).href,
      })),
    ...catalogView.editorialGuides().map(({ slug, updatedAt }) => ({
      url: new URL(`/guides/${slug}/`, siteUrl).href,
      lastModified: updatedAt,
    })),
    ...catalog
      .products()
      .filter(({ editorialStatus }) => editorialStatus === "published")
      .map(({ slug, updatedAt }) => ({
        url: new URL(`/products/${slug}/`, siteUrl).href,
        lastModified: updatedAt,
      })),
  ];
}
