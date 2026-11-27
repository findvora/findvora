import Image from "next/image";
import { notFound } from "next/navigation";
import { MerchantLink, PageEvent } from "@/components/analytics";
import { Disclosure } from "@/components/disclosure";
import { Empty, PageIntro, ProductCard, StaticLink } from "@/components/ui";
import { commercialOffers } from "@/features/offers";
import { indexable, siteUrl } from "@/config/site";
import { metadata, safeJsonLd } from "@/lib/seo";
import { catalog } from "@/repositories/catalog";
type Props = { params: Promise<{ slug: string }> };
const emptyCatalogSlug = "catalog-unavailable";
export function generateStaticParams() {
  const products = catalog.products();
  return products.length
    ? products.map(({ slug }) => ({ slug }))
    : [{ slug: emptyCatalogSlug }];
}
async function getProduct(params: Props["params"]) {
  const { slug } = await params;
  return catalog.products().find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  if ((await params).slug === emptyCatalogSlug) {
    return metadata(
      "Product unavailable",
      "There are no published products yet.",
      "/products/",
      false,
    );
  }
  const product = await getProduct(params);
  return metadata(
    product.name,
    product.description,
    `/products/${product.slug}/`,
    product.editorialStatus === "published",
  );
}
export default async function ProductPage({ params }: Props) {
  if ((await params).slug === emptyCatalogSlug) notFound();
  const product = await getProduct(params);
  const offers = commercialOffers(product, catalog.merchants());
  const category = catalog
    .categories()
    .find(({ id }) => id === product.categoryId);
  const related = catalog
    .products()
    .filter(
      (p) =>
        p.categoryId === product.categoryId &&
        p.id !== product.id &&
        p.editorialStatus === product.editorialStatus,
    )
    .slice(0, 3);
  return (
    <div className="shell page-content">
      <PageEvent name="product_view" id={product.id} />
      <PageIntro
        title={product.name}
        description={product.description}
        crumbs={[
          { name: "Products", href: "/products/" },
          ...(category
            ? [{ name: category.name, href: `/categories/${category.slug}/` }]
            : []),
          { name: product.name },
        ]}
        path={`/products/${product.slug}/`}
      />
      {product.editorialStatus === "demo" && (
        <p className="tag">Demo product · For development preview</p>
      )}
      {indexable && product.editorialStatus === "published" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd({
              "@type": "Product",
              name: product.name,
              description: product.description,
              brand: { "@type": "Brand", name: product.brand },
              image: product.images.map(
                ({ src }) => new URL(src, siteUrl).href,
              ),
              url: new URL(`/products/${product.slug}/`, siteUrl).href,
            }),
          }}
        />
      )}
      {product.images.length > 0 && (
        <div className="card-grid">
          {product.images.map(({ src, alt }) => (
            <Image
              className="h-auto w-full object-contain"
              key={src}
              src={src}
              alt={alt}
              width={800}
              height={600}
              sizes="(min-width: 880px) 33vw, 100vw"
            />
          ))}
        </div>
      )}
      <section className="stack">
        <h2>Specifications</h2>
        <dl className="card">
          <div>
            <dt className="font-bold">Brand</dt>
            <dd>{product.brand}</dd>
          </div>
          {Object.entries(product.specifications).map(([label, value]) => (
            <div key={label}>
              <dt className="font-bold">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
          {product.asin && (
            <div>
              <dt className="font-bold">ASIN</dt>
              <dd>{product.asin}</dd>
            </div>
          )}
          {product.subcategory && (
            <div>
              <dt className="font-bold">Category</dt>
              <dd>{product.subcategory}</dd>
            </div>
          )}
        </dl>
      </section>
      {(product.pros.length > 0 || product.cons.length > 0) && (
        <div className="card-grid two prose-copy">
          {[
            { title: "Advantages", values: product.pros },
            { title: "Trade-offs", values: product.cons },
          ].map(({ title, values }) => (
            <section className="card" key={title}>
              <h2>{title}</h2>
              {values.length > 0 ? (
                <ul>
                  {values.map((value) => (
                    <li key={value}>{value}</li>
                  ))}
                </ul>
              ) : (
                <p>No editorial notes available.</p>
              )}
            </section>
          ))}
        </div>
      )}
      {Boolean(product.useCases?.length) && (
        <section className="prose-copy">
          <h2>Use cases</h2>
          <ul>
            {product.useCases?.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}
      <section className="stack">
        <h2>Where to buy</h2>
        {offers.some(({ sponsored }) => sponsored) && <Disclosure />}
        {offers.length ? (
          <div className="card-grid">
            {offers.map(({ offer, merchant, href, sponsored }) => (
              <div key={offer.id}>
                <MerchantLink
                  href={href}
                  name={merchant.name}
                  sponsored={sponsored}
                  productId={product.id}
                  merchantId={merchant.id}
                  asin={product.asin}
                  category={product.categoryId}
                />
              </div>
            ))}
          </div>
        ) : (
          <Empty>No marketplace links are available for this product.</Empty>
        )}
      </section>
      <StaticLink
        className="text-link"
        href={`/compare/?products=${encodeURIComponent(product.slug)}`}
      >
        Add to comparison
      </StaticLink>
      {related.length > 0 && (
        <section className="stack">
          <h2>Related products</h2>
          <div className="card-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} category={category} />
            ))}
          </div>
        </section>
      )}
      {["home-organization", "kitchen-solutions"].includes(
        product.categoryId,
      ) && (
        <StaticLink
          className="text-link"
          href="/tools/cabinet-organizer-fit-calculator/"
        >
          Check your cabinet measurements
        </StaticLink>
      )}
    </div>
  );
}
