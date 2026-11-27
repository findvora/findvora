import { notFound } from "next/navigation";
import { CatalogClient } from "@/components/catalog-client";
import { PageEvent } from "@/components/analytics";
import { CatalogEmpty } from "@/components/catalog-empty";
import { GuideCard, PageIntro, StaticLink } from "@/components/ui";
import { EditorialScene } from "@/components/editorial-scene";
import { fitCalculatorPath, organizationLandings } from "@/data/organization";
import { metadata } from "@/lib/seo";
import { catalog, catalogView } from "@/repositories/catalog";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return catalog.categories().map(({ slug }) => ({ slug }));
}
async function getCategory(params: Props["params"]) {
  const { slug } = await params;
  return catalog.categories().find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const category = await getCategory(params);
  return metadata(
    category.name,
    category.description,
    `/categories/${category.slug}/`,
    Object.hasOwn(organizationLandings, category.id) &&
      catalogView.categoryHasContent(category.id),
  );
}
export default async function CategoryPage({ params }: Props) {
  const category = await getCategory(params);
  const guides = catalogView
    .editorialGuides()
    .filter((article) => article.categoryId === category.id);
  const products = catalogView.products(category.id);
  const landing = organizationLandings[category.id];
  return (
    <div className="shell page-content">
      <PageEvent name="category_view" id={category.id} />
      <PageIntro
        title={category.name}
        description={category.description}
        path={
          catalogView.categoryHasContent(category.id)
            ? `/categories/${category.slug}/`
            : undefined
        }
        crumbs={[
          { name: "Categories", href: "/categories/" },
          { name: category.name },
        ]}
      />
      {landing ? (
        <>
          <section className="category-editorial">
            <div className="stack">
              <h2>{landing.title}</h2>
              {landing.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="editorial-actions">
                <StaticLink className="button" href={fitCalculatorPath}>
                  Check Cabinet Fit
                </StaticLink>
                <StaticLink className="text-link" href={landing.next.path}>
                  {landing.next.label}
                </StaticLink>
              </div>
            </div>
            <EditorialScene
              scene={
                category.id === "kitchen-solutions" ? "kitchen" : "organization"
              }
            />
          </section>
          <section className="stack">
            <h2>Plan by Storage Need</h2>
            <div className="editorial-grid">
              {landing.subcategories.map(({ id, name, description }) => (
                <article className="card" id={id} key={id}>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <StaticLink className="text-link" href={fitCalculatorPath}>
                    Check your measurements
                  </StaticLink>
                </article>
              ))}
            </div>
          </section>
        </>
      ) : null}
      {products.length > 0 ? (
        <section className="stack">
          <h2>Products</h2>
          <CatalogClient
            categoryId={category.id}
            products={products}
            categories={catalog.categories()}
            merchants={catalogView.merchants()}
          />
        </section>
      ) : !landing && guides.length === 0 ? (
        <CatalogEmpty />
      ) : null}
      {guides.length > 0 ? (
        <section className="stack">
          <h2>Buying Guides</h2>
          <div className="editorial-grid">
            {guides.map((article) => (
              <GuideCard
                key={article.id}
                article={article}
                category={category}
              />
            ))}
          </div>
        </section>
      ) : landing ? (
        <div>
          <StaticLink className="text-link" href="/guides/">
            Browse Published Buying Guides
          </StaticLink>
        </div>
      ) : null}
    </div>
  );
}
