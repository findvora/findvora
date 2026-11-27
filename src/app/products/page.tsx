import { CatalogClient } from "@/components/catalog-client";
import { CatalogEmpty } from "@/components/catalog-empty";
import { PageIntro } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";
import { catalog, catalogView } from "@/repositories/catalog";
const title = "Products";
const description =
  "Browse the Findvora catalog by category, marketplace, or product name.";
export const metadata = pageMetadata(
  title,
  description,
  "/products/",
  catalog.products().length > 0,
);
export default function ProductsPage() {
  return (
    <div className="shell page-content">
      <PageIntro title={title} description={description} />
      {catalog.products().length > 0 ? (
        <CatalogClient
          products={catalogView.products()}
          categories={catalog.categories()}
          merchants={catalogView.merchants()}
        />
      ) : (
        <CatalogEmpty mode="products" />
      )}
    </div>
  );
}
