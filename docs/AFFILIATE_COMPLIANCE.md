# Affiliate compliance

Label sponsored links near the call to action and name the destination marketplace. Links go directly to HTTPS marketplace destinations. A sponsored redirect domain would require explicit provider-level validation before support. Use platform-generated links after approval, with `rel="sponsored noopener noreferrer"`. Findvora earns commissions on qualifying purchases only under the applicable program terms.

Keep `NEXT_PUBLIC_AFFILIATES_ENABLED` and `NEXT_PUBLIC_AMAZON_ASSOCIATES_ACTIVE` at `false` pending Findvora's authorization. Amazon affiliate links also require confirmed participation and an active merchant. When Amazon participation is enabled, the site displays “As an Amazon Associate I earn from qualifying purchases.” Review Amazon's restrictions on product content, price, availability, timestamps, and link formats before adding offers. The application's freshness check is a general editorial rule. Program-specific display conditions can differ.

Keep provenance for images, claims, prices, availability, and commission data. Use null where evidence is unavailable. Use retailer-approved data sources and licensed images. Keep demo data limited to development. Keep click totals and confirmed transactions separate.

For the pilot, the owner confirmed the Amazon Link Checker results for the supplied SiteStripe links. Validate final variants separately through the [catalog review workflow](PRODUCT_CATALOG.md). Confirm that the domain is listed in the Associates account and review operating terms, media rights, and account status before activation.

SiteStripe creates tracked links to the Amazon page being viewed. A `/clp/` route is eligible for verification when the linked listing, ASIN, and selected variant match the approved record. Keep the original SiteStripe link and tracking tag intact. A `/dp/` reference can help a human reviewer cross-check the listing. Permission to use Special Links on a declared site is a separate question from final application review and API eligibility. [SiteStripe help](https://affiliate-program.amazon.com/help/node/topic/GJMMT7G4C8K4Y3AY) · [Application review process](https://affiliate-program.amazon.com/help/node/topic/G8TW5AE9XL2VX9VM)

[Amazon Associates Operating Agreement](https://affiliate-program.amazon.com/help/operating/agreement) · [Amazon Associates Program Policies](https://affiliate-program.amazon.com/help/operating/policies) · [FTC disclosure guidance](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking)
