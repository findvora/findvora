import {
  EditorialScene,
  approvedSceneImages,
  guideScenes,
} from "@/components/editorial-scene";
import { notFound } from "next/navigation";
import { PageEvent } from "@/components/analytics";
import { PageIntro, ProductCard, StaticLink } from "@/components/ui";
import { indexable, siteUrl } from "@/config/site";
import { metadata, safeJsonLd } from "@/lib/seo";
import { catalog } from "@/repositories/catalog";
import { organizationLandings } from "@/data/organization";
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
  const scene = guideScenes[article.slug];
  return metadata(
    article.seoMetadata.title,
    article.seoMetadata.description,
    `/guides/${article.slug}/`,
    Object.hasOwn(organizationLandings, article.categoryId),
    scene ? approvedSceneImages[scene] : undefined,
  );
}
export default async function GuidePage({ params }: Props) {
  const article = await getArticle(params);
  const scene = guideScenes[article.slug];
  const image = scene ? approvedSceneImages[scene] : undefined;
  const related = catalog
    .products()
    .filter(({ asin }) => asin && article.relatedAsins?.includes(asin));
  return (
    <article className="shell page-content">
      <PageEvent name="guide_view" id={article.id} />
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
              ...(image ? { image: new URL(image.src, siteUrl).href } : {}),
              mainEntityOfPage: new URL(`/guides/${article.slug}/`, siteUrl)
                .href,
            }),
          }}
        />
      )}
      <PageIntro
        title={article.title}
        description={article.excerpt}
        path={`/guides/${article.slug}/`}
        crumbs={[
          { name: "Buying guides", href: "/guides/" },
          { name: article.title },
        ]}
      />
      {scene && (
        <div className="article-scene">
          <EditorialScene scene={scene} />
        </div>
      )}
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
        {Boolean(article.internalLinks?.length) && (
          <section>
            <h2>Keep planning</h2>
            <ul>
              {article.internalLinks?.map(({ label, path }) => (
                <li key={path}>
                  <StaticLink className="text-link" href={path}>
                    {label}
                  </StaticLink>
                </li>
              ))}
            </ul>
          </section>
        )}
        {Boolean(article.references?.length) && (
          <section>
            <h2>References</h2>
            <ul>
              {article.references?.map(({ label, url }) => (
                <li key={url}>
                  <a className="text-link" href={url}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      {related.length > 0 && (
        <section className="stack">
          <h2>Related products</h2>
          <div className="card-grid">
            {related.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
