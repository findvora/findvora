import type { MetadataRoute } from "next";
import { indexable, siteUrl } from "@/config/site";
import { catalog } from "@/repositories/catalog";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  const pages = [
    "/",
    "/products/",
    "/categories/",
    "/deals/",
    "/guides/",
    "/compare/",
    "/about/",
    "/contact/",
    "/privacy-policy/",
    "/terms/",
    "/affiliate-disclosure/",
  ];
  return [
    ...pages.map((path) => ({ url: new URL(path, siteUrl).href })),
    ...catalog.categories().map(({ slug }) => ({
      url: new URL(`/categories/${slug}/`, siteUrl).href,
    })),
    ...catalog.articles().map(({ slug, updatedAt }) => ({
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
