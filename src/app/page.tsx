import Link from "next/link";
import { BookOpen, Check, ListChecks, ShieldCheck } from "lucide-react";
import {
  CategoryCard,
  Empty,
  GuideCard,
  ProductCard,
  SearchForm,
} from "@/components/ui";
import { Disclosure } from "@/components/disclosure";
import { metadata as pageMetadata, safeJsonLd } from "@/lib/seo";
import { indexable, siteUrl } from "@/config/site";
import { catalog } from "@/repositories/catalog";

export const metadata = pageMetadata(
  "Discover more. Shop smarter.",
  "Explore buying guides, product comparisons, and editorial recommendations for US shoppers.",
  "/",
);

export default function Home() {
  const categories = catalog.categories();
  const products = catalog.products();
  const articles = catalog.articles();
  return (
    <>
      {indexable && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd({
              "@type": "WebSite",
              name: "Findvora",
              url: siteUrl,
            }),
          }}
        />
      )}
      <section className="hero">
        <div className="shell hero-inner">
          <div>
            <p className="eyebrow">Product discovery &amp; buying guides</p>
            <h1>
              Discover more.
              <br />
              <em>Shop smarter.</em>
            </h1>
            <p className="hero-copy">
              Find the right fit for how you live and work. Explore practical
              buying guides, compare features, and see what’s worth checking
              before you buy.
            </p>
            <SearchForm id="hero-search" />
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="visual-grid" />
            <div className="visual-panel">
              <BookOpen size={28} />
              <span className="visual-line wide" />
              <span className="visual-line short" />
              <div className="visual-item">
                <Check size={17} />
                <span>Find your fit</span>
              </div>
              <div className="visual-item">
                <Check size={17} />
                <span>Compare features</span>
              </div>
              <div className="visual-item">
                <Check size={17} />
                <span>Check the details</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="shell home-sections">
        <section>
          <div className="section-heading">
            <h2>Shop by category</h2>
            <Link className="text-link" href="/categories/">
              All categories
            </Link>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>
        <section>
          <div className="section-heading">
            <h2>Recommended buying guides</h2>
            <Link className="text-link" href="/guides/">
              All buying guides
            </Link>
          </div>
          <div className="card-grid two">
            {articles.map((article) => (
              <GuideCard
                key={article.id}
                article={article}
                category={categories.find(
                  ({ id }) => id === article.categoryId,
                )}
              />
            ))}
          </div>
        </section>
        <section>
          <div className="section-heading">
            <h2>Featured products</h2>
            <Link className="text-link" href="/products/">
              Browse catalog
            </Link>
          </div>
          {products.length ? (
            <div className="card-grid">
              {products.slice(0, 3).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  category={categories.find(
                    ({ id }) => id === product.categoryId,
                  )}
                />
              ))}
            </div>
          ) : (
            <Empty>
              There are no published product picks yet. Explore the buying
              guides while we build the catalog.
            </Empty>
          )}
        </section>
        <section className="feature-band">
          <ListChecks size={34} aria-hidden="true" />
          <div>
            <h2>Compare side by side</h2>
            <p>
              See the differences in specifications, advantages, and trade-offs
              before making a shortlist.
            </p>
          </div>
          <Link className="button" href="/compare/">
            Compare products
          </Link>
        </section>
        <section className="feature-band editorial">
          <ShieldCheck size={32} aria-hidden="true" />
          <div>
            <h2>How we evaluate products</h2>
            <p>
              We look at specifications, compatibility, and trade-offs. When
              options are based on research, we describe them as such.
            </p>
          </div>
          <Link className="text-link" href="/about/">
            Our editorial approach
          </Link>
        </section>
        <Disclosure />
      </div>
    </>
  );
}
