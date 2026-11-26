import { CompareClient } from "@/components/compare-client";
import { PageIntro } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";
import { catalogView } from "@/repositories/catalog";
const title = "Compare products";
const description =
  "Select up to three products to compare specifications and trade-offs side by side.";
export const metadata = pageMetadata(title, description, "/compare/");
export default function ComparePage() {
  return (
    <div className="shell page-content">
      <PageIntro title={title} description={description} />
      <CompareClient products={catalogView.comparison()} />
    </div>
  );
}
