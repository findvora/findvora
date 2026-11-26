# Architecture

## Rendering and data

Next.js App Router exports HTML, route payloads, and assets into `out/`. Server components build pages and metadata. Product, category, and article slugs are enumerated during build. Interactive clients read URL query parameters, so search and comparisons work on basic static hosts. Filter state is shareable and supports browser history.

Zod schemas in `src/types/catalog.ts` define the product, offer, merchant, category, article, and affiliate-link contracts. The server-only catalog repository validates local records and controls their publication. `src/features` contains catalog filtering and merchant rules. Browser modules handle interaction and call a disabled analytics adapter.

## Database migration

Add a build-time loader for a PostgreSQL or Supabase snapshot and inject validated records under the existing read contract. If a future runtime needs live queries, implement asynchronous repository reads behind server-side routes, preserving the domain model and public projection. Keep editorial drafts, credentials, commissions, and audit data in private storage, with server-side access controls and stable IDs. Index public slugs and category and merchant references. A stale or failed import should fail the build or retain the last approved snapshot.

## Localization and media

The current locale and currency live in `src/config/site.ts`. A new market can introduce locale-aware routes, translated records, currency and merchant eligibility rules, canonical metadata, and alternate-language URLs. The static build uses approved, pre-optimized WebP assets in `public/media/`. Generate variants before import when source image dimensions differ substantially.

## Affiliate Engine AI integration points

| Module                         | Proposed interface and boundary                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| Product discovery              | `discover(criteria) → CandidateProduct[]` from authorized feeds                                              |
| Affiliate network integrations | `listOffers(market) → RawOffer[]` and `resolveLink(offerId) → Destination` using provider-approved endpoints |
| Trend analysis                 | `analyzeTrend(series) → TrendSummary` with source and observation period                                     |
| Commission analysis            | `summarizeCommissions(reports) → CommissionSummary` using restricted network reports                         |
| Price monitoring               | `verifyOffer(offerId) → VerificationSnapshot` with source and timestamp                                      |
| Content generation             | `draftArticle(evidence) → ArticleDraft` with references and editable claims                                  |
| Editorial approval             | `review(change, decision) → EditorialDecision` with reviewer and audit record                                |
| Social media publishing        | `schedule(approvedPost) → PublishReceipt` behind explicit authorization                                      |
| Analytics                      | `track(event)` for site events through opt-in adapters. Search Console uses separate domain verification     |
| Reporting                      | `buildReport(period, observations) → Report` with separate click and merchant-confirmed conversion metrics   |

These are future boundaries. Keep acquisition, editorial approval, and deployment as distinct operations. Future GA4, Google Ads, and Microsoft Clarity adapters require explicit privacy and tracking configuration.
