import Image from "next/image";
import { indexable, siteUrl } from "@/config/site";
import { safeJsonLd } from "@/lib/seo";
import { MerchantLink } from "@/components/analytics";
import { EditorialScene, guideScenes } from "@/components/editorial-scene";
import {
  Laptop,
  Headphones,
  Armchair,
  Wifi,
  Sofa,
  Dumbbell,
  Car,
  Layers,
  Boxes,
  Search,
} from "lucide-react";
import type { Article, Category, ProductCardData } from "@/types/catalog";

const icons = {
  cpu: Laptop,
  headphones: Headphones,
  monitor: Armchair,
  wifi: Wifi,
  house: Sofa,
  dumbbell: Dumbbell,
  car: Car,
  sparkles: Layers,
};
export function CategoryIcon({ icon }: { icon: string }) {
  const Icon = icons[icon as keyof typeof icons] ?? Boxes;
  return <Icon aria-hidden="true" size={23} strokeWidth={1.7} />;
}
// Serve these routes as HTML documents on static hosting.
export function StaticLink(props: React.ComponentPropsWithoutRef<"a">) {
  return <a {...props} />;
}

export function Wordmark() {
  return (
    <StaticLink className="wordmark" href="/">
      <Image
        src="/brand/wordmark.webp"
        alt="Findvora"
        width={520}
        height={145}
      />
    </StaticLink>
  );
}
export function SearchForm({ id }: { id: string }) {
  return (
    <form
      action="/search/"
      className="search-form"
      role="search"
      aria-label={id === "hero-search" ? "Search from homepage" : "Site search"}
    >
      <label htmlFor={id} className="sr-only">
        Search products
      </label>
      <Search size={18} aria-hidden="true" />
      <input
        id={id}
        name="q"
        type="search"
        required
        maxLength={120}
        placeholder="Search products by name or description"
      />
      <button type="submit">Search</button>
    </form>
  );
}
export function Breadcrumbs({
  crumbs,
}: {
  crumbs: { name: string; href?: string }[];
}) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <StaticLink href="/">Home</StaticLink>
        </li>
        {crumbs.map(({ name, href }) => (
          <li key={name}>
            {href ? (
              <StaticLink href={href}>{name}</StaticLink>
            ) : (
              <span aria-current="page">{name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
export function PageIntro({
  title,
  description,
  crumbs,
  path,
}: {
  title: string;
  description: string;
  crumbs?: { name: string; href?: string }[];
  path?: string;
}) {
  const trail = crumbs ?? [{ name: title }];
  return (
    <div className="page-intro">
      <Breadcrumbs crumbs={trail} />
      {indexable && path && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd({
              "@type": "BreadcrumbList",
              itemListElement: [{ name: "Home", href: "/" }, ...trail].map(
                ({ name, href }, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name,
                  item: new URL(href ?? path, siteUrl).href,
                }),
              ),
            }),
          }}
        />
      )}
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
export function Empty({ children }: { children: React.ReactNode }) {
  return <div className="empty">{children}</div>;
}
export function CategoryCard({ category }: { category: Category }) {
  return (
    <StaticLink
      className="category-card"
      href={`/categories/${category.slug}/`}
    >
      <span className="category-icon">
        <CategoryIcon icon={category.icon} />
      </span>
      <strong>{category.name}</strong>
    </StaticLink>
  );
}
export function ProductCard({
  product,
  category,
}: {
  product: ProductCardData;
  category?: Category;
}) {
  const image = product.images[0];
  const dimensions = Object.entries(product.specifications).filter(([name]) =>
    /^(dimensions|width|height|depth)$/i.test(name),
  );
  return (
    <article className="card product-card">
      {image ? (
        <Image
          className="catalog-card-image"
          src={image.src}
          alt={image.alt}
          width={400}
          height={240}
          sizes="(max-width: 700px) 90vw, 360px"
        />
      ) : (
        <span className="product-media-placeholder">
          <CategoryIcon icon={category?.icon ?? ""} />
        </span>
      )}
      {product.editorialStatus === "demo" && <span className="tag">Demo</span>}
      <h3>
        <StaticLink href={`/products/${product.slug}/`}>
          {product.name}
        </StaticLink>
      </h3>
      <p className="guide-label">{product.brand}</p>
      <p>{product.description}</p>
      {dimensions.length > 0 && (
        <dl>
          {dimensions.map(([name, value]) => (
            <div key={name}>
              <dt className="font-bold">{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {product.useCases?.[0] && (
        <p>
          <strong>Use case</strong> · {product.useCases[0]}
        </p>
      )}
      {product.pros[0] && (
        <p>
          <strong>Benefit</strong> · {product.pros[0]}
        </p>
      )}
      {product.cons[0] && (
        <p>
          <strong>Consideration</strong> · {product.cons[0]}
        </p>
      )}
      {product.cta && (
        <div className="stack">
          {product.cta.sponsored && (
            <p className="disclosure">
              Findvora may earn a commission from qualifying purchases.
            </p>
          )}
          <div>
            <MerchantLink
              {...product.cta}
              productId={product.id}
              asin={product.asin}
              category={product.categoryId}
              placement="product_card"
            />
          </div>
        </div>
      )}
      <StaticLink
        className="text-link"
        href={`/compare/?products=${encodeURIComponent(product.slug)}`}
      >
        Add to comparison
      </StaticLink>
    </article>
  );
}
export function GuideCard({
  article,
  category,
}: {
  article: Article;
  category?: Category;
}) {
  const words = [article.excerpt, ...article.content.map(({ body }) => body)]
    .join(" ")
    .trim()
    .split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(words / 200));
  const scene = guideScenes[article.slug];
  return (
    <article className="card guide-card">
      {scene ? (
        <EditorialScene scene={scene} />
      ) : (
        <span className="category-icon">
          <CategoryIcon icon={category?.icon ?? ""} />
        </span>
      )}
      <p className="guide-label">
        {category?.name ?? "Shopping guide"} · {readingTime} min read
      </p>
      <h3>
        <StaticLink href={`/guides/${article.slug}/`}>
          {article.title}
        </StaticLink>
      </h3>
      <p>{article.excerpt}</p>
      <StaticLink className="text-link" href={`/guides/${article.slug}/`}>
        Read the guide
      </StaticLink>
    </article>
  );
}
