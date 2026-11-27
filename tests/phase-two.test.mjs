import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { pilotProducts } from "../src/data/pilot-products.ts";
import {
  projectPilot,
  validatePilotCatalog,
} from "../src/features/pilot-catalog.ts";
import { guidePlans, projectGuide } from "../src/data/guide-plans.ts";
import { calculateFit } from "../src/features/cabinet-fit.ts";
import {
  campaignParams,
  eventParams,
  track,
} from "../src/services/analytics.ts";
import { buildCampaignUrl } from "../src/features/marketing.ts";
import { defaultWeights, scoreProduct } from "../src/features/product-score.ts";
import { importResearch } from "../src/features/research.ts";

test("the ten seeded links are preserved, structurally valid and recorded as owner-confirmed", () => {
  const rows = validatePilotCatalog(pilotProducts);
  assert.equal(rows.length, 10);
  const exact = createHash("sha256")
    .update(rows.map((row) => row.affiliateUrl).join("\n"))
    .digest("hex");
  assert.equal(
    exact,
    "53c7a400aff43f945dd234a7ea62ad59043ac8153f64b32eae074f135ccff1b8",
  );
  for (const row of rows) {
    assert.equal(row.linkValidationStatus, "verified");
    assert.equal(
      row.linkValidationSource,
      "amazon_link_checker_owner_confirmed",
    );
    assert.equal(row.destinationVerificationStatus, "verified");
    assert.equal(row.publicationAuthorization, "approved");
    assert.equal(row.editorialStatus, "approved");
    assert.equal(row.ownerObservation.source, "owner_visual_review");
    assert.equal(row.ownerObservation.observedOn, "2026-11-27");
    assert.equal(row.ownerObservation.clpAsin, row.asin);
    assert.equal(row.ownerObservation.brand, row.brand);
    assert.ok(row.description);
    assert.equal(row.commissionRate, null);
    assert.equal(row.variant, row.ownerObservation.variant);
    assert.equal(row.destinationUrl, row.ownerObservation.destinationUrl);
    assert.ok(projectPilot(row));
  }
});

test("invalid tracking IDs, misleading hosts and duplicate ASINs fail validation", () => {
  const row = pilotProducts[0];
  assert.throws(
    () =>
      validatePilotCatalog([row, { ...row, id: "another", slug: "another" }]),
    /Duplicate pilot asin/,
  );
  for (const affiliateUrl of [
    row.affiliateUrl.replace("tag=findvora00-20", "tag=wrong-20"),
    row.affiliateUrl + "&tag=wrong-20",
    row.affiliateUrl.replace("www.amazon.com", "www.amazon.com.invalid"),
    row.affiliateUrl.replace(row.asin, pilotProducts[1].asin),
    row.affiliateUrl.replace("https:", "http:"),
  ])
    assert.throws(
      () => validatePilotCatalog([{ ...row, affiliateUrl }]),
      /Invalid Amazon link/,
    );
});

test("only approved and destination-verified products can be projected; unknown commission is allowed", () => {
  const row = pilotProducts[0];
  const verified = {
    ...row,
    status: "active",
    publicationAuthorization: "approved",
    editorialStatus: "approved",
    destinationVerificationStatus: "verified",
    destinationUrl: `https://www.amazon.com/dp/${row.asin}`,
    variant: "Confirmed by editor",
    lastVerifiedAt: "2026-11-27T00:00:00Z",
    description: "Editorial description.",
  };
  for (const change of [
    { status: "inactive" },
    { publicationAuthorization: "pending" },
    { editorialStatus: "draft" },
    { destinationVerificationStatus: "pending" },
    { variant: null },
    { destinationUrl: row.affiliateUrl },
    { description: null },
  ]) {
    assert.equal(projectPilot({ ...verified, ...change }), null);
  }
  const projected = projectPilot(verified);
  assert.ok(
    projectPilot({
      ...verified,
      destinationUrl: `https://www.amazon.com/clp/${row.asin}`,
    }),
  );
  assert.ok(projected);
  assert.equal(projected.merchantOffers[0].affiliateUrl, row.affiliateUrl);
  assert.equal(projected.merchantOffers[0].price, null);
  assert.equal(Object.hasOwn(projected, "ownerObservation"), false);
  assert.equal(projected.merchantOffers[0].availability, null);
});

test("only the three owner-approved guides are public", () => {
  assert.equal(guidePlans.length, 10);
  assert.equal(
    guidePlans.filter((guide) => guide.status === "brief").length,
    7,
  );
  const eligible = guidePlans.map(projectGuide).filter(Boolean);
  assert.deepEqual(
    eligible.map(({ slug }) => slug),
    [
      "under-sink-organization",
      "organize-under-sink-around-pipes",
      "small-apartment-kitchen-organization",
    ],
  );
  const draft = guidePlans.find((guide) => guide.status === "published");
  assert.equal(
    projectGuide({ ...draft, status: "published", publishedAt: null }),
    null,
  );
  assert.equal(projectGuide({ ...draft, status: "approved" }), null);
});

test("cabinet fit handles exact size, insufficient clearance, obstructions and invalid input", () => {
  const input = {
    cabinet: [20, 16, 12],
    organizer: [19, 15, 11],
    clearance: [1, 1, 1],
    obstruction: false,
  };
  assert.equal(calculateFit(input).status, "fits");
  assert.equal(
    calculateFit({ ...input, cabinet: [18, 16, 12] }).status,
    "does-not-fit",
  );
  assert.equal(
    calculateFit({ ...input, clearance: [1.5, 1, 1] }).status,
    "additional-clearance-required",
  );
  assert.equal(
    calculateFit({ ...input, obstruction: true }).status,
    "additional-clearance-required",
  );
  assert.equal(calculateFit({ ...input, organizer: [0, 1, 1] }), null);
  assert.equal(calculateFit({ ...input, clearance: [-1, 0, 0] }), null);
  assert.equal(
    calculateFit({
      ...input,
      cabinet: [50.8, 40.64, 30.48],
      organizer: [48.26, 38.1, 27.94],
      clearance: [2.54, 2.54, 2.54],
    }).status,
    "fits",
  );
});

test("analytics excludes the search string and carries only accepted attribution and click fields", () => {
  const utm = campaignParams(
    "?utm_source=pinterest&utm_medium=organic_social&utm_campaign=small_space&utm_content=ignored&q=private",
  );
  const click = eventParams(
    {
      name: "affiliate_click",
      productId: "test",
      asin: "B0CHNL1JYB",
      category: "home-organization",
      provider: "amazon-us",
      placement: "product_detail",
    },
    "https://shopfindvora.com/products/test/?q=private",
    utm,
  );
  assert.equal(click.source_page, "/products/test/");
  assert.equal(click.campaign_source, "pinterest");
  assert.equal(click.affiliate_provider, "amazon-us");
  assert.equal(click.page_location, "https://shopfindvora.com/products/test/");
  assert.doesNotMatch(JSON.stringify(click), /private|utm_content/);
  assert.equal(
    eventParams(
      { name: "product_search", resultCount: 0 },
      "https://shopfindvora.com/search/?q=test",
      {},
    ).result_count,
    0,
  );
  assert.doesNotThrow(() => track({ name: "page_view" }));
});

test("campaign generator accepts only site destinations and never rewrites an affiliate link", () => {
  const input = {
    utmSource: "pinterest",
    utmMedium: "organic_social",
    utmCampaign: "cabinet_fit",
  };
  assert.equal(
    buildCampaignUrl("/tools/", input),
    "https://shopfindvora.com/tools/?utm_source=pinterest&utm_medium=organic_social&utm_campaign=cabinet_fit",
  );
  assert.throws(() => buildCampaignUrl(pilotProducts[0].affiliateUrl, input));
  assert.throws(() =>
    buildCampaignUrl("//shopfindvora.com.other.test/", input),
  );
});

test("score ranges, confidence and configurable weights", () => {
  const signals = (value) =>
    Object.fromEntries(
      Object.keys(defaultWeights).map((key) => [
        key,
        {
          value,
          source: "Test fixture",
          date: "2026-11-27",
          confidence: "high",
          kind: "observed",
        },
      ]),
    );
  assert.equal(scoreProduct({}).status, "insufficient_data");
  assert.equal(scoreProduct(signals(0.8)).status, "prioritize");
  assert.equal(scoreProduct(signals(0.65)).status, "test");
  assert.equal(scoreProduct(signals(0.64)).status, "low_priority");
  const mixed = {
    ...signals(1),
    demand: { ...signals(1).demand, kind: "hypothesis" },
  };
  assert.ok(scoreProduct(mixed).missing.includes("demand"));
  assert.equal(
    scoreProduct(
      { ...signals(1), demand: signals(0).demand },
      { ...defaultWeights, demand: 0 },
    ).score,
    100,
  );
  assert.throws(() =>
    scoreProduct(signals(1), { ...defaultWeights, stability: -1 }),
  );
});

test("validated manual research import rejects duplicate keys and invalid shapes", () => {
  const row = {
    asin: "B0CHNL1JYB",
    researchDate: "2026-11-27",
    market: "US",
    currency: "USD",
    demandIndicators: [],
    searchTrend: null,
    keywordOpportunities: [],
    seoCompetition: null,
    socialCompetition: null,
    referencePrice: null,
    commissionRate: null,
    estimatedCommissionPerSale: null,
    seasonality: null,
    contentPotential: null,
    sources: ["Fixture"],
    confidence: "low",
    verificationStatus: "pending",
  };
  assert.equal(importResearch([row])[0].commissionRate, null);
  assert.throws(() => importResearch([row, row]), /Duplicate/);
  assert.throws(() => importResearch([{ ...row, market: "XX" }]));
});
