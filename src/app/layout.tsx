import type { Metadata } from "next";
import { House, Scale } from "lucide-react";
import { catalog } from "@/repositories/catalog";
import { locale, siteUrl } from "@/config/site";
import {
  CategoryIcon,
  SearchForm,
  StaticLink,
  Wordmark,
} from "@/components/ui";
import { Disclosure } from "@/components/disclosure";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Findvora", template: "%s | Findvora" },
  icons: {
    icon: { url: "/brand/favicon.png", type: "image/png", sizes: "64x64" },
  },
};
const navigation = [
  ["Products", "/products/"],
  ["Categories", "/categories/"],
  ["Deals", "/deals/"],
  ["Buying Guides", "/guides/"],
  ["Compare", "/compare/"],
];
const company = [
  ["About", "/about/"],
  ["Contact", "/contact/"],
  ["Privacy Policy", "/privacy-policy/"],
  ["Terms of Use", "/terms/"],
  ["Affiliate Disclosure", "/affiliate-disclosure/"],
];
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={locale}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <div className="brand-strip">Discover more. Shop smarter.</div>
          <div className="shell header-main">
            <Wordmark />
            <SearchForm id="header-search" />
            <StaticLink className="header-compare" href="/compare/">
              <Scale size={19} aria-hidden="true" /> Compare
            </StaticLink>
          </div>
          <div className="header-nav">
            <nav className="shell nav-row" aria-label="Shop by category">
              <StaticLink className="nav-home" href="/">
                <House size={18} aria-hidden="true" /> Home
              </StaticLink>
              {catalog.categories().map((category) => (
                <StaticLink
                  key={category.id}
                  href={`/categories/${category.slug}/`}
                >
                  <CategoryIcon icon={category.icon} />
                  {category.name}
                </StaticLink>
              ))}
            </nav>
          </div>
        </header>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer">
          <div className="shell">
            <div className="footer-grid">
              <div>
                <Wordmark />
                <p className="footer-slogan">Discover more. Shop smarter.</p>
                <p>
                  Product recommendations, buying guides, and comparisons to
                  help you shop with confidence.
                </p>
              </div>
              <nav aria-label="Explore Findvora">
                <h2>Explore</h2>
                {navigation.map(([name, href]) => (
                  <StaticLink key={href} href={href}>
                    {name}
                  </StaticLink>
                ))}
              </nav>
              <nav aria-label="Findvora company">
                <h2>Findvora</h2>
                {company.map(([name, href]) => (
                  <StaticLink key={href} href={href}>
                    {name}
                  </StaticLink>
                ))}
              </nav>
              <nav aria-label="Popular categories">
                <h2>Categories</h2>
                {catalog
                  .categories()
                  .slice(0, 4)
                  .map((category) => (
                    <StaticLink
                      key={category.id}
                      href={`/categories/${category.slug}/`}
                    >
                      {category.name}
                    </StaticLink>
                  ))}
              </nav>
            </div>
            <Disclosure />
          </div>
        </footer>
      </body>
    </html>
  );
}
