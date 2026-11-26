import assert from "node:assert/strict";
import { test } from "node:test";
import { filterProducts } from "../src/features/catalog-query.ts";
import { categories, demoProducts } from "../src/data/catalog.ts";
import { externalUrl, productSchema } from "../src/types/catalog.ts";

const defaults = { q: "", category: "", merchant: "", sort: "" };

test("demo fixtures are valid and belong to known categories", () => {
  for (const product of demoProducts) {
    assert.equal(productSchema.safeParse(product).success, true);
    assert.equal(product.editorialStatus, "demo");
    assert.ok(categories.some(({ id }) => id === product.categoryId));
    assert.equal(product.merchantOffers.length, 0);
  }
});

test("search matches names and descriptions and combines with category filtering", () => {
  assert.deepEqual(
    filterProducts(demoProducts, {
      ...defaults,
      q: " KEYBOARD ",
      category: "home-office",
    }).map(({ slug }) => slug),
    ["compact-keyboard", "full-size-keyboard"],
  );
  assert.equal(
    filterProducts(demoProducts, { ...defaults, q: "shared workspaces" })[0]
      .slug,
    "compact-keyboard",
  );
  assert.equal(
    filterProducts(demoProducts, {
      ...defaults,
      q: "keyboard",
      category: "technology",
    }).length,
    0,
  );
});

test("sorting leaves the input intact and marketplace filters match active offers", () => {
  const [product] = demoProducts;
  const input = [
    {
      ...product,
      merchantOffers: [{ merchantId: "amazon-us", isActive: true }],
    },
    ...demoProducts.slice(1),
  ];
  assert.equal(
    filterProducts(input, { ...defaults, sort: "name-desc" })[0].slug,
    "travel-hub",
  );
  assert.equal(input[0].slug, "compact-keyboard");
  assert.deepEqual(
    filterProducts(input, { ...defaults, merchant: "amazon-us" }).map(
      ({ slug }) => slug,
    ),
    ["compact-keyboard"],
  );
});

test("external URLs require HTTPS and reject embedded credentials", () => {
  assert.equal(
    externalUrl.safeParse("https://www.amazon.com/example").success,
    true,
  );
  assert.equal(
    externalUrl.safeParse("http://www.amazon.com/example").success,
    false,
  );
  assert.equal(
    externalUrl.safeParse("https://user:password@www.amazon.com/").success,
    false,
  );
  assert.equal(externalUrl.safeParse("javascript:void(0)").success, false);
});
