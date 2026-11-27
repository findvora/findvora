# Analytics and verification

Findvora uses an optional GA4 web measurement ID. Set `NEXT_PUBLIC_GA4_MEASUREMENT_ID` in Workers **Settings → Build → Build variables and secrets** only after approval. Keep the value blank during ordinary builds. The footer offers opt-in and opt-out when configured. Google’s script loads only after consent, and advertising storage and personalization default to denied.

Create a GA4 web stream for the canonical origin, disable Enhanced Measurement and Google Signals in the property, and use the app's explicit events. Register any custom dimensions you need. Validate using an isolated test stream or browser interception before enabling production. Check the outgoing payload and confirm withdrawal stops further app events. Document any jurisdiction-specific consent requirements before enabling.

Events include `page_view`, `product_view`, `category_view`, `guide_view`, `product_search`, `product_filter`, `calculator_used`, `comparison_view`, and `affiliate_click`. Affiliate clicks send product ID, ASIN and category when present, provider, placement, source path, and allowlisted UTM source, medium and campaign. Search terms and raw dimensions stay local. Attribution is retained for the browser tab after consent. The click handler sends without delaying navigation. Use authorized merchant reports to determine qualifying sales or revenue.

- [GA4 web setup](https://support.google.com/analytics/answer/9304153)
- [Google guidance on personal information](https://support.google.com/analytics/answer/6366371)
- [Google consent guidance](https://developers.google.com/tag-platform/security/guides/consent)
- [Google Search Console](https://search.google.com/search-console/about) · Verify the domain using the provider-generated DNS record and submit `https://shopfindvora.com/sitemap.xml`.
- [Bing Webmaster Tools](https://www.bing.com/webmasters/about) · Verify ownership or import a verified property, then submit the same sitemap.
- [Pinterest Business](https://business.pinterest.com/) · Claim `shopfindvora.com` using the verification method in the account and review the publisher's rules before posting.
