import Link from "next/link";
import type { Metadata } from "next";
import { catalog } from "@/repositories/catalog";
import { locale, siteUrl } from "@/config/site";
import { SearchForm, Wordmark } from "@/components/ui";
import { Disclosure } from "@/components/disclosure";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Findvora", template: "%s | Findvora" },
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
          <div className="shell header-main">
            <Wordmark />
            <SearchForm id="header-search" />
          </div>
          <div className="header-nav">
            <nav className="shell nav-row" aria-label="Main navigation">
              {navigation.map(([name, href]) => (
                <Link key={href} href={href}>
                  {name}
                </Link>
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
                <p>Discover more. Shop smarter.</p>
              </div>
              <nav aria-label="Explore Findvora">
                <h2>Explore</h2>
                {navigation.map(([name, href]) => (
                  <Link key={href} href={href}>
                    {name}
                  </Link>
                ))}
              </nav>
              <nav aria-label="Findvora company">
                <h2>Findvora</h2>
                {company.map(([name, href]) => (
                  <Link key={href} href={href}>
                    {name}
                  </Link>
                ))}
              </nav>
              <nav aria-label="Popular categories">
                <h2>Categories</h2>
                {catalog
                  .categories()
                  .slice(0, 4)
                  .map((category) => (
                    <Link
                      key={category.id}
                      href={`/categories/${category.slug}/`}
                    >
                      {category.name}
                    </Link>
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
