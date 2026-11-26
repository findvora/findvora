import { GuideCard, PageIntro } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";
import { catalog } from "@/repositories/catalog";
const title = "Buying guides";
const description =
  "Know what to check before you shop, from technical specifications to everyday fit.";
export const metadata = pageMetadata(title, description, "/guides/");
export default function GuidesPage() {
  return (
    <div className="shell page-content">
      <PageIntro title={title} description={description} />
      <div className="card-grid two">
        {catalog.articles().map((article) => (
          <GuideCard
            key={article.id}
            article={article}
            category={catalog
              .categories()
              .find(({ id }) => id === article.categoryId)}
          />
        ))}
      </div>
    </div>
  );
}
