import type { CatalogItem } from "../types/catalog";

export function filterProducts(
  products: readonly CatalogItem[],
  query: {
    q: string;
    category: string;
    subcategory?: string;
    merchant: string;
    sort: string;
  },
) {
  const term = query.q.slice(0, 120).trim().toLowerCase();
  return products
    .filter(
      (product) =>
        (!term ||
          [
            product.name,
            product.description,
            product.subcategory ?? "",
            ...(product.keywords ?? []),
          ].some((value) => value.toLowerCase().includes(term))) &&
        (!query.category || product.categoryId === query.category) &&
        (!query.subcategory || product.subcategory === query.subcategory) &&
        (!query.merchant ||
          product.merchantOffers.some(
            (offer) => offer.isActive && offer.merchantId === query.merchant,
          )),
    )
    .sort((a, b) =>
      query.sort === "newest"
        ? b.updatedAt.localeCompare(a.updatedAt) ||
          a.name.localeCompare(b.name, "en-US")
        : a.name.localeCompare(b.name, "en-US") *
          (query.sort === "name-desc" ? -1 : 1),
    );
}
