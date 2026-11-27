import { DealsClient } from "@/components/deals-client";
import { PageIntro } from "@/components/ui";
import { commercialOffers } from "@/features/offers";
import { metadata as pageMetadata } from "@/lib/seo";
import { catalog } from "@/repositories/catalog";
const title = "Verified deals";
const description =
  "Find marketplace offers with recently verified pricing and availability.";
export const metadata = pageMetadata(title, description, "/deals/", false);
export default function DealsPage() {
  const offers = catalog.products().flatMap((product) =>
    commercialOffers(product, catalog.merchants()).map((entry) => ({
      ...entry,
      product: {
        id: product.id,
        slug: product.slug,
        name: product.name,
        asin: product.asin,
        category: product.categoryId,
      },
    })),
  );
  return (
    <div className="shell page-content">
      <PageIntro title={title} description={description} />
      <DealsClient offers={offers} />
    </div>
  );
}
