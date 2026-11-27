import { GuideCard, PageIntro, StaticLink } from "@/components/ui";
import { metadata as pageMetadata, safeJsonLd } from "@/lib/seo";
import { indexable, siteUrl } from "@/config/site";
import { catalog, catalogView } from "@/repositories/catalog";
const title = "Buying Guides";
const description =
  "Practical buying guides for making better use of your space and checking fit before you buy.";
export const metadata = pageMetadata(title, description, "/guides/");
export default function GuidesPage() {
  const guides = catalogView.editorialGuides();
  return (
    <div className="shell page-content">
      <PageIntro title={title} description={description} path="/guides/" />
      {indexable && guides.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd({
              "@type": "ItemList",
              itemListElement: guides.map((article, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: article.title,
                url: new URL(`/guides/${article.slug}/`, siteUrl).href,
              })),
            }),
          }}
        />
      )}
      <StaticLink
        className="text-link"
        href="/tools/cabinet-organizer-fit-calculator/"
      >
        Planning cabinet storage? Check your measurements.
      </StaticLink>
      {guides.length > 0 ? (
        <section className="stack">
          <h2>Published Guides</h2>
          <div className="editorial-grid">
            {guides.map((article) => (
              <GuideCard
                key={article.id}
                article={article}
                category={catalog
                  .categories()
                  .find(({ id }) => id === article.categoryId)}
              />
            ))}
          </div>
        </section>
      ) : (
        <section className="editorial-empty">
          <div>
            <h2>Start with a storage project</h2>
            <p>
              Explore practical ways to measure a cabinet, organize around
              pipes, and make more room in a small kitchen.
            </p>
            <div className="editorial-actions">
              <StaticLink
                href="/categories/home-organization/"
                className="text-link"
              >
                Home Organization
              </StaticLink>
              <StaticLink
                href="/categories/kitchen-solutions/"
                className="text-link"
              >
                Kitchen Solutions
              </StaticLink>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
