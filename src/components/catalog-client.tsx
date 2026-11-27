"use client";
import { useEffect, useSyncExternalStore } from "react";
import type { CatalogItem, Category, Merchant } from "@/types/catalog";
import { filterProducts } from "@/features/catalog-query";
import { track } from "@/services/analytics";
import { Empty, ProductCard } from "@/components/ui";

const urlEvent = "findvora:query";
function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(urlEvent, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(urlEvent, callback);
  };
}
export function useQuery() {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  return new URLSearchParams(search);
}
export function updateQuery(params: URLSearchParams) {
  const search = params.toString();
  window.history.pushState(
    null,
    "",
    window.location.pathname + (search ? "?" + search : ""),
  );
  window.dispatchEvent(new Event(urlEvent));
}

export function CatalogClient({
  products,
  categories,
  merchants,
  categoryId,
  searchPage = false,
}: {
  products: readonly CatalogItem[];
  categories: readonly Category[];
  merchants: readonly Pick<Merchant, "id" | "name">[];
  categoryId?: string;
  searchPage?: boolean;
}) {
  const params = useQuery();
  const q = (params.get("q") ?? "").slice(0, 120);
  const category =
    categoryId ??
    (categories.some(({ id }) => id === params.get("category"))
      ? params.get("category")!
      : "");
  const merchant = merchants.some(({ id }) => id === params.get("merchant"))
    ? params.get("merchant")!
    : "";
  const sort =
    params.get("sort") === "newest" || params.get("sort") === "name-desc"
      ? params.get("sort")!
      : "";
  const subcategories = [
    ...new Set(products.flatMap((p) => (p.subcategory ? [p.subcategory] : []))),
  ].sort();
  const subcategory =
    subcategories.find((value) => value === params.get("subcategory")) ?? "";
  const results = filterProducts(products, {
    q,
    category,
    subcategory,
    merchant,
    sort,
  });
  const pageCount = Math.max(1, Math.ceil(results.length / 9));
  const page = Math.min(
    pageCount,
    Math.max(1, Number.parseInt(params.get("page") ?? "1", 10) || 1),
  );
  useEffect(() => {
    if (q.trim())
      track({ name: "product_search", resultCount: results.length });
  }, [q, results.length, searchPage]);
  useEffect(() => {
    if ((!categoryId && category) || subcategory || merchant || sort)
      track({ name: "product_filter", category, subcategory, merchant, sort });
  }, [category, categoryId, subcategory, merchant, sort]);
  function paginate(next: number) {
    params.set("page", String(next));
    updateQuery(params);
  }
  return (
    <div className="stack">
      <form
        className="filters"
        key={JSON.stringify([q, category, subcategory, merchant, sort])}
        onSubmit={(event) => {
          event.preventDefault();
          const values = new URLSearchParams();
          for (const [key, value] of new FormData(event.currentTarget)) {
            if (typeof value === "string" && value.trim())
              values.set(key, value.trim());
          }
          updateQuery(values);
        }}
      >
        <label>
          Search products
          <input name="q" type="search" maxLength={120} defaultValue={q} />
        </label>
        {!categoryId && (
          <label>
            Category
            <select name="category" defaultValue={category}>
              <option value="">All categories</option>
              {categories.map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        )}
        {subcategories.length > 0 && (
          <label>
            Subcategory
            <select name="subcategory" defaultValue={subcategory}>
              <option value="">All subcategories</option>
              {subcategories.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
        )}
        <label>
          Marketplace
          <select name="merchant" defaultValue={merchant}>
            <option value="">All marketplaces</option>
            {merchants.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Sort by
          <select name="sort" defaultValue={sort}>
            <option value="">Name A–Z</option>
            <option value="name-desc">Name Z–A</option>
            <option value="newest">Most recently updated</option>
          </select>
        </label>
        <div className="flex items-end gap-4">
          <button className="button" type="submit">
            Apply filters
          </button>
          {(q ||
            subcategory ||
            merchant ||
            sort ||
            (!categoryId && category)) && (
            <button
              className="text-link"
              type="button"
              onClick={() => updateQuery(new URLSearchParams())}
            >
              Clear filters
            </button>
          )}
        </div>
      </form>
      <p aria-live="polite">
        {results.length} {results.length === 1 ? "product" : "products"}
      </p>
      {results.length ? (
        <div className="card-grid">
          {results.slice((page - 1) * 9, page * 9).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              category={categories.find(({ id }) => id === product.categoryId)}
            />
          ))}
        </div>
      ) : (
        <Empty>
          {q || merchant || (!categoryId && category)
            ? "No products match these filters."
            : "No products are available in this catalog section yet."}
        </Empty>
      )}
      {pageCount > 1 && (
        <nav className="pagination" aria-label="Results pages">
          {page > 1 && (
            <button
              type="button"
              className="button"
              onClick={() => paginate(page - 1)}
            >
              Previous
            </button>
          )}
          <span>
            Page {page} of {pageCount}
          </span>
          {page < pageCount && (
            <button
              type="button"
              className="button"
              onClick={() => paginate(page + 1)}
            >
              Next
            </button>
          )}
        </nav>
      )}
    </div>
  );
}
