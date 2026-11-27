# Technical SEO

The canonical origin is `https://shopfindvora.com`. Production enables indexing with that `NEXT_PUBLIC_SITE_URL` or when Workers Builds identifies an authorized build from `main` and the variable is unset or blank. Ordinary local and preview builds omit indexable URLs and disallow crawling. Search, empty catalog/compare, volatile deals, legacy category and guide routes, incomplete guides, and unpublished products remain outside the sitemap. Legacy guide URLs remain accessible and carry noindex.

Next.js renders Open Graph and Twitter metadata with Findvora-owned art. The homepage includes WebSite and publisher Organization data. Eligible category, guide, product and calculator routes include breadcrumb data. Guide routes use Article and the guide listing uses ItemList. Product schema contains only approved identity and editorial content. Prices, inventory, purchase offers and ratings are omitted from structured data.

## Editorial publication

The owner-approved under-sink, plumbing, and apartment kitchen guides are included in the local release candidate. The remaining seven plans are briefs. For future publication, review accuracy, claims, alt text, links, and related product eligibility before setting `published`. Related products appear only when their records are public.

The category landings and the three approved guides link to the cabinet calculator. Local validation keeps robots and page metadata closed to indexing. Enable the production canonical environment value only for the authorized Cloudflare release, then check the public sitemap and canonical URLs.
