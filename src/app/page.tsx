import Image from "next/image";
import { BookOpen, ShieldCheck, Target, Zap } from "lucide-react";
import { CategoryCard, ProductCard, StaticLink } from "@/components/ui";
import { metadata as pageMetadata, safeJsonLd } from "@/lib/seo";
import { indexable, siteUrl } from "@/config/site";
import { catalog } from "@/repositories/catalog";
import "./home.css";

export const metadata = pageMetadata(
  "Discover more. Shop smarter.",
  "Explore buying guides, product comparisons, and editorial recommendations for US shoppers.",
  "/",
);

const buyingIdeas = [
  {
    name: "Wireless headphones",
    description:
      "Explore audio options for work, travel, and everyday listening.",
    photo: "headphones",
    href: "/categories/electronics/",
  },
  {
    name: "Smartwatches",
    description: "Start with the features that matter to your daily routine.",
    photo: "watch",
    href: "/categories/technology/",
  },
  {
    name: "Mechanical keyboards",
    description: "Compare layouts and connectivity for your desk.",
    photo: "keyboard",
    href: "/guides/choose-a-keyboard/",
  },
  {
    name: "Smart security cameras",
    description: "Explore connected devices for your home.",
    photo: "camera",
    href: "/categories/smart-home/",
  },
];

export default function Home() {
  const categories = catalog.categories();
  const products = catalog.products();
  const articles = catalog.articles();
  return (
    <div className="home shell">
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
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-art">
          <Image
            src="/brand/hero.webp"
            alt=""
            fill
            sizes="(max-width: 700px) 100vw, 60vw"
            preload
          />
        </div>
        <div className="home-hero-copy">
          <p className="eyebrow">Smart finds for everyday life</p>
          <h1 id="home-title">
            Discover more.
            <br />
            Shop <em>smarter.</em>
          </h1>
          <p>
            Product recommendations, buying guides, and comparisons to help you
            choose with confidence.
          </p>
          <div className="home-actions">
            <StaticLink className="button" href="/products/">
              Explore Products
            </StaticLink>
            <StaticLink className="button button-outline" href="/guides/">
              <BookOpen size={17} aria-hidden="true" /> Browse Guides
            </StaticLink>
          </div>
        </div>
      </section>

      <section className="home-categories" aria-labelledby="home-categories">
        <div className="section-heading">
          <h2 id="home-categories">Explore by Category</h2>
          <StaticLink className="text-link" href="/categories/">
            View All Categories
          </StaticLink>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      <section aria-labelledby="home-picks">
        <div className="section-heading">
          <div>
            <h2 id="home-picks">
              {products.length ? "Featured Picks" : "Featured Shopping Topics"}
            </h2>
            <p>
              {products.length
                ? "A selection from the Findvora catalog."
                : "Start with a category or buying guide."}
            </p>
          </div>
          <StaticLink className="text-link" href="/products/">
            View All Products
          </StaticLink>
        </div>
        {products.length ? (
          <div className="home-pick-grid">
            {products.slice(0, 4).map((product) => (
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
          <div className="home-pick-grid">
            {buyingIdeas.map(({ name, description, photo, href }) => (
              <article className="topic-card" key={name}>
                <div className="topic-photo">
                  <Image
                    src={`/brand/pick-${photo}.webp`}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>
                <div className="topic-copy">
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <StaticLink
                    href={href}
                    className="topic-link"
                    aria-label={`Explore ${name}`}
                  >
                    Explore Topic
                  </StaticLink>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="home-promos">
        <section
          className="home-promo promo-guides"
          aria-labelledby="promo-guides"
        >
          <Image
            src="/brand/guides.webp"
            alt=""
            fill
            sizes="(max-width: 700px) 100vw, 30vw"
          />
          <div>
            <p className="eyebrow">Buying guides</p>
            <h2 id="promo-guides">
              Make better
              <br />
              buying decisions
            </h2>
            <p>Know what to look for before you buy.</p>
            <StaticLink className="button" href="/guides/">
              Browse Guides
            </StaticLink>
          </div>
        </section>
        <section
          className="home-promo promo-compare"
          aria-labelledby="promo-compare"
        >
          <div className="comparison-art" aria-hidden="true">
            <Image
              src="/brand/compare.webp"
              alt=""
              fill
              sizes="(max-width: 700px) 60vw, 28vw"
            />
            <span>VS</span>
          </div>
          <div>
            <p className="eyebrow">Product comparisons</p>
            <h2 id="promo-compare">
              Compare before
              <br />
              you buy
            </h2>
            <p>See key features and trade-offs side by side.</p>
            <StaticLink className="button" href="/compare/">
              Start Comparing
            </StaticLink>
          </div>
        </section>
      </div>

      <section className="home-why" aria-labelledby="home-why">
        <h2 id="home-why">Why Findvora?</h2>
        <StaticLink href="/about/">
          <Target aria-hidden="true" />
          <span>
            <strong>Curated recommendations</strong>
            <small>See our editorial approach.</small>
          </span>
        </StaticLink>
        <StaticLink href="/affiliate-disclosure/">
          <ShieldCheck aria-hidden="true" />
          <span>
            <strong>Helpful and transparent</strong>
            <small>See how affiliate links work.</small>
          </span>
        </StaticLink>
        <StaticLink href="/guides/">
          <Zap aria-hidden="true" />
          <span>
            <strong>Save time</strong>
            <small>Start with a practical buying guide.</small>
          </span>
        </StaticLink>
      </section>
      <nav className="home-reading" aria-label="Recommended reading">
        <strong>Recommended guides</strong>
        {articles.map(({ slug, title }) => (
          <StaticLink key={slug} href={`/guides/${slug}/`}>
            {title}
          </StaticLink>
        ))}
      </nav>
    </div>
  );
}
