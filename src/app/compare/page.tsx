import { CompareClient } from "@/components/compare-client";
import { CatalogEmpty } from "@/components/catalog-empty";
import { PageIntro } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";
import { catalog, catalogView } from "@/repositories/catalog";
const title = "Compare products";
const description =
  "Select up to three products to compare specifications and trade-offs side by side.";
export const metadata = pageMetadata(
  title,
  description,
  "/compare/",
  catalog.products().length > 1,
);
export default function ComparePage() {
  return (
    <div className="shell page-content">
      <PageIntro title={title} description={description} />
      {catalog.products().length > 1 ? (
        <CompareClient products={catalogView.comparison()} />
      ) : (
        <CatalogEmpty mode="compare" />
      )}
    </div>
  );
}
