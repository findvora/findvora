"use client";
import Link from "next/link";
import { useEffect } from "react";
import { track } from "@/services/analytics";
import type { ComparisonItem } from "@/types/catalog";
import { updateQuery, useQuery } from "./catalog-client";
import { Empty } from "./ui";

export function CompareClient({
  products,
}: {
  products: readonly ComparisonItem[];
}) {
  const params = useQuery();
  const selection = (params.get("products") ?? "").slice(0, 360);
  const selected = [...new Set(selection.split(","))]
    .flatMap((slug) => products.find((product) => product.slug === slug) ?? [])
    .slice(0, 3);
  const productIds = selected.map(({ id }) => id).join(",");
  useEffect(() => {
    const ids = productIds.split(",");
    if (ids.length >= 2) track({ name: "comparison_view", productIds: ids });
  }, [productIds]);
  const specs = [
    ...new Set(
      selected.flatMap((product) => Object.keys(product.specifications)),
    ),
  ];
  if (!products.length)
    return (
      <Empty>
        Products will appear here after the catalog has published picks.
      </Empty>
    );
  return (
    <div className="stack">
      <form
        className="filters"
        key={productIds}
        onSubmit={(event) => {
          event.preventDefault();
          const values = [
            ...new Set(
              new FormData(event.currentTarget)
                .getAll("product")
                .filter(Boolean),
            ),
          ];
          updateQuery(
            values.length
              ? new URLSearchParams({ products: values.join(",") })
              : new URLSearchParams(),
          );
        }}
      >
        {[0, 1, 2].map((index) => (
          <div className="grid gap-1" key={index}>
            <label htmlFor={`compare-product-${index}`}>
              Product {index + 1}
            </label>
            <select
              id={`compare-product-${index}`}
              name="product"
              defaultValue={selected[index]?.slug ?? ""}
            >
              <option value="">Select a product</option>
              {products.map(({ slug, name, editorialStatus }) => (
                <option key={slug} value={slug}>
                  {name}
                  {editorialStatus === "demo" ? " (Demo)" : ""}
                </option>
              ))}
            </select>
          </div>
        ))}
        <div>
          <button className="button" type="submit">
            Compare selected
          </button>
        </div>
      </form>
      {selected.length < 2 ? (
        <Empty>Select at least two different products to compare.</Empty>
      ) : (
        <div
          className="table-wrap"
          tabIndex={0}
          role="region"
          aria-label="Product comparison table"
        >
          <table>
            <caption className="sr-only">
              Product specifications and trade-offs
            </caption>
            <thead>
              <tr>
                <th scope="col">Attribute</th>
                {selected.map((product) => (
                  <th scope="col" key={product.id}>
                    <Link
                      className="text-link"
                      href={`/products/${product.slug}/`}
                    >
                      {product.name}
                    </Link>
                    {product.editorialStatus === "demo" && <span> (Demo)</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Brand</th>
                {selected.map((product) => (
                  <td key={product.id}>{product.brand}</td>
                ))}
              </tr>
              {specs.map((spec) => (
                <tr key={spec}>
                  <th scope="row">{spec}</th>
                  {selected.map((product) => (
                    <td key={product.id}>
                      {Object.hasOwn(product.specifications, spec)
                        ? product.specifications[spec]
                        : "Not available"}
                    </td>
                  ))}
                </tr>
              ))}
              {(["pros", "cons"] as const).map((field) => (
                <tr key={field}>
                  <th scope="row">
                    {field === "pros" ? "Advantages" : "Trade-offs"}
                  </th>
                  {selected.map((product) => (
                    <td key={product.id}>
                      {product[field].join("; ") || "Not available"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
