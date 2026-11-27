import { notFound } from "next/navigation";
import { CatalogClient } from "@/components/catalog-client";
import { PageEvent } from "@/components/analytics";
import { GuideCard, PageIntro } from "@/components/ui";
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
    catalogView.categoryHasContent(category.id),
  );
}
export default async function CategoryPage({ params }: Props) {
  const category = await getCategory(params);
  const guides = catalog
    .articles()
    .filter(({ categoryId }) => categoryId === category.id);
  return (
    <div className="shell page-content">
      <PageEvent name="category_view" id={category.id} />
      <PageIntro
        title={category.name}
        description={category.description}
        crumbs={[
          { name: "Categories", href: "/categories/" },
          { name: category.name },
        ]}
      />
      <CatalogClient
        categoryId={category.id}
        products={catalogView.products(category.id)}
        categories={catalog.categories()}
        merchants={catalogView.merchants()}
      />
      {guides.length > 0 && (
        <section>
          <div className="section-heading">
            <h2>Buying guides</h2>
          </div>
          <div className="card-grid">
            {guides.map((article) => (
              <GuideCard
                key={article.id}
                article={article}
                category={category}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
