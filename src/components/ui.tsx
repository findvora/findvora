import Link from "next/link";
import Image from "next/image";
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
}: {
  title: string;
  description: string;
  crumbs?: { name: string; href?: string }[];
}) {
  return (
    <div className="page-intro">
      <Breadcrumbs crumbs={crumbs ?? [{ name: title }]} />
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
  return (
    <article className="card product-card">
      <span className="category-icon">
        <CategoryIcon icon={category?.icon ?? ""} />
      </span>
      {product.editorialStatus === "demo" && <span className="tag">Demo</span>}
      <h3>
        <StaticLink href={`/products/${product.slug}/`}>
          {product.name}
        </StaticLink>
      </h3>
      <p>{product.description}</p>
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
  return (
    <article className="card guide-card">
      <span className="category-icon">
        <CategoryIcon icon={category?.icon ?? ""} />
      </span>
      <p className="eyebrow">{category?.name ?? "Shopping guide"}</p>
      <h3>
        <Link href={`/guides/${article.slug}/`}>{article.title}</Link>
      </h3>
      <p>{article.excerpt}</p>
      <Link className="text-link" href={`/guides/${article.slug}/`}>
        Read the guide
      </Link>
    </article>
  );
}
