import { notFound } from "next/navigation";
import { PageEvent } from "@/components/analytics";
import { PageIntro } from "@/components/ui";
import { indexable, siteUrl } from "@/config/site";
import { metadata, safeJsonLd } from "@/lib/seo";
import { catalog } from "@/repositories/catalog";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return catalog.articles().map(({ slug }) => ({ slug }));
}
async function getArticle(params: Props["params"]) {
  const { slug } = await params;
  return catalog.articles().find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const article = await getArticle(params);
  return metadata(
    article.seoMetadata.title,
    article.seoMetadata.description,
    `/guides/${article.slug}/`,
  );
}
export default async function GuidePage({ params }: Props) {
  const article = await getArticle(params);
  return (
    <article className="shell page-content">
      <PageEvent name="article_view" id={article.id} />
      {indexable && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd({
              "@type": "Article",
              headline: article.title,
              description: article.excerpt,
              datePublished: article.publishedAt,
              dateModified: article.updatedAt,
              author: { "@type": "Organization", name: article.author },
              mainEntityOfPage: new URL(`/guides/${article.slug}/`, siteUrl)
                .href,
            }),
          }}
        />
      )}
      <PageIntro
        title={article.title}
        description={article.excerpt}
        crumbs={[
          { name: "Buying guides", href: "/guides/" },
          { name: article.title },
        ]}
      />
      <div className="prose-copy">
        <p>
          By {article.author} ·{" "}
          <time dateTime={article.publishedAt}>
            {new Date(article.publishedAt).toLocaleDateString("en-US", {
              dateStyle: "long",
              timeZone: "UTC",
            })}
          </time>
        </p>
        {article.content.map(({ heading, body }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
