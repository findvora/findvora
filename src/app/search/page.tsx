import { CatalogClient } from "@/components/catalog-client";
import { CatalogEmpty } from "@/components/catalog-empty";
import { PageIntro } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";
import { catalog, catalogView } from "@/repositories/catalog";
const title = "Search";
const description =
  "Find products by name or description and narrow your results with filters.";
export const metadata = pageMetadata(title, description, "/search/", false);
export default function SearchPage() {
  return (
    <div className="shell page-content">
      <PageIntro title={title} description={description} />
      {catalog.products().length > 0 ? (
        <CatalogClient
          searchPage
          products={catalogView.products()}
          categories={catalog.categories()}
          merchants={catalogView.merchants()}
        />
      ) : (
        <CatalogEmpty mode="search" />
      )}
    </div>
  );
}
