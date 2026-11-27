import type { Metadata } from "next";
import { catalogView } from "@/repositories/catalog";
import { locale, siteUrl } from "@/config/site";
import { SearchForm, StaticLink, Wordmark } from "@/components/ui";
import { Disclosure } from "@/components/disclosure";
import { AnalyticsConsent } from "@/components/analytics-consent";
import { MainNav } from "@/components/main-nav";
import "./globals.css";
import "./home.css";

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
  ...(catalogView.hasVerifiedDeals() ? [["Deals", "/deals/"]] : []),
  ["Buying Guides", "/guides/"],
  ["Tools", "/tools/"],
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
          </div>
          <div className="header-nav">
            <MainNav />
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
                  Practical storage ideas, buying guides, and tools for a more
                  organized home.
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
                {catalogView.commercialCategories().map((category) => (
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
            <AnalyticsConsent />
          </div>
        </footer>
      </body>
    </html>
  );
}
