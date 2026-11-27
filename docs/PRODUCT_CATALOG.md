# Product catalog

The server-only repository reads `src/data/pilot-products.ts` through `validatePilotCatalog` and `projectPilot`. Public catalog, search, comparison, product routes, recommendations and sitemap share the same publication boundary. The ten pilot records are internal while pending.

| ASIN       | Provisional title                     | Priority |
| ---------- | ------------------------------------- | -------- |
| B0CHNL1JYB | Kitstorack Under Sink Organizer       | high     |
| B0CFQFMC4F | REALINN L-Shaped Under Sink Organizer | high     |
| B0BZCTXKPZ | Vtopmart Stackable Storage Drawers    | high     |
| B09PFY63JQ | SUPERJARE Kitchen Bakers Rack         | high     |
| B0BNQ56MH5 | Delamu 2-Tier Under Sink Organizer    | medium   |
| B08BQBNXSQ | ClearSpace Pantry Storage Bins        | high     |
| B0FJ2BRTT6 | Magheo Expandable Lid Organizers      | medium   |
| B0C3D58X1B | MUDEELA Expandable Pot Lid Organizer  | medium   |
| B094JBXLWM | Housolution Pot and Pan Organizer     | medium   |
| B0CSPKSCP2 | Winisok Waterproof Under Sink Mat     | medium   |

The owner approved all ten editorial descriptions and confirmed the final listings and variants on November 27, 2026. All ten records are eligible. Tracking validation is recorded as `amazon_link_checker_owner_confirmed`. Commission, image, and research score remain null. Priority represents an initial hypothesis.

## Manual verification and publication

1. Keep the owner-supplied SiteStripe URL verbatim. Run `npm.cmd test` to check host, HTTPS, ASIN, uniqueness, tracking tag and the seed URL fingerprint. When replacing a link, review the full new URL and update the expected fingerprint after official Link Checker confirmation. Use the same URL string at the CTA. Keep campaign parameters on Findvora URLs.
2. A human reviewer checks the final Amazon US page and selected variant once per record. Confirm ASIN, title, brand, variant, and relevant specifications against the listing or another authorized source. Record the verified untagged destination URL, variant, reviewed facts and UTC `lastVerifiedAt`. The same-ASIN `/clp/` format can pass after functional verification. If the destination differs, flag the discrepancy and request an official replacement from the owner.
3. If the commission is confirmed using an authorized report or program schedule, enter the percentage as `commissionRate` and mark `commissionVerificationStatus: "verified"`. Store the evidence in a private research record. Unknown commissions may stay null.
4. Add original editorial copy. Use authorized media only. Optimized WebP belongs in `public/media` with source and license in the record. Empty media is acceptable. Mark editorial status `approved` after review.
5. Record explicit publication authorization as `publicationAuthorization: "approved"` and set the individual record to `active`. Use `featured` for deliberate homepage placement. Change it to `inactive` to remove it from the next export. Rebuild and confirm the sitemap and link behavior. Enable affiliate flags separately after authorization.

A future source only needs to supply the same validated records. Use a server-only adapter for any API or database. Keep commission details, evidence and candidate records out of client payloads.
