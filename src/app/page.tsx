import {
  EditorialScene,
  approvedSceneImages,
  type Scene,
} from "@/components/editorial-scene";
import { GuideCard, ProductCard, StaticLink } from "@/components/ui";
import { metadata as pageMetadata, safeJsonLd } from "@/lib/seo";
import { indexable, siteUrl } from "@/config/site";
import { catalog, catalogView } from "@/repositories/catalog";
import { fitCalculatorPath } from "@/data/organization";

export const metadata = pageMetadata(
  "Home Organization & Small-Space Storage",
  "Discover practical home storage, small-kitchen organization, buying guides, and a free cabinet fit calculator.",
  "/",
  true,
  approvedSceneImages.home,
);

const topics: {
  id: string;
  title: string;
  description: string;
  href: string;
  scene: Scene;
  action: string;
}[] = [
  {
    id: "under-sink",
    title: "Under-Sink Storage",
    description:
      "Make room for everyday supplies while keeping pipes, shutoff valves, and hinges accessible.",
    href: "/categories/home-organization/#under-sink-organization",
    scene: "under-sink",
    action: "Explore Under-Sink Storage",
  },
  {
    id: "kitchen",
    title: "Kitchen Organization",
    description:
      "Find a place for pantry staples, cookware, and lids so they’re easier to reach when you need them.",
    href: "/categories/kitchen-solutions/",
    scene: "kitchen",
    action: "Explore Kitchen Solutions",
  },
  {
    id: "small-space",
    title: "Small Space Living",
    description:
      "Use the space you have more thoughtfully, starting with the items you reach for every day.",
    href: "/categories/home-organization/#small-space-living",
    scene: "small-space",
    action: "Explore Small-Space Ideas",
  },
];
export default function Home() {
  const categories = catalog.categories();
  const picks = catalogView
    .products()
    .filter(
      (product) => product.featured && product.editorialStatus === "published",
    )
    .slice(0, 4);
  const guides = catalogView.editorialGuides();
  return (
    <div className="shell home">
      {indexable && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd({
              "@type": "WebSite",
              name: "Findvora",
              url: siteUrl,
              publisher: {
                "@type": "Organization",
                name: "Findvora",
                url: siteUrl,
                logo: new URL("/brand/logo.png", siteUrl).href,
              },
            }),
          }}
        />
      )}
      <section className="storage-hero" aria-labelledby="home-title">
        <div className="storage-hero-copy">
          <p className="eyebrow">Home organization for everyday living</p>
          <h1 id="home-title">A more organized home starts here.</h1>
          <p>
            Discover practical storage solutions, helpful buying guides, and
            smarter ways to make the most of your space.
          </p>
          <div className="editorial-actions">
            <StaticLink
              className="button"
              href="/categories/home-organization/"
            >
              Explore Storage Solutions
            </StaticLink>
            <StaticLink
              className="button secondary-button"
              href={fitCalculatorPath}
            >
              Check Your Cabinet Fit
            </StaticLink>
          </div>
        </div>
        <EditorialScene scene="home" priority />
      </section>
      <section className="needs-index stack">
        <h2>Shop by Your Needs</h2>
        <nav aria-label="Storage needs">
          {topics.map(({ id, title }) => (
            <a href={`#${id}`} key={id}>
              {title}
            </a>
          ))}
        </nav>
      </section>
      <div className="home-topics">
        {topics.map(({ id, title, description, href, scene, action }) => (
          <section className="editorial-topic" key={id} id={id}>
            <EditorialScene scene={scene} />
            <div className="stack">
              <h2>{title}</h2>
              <p>{description}</p>
              <StaticLink className="text-link" href={href}>
                {action}
              </StaticLink>
            </div>
          </section>
        ))}
      </div>
      {picks.length > 0 && (
        <section className="stack">
          <div className="section-heading">
            <h2>Featured Products</h2>
            <StaticLink className="text-link" href="/products/">
              View Products
            </StaticLink>
          </div>
          <div className="editorial-grid">
            {picks.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                category={categories.find(
                  ({ id }) => id === product.categoryId,
                )}
              />
            ))}
          </div>
        </section>
      )}
      <section className="editorial-band">
        <div>
          <h2>Cabinet Organizer Fit Calculator</h2>
          <p>
            Compare cabinet and organizer dimensions, including the extra space
            you need to slide or lift an organizer out.
          </p>
        </div>
        <StaticLink className="button" href={fitCalculatorPath}>
          Open Calculator
        </StaticLink>
      </section>
      {guides.length > 0 && (
        <section className="stack">
          <div className="section-heading">
            <h2>Buying Guides</h2>
            <StaticLink className="text-link" href="/guides/">
              View All Guides
            </StaticLink>
          </div>
          <div className="editorial-grid">
            {guides.slice(0, 3).map((article) => (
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
      )}
    </div>
  );
}
