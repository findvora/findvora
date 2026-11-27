import type { PilotProduct } from "@/features/pilot-catalog";
import { ownerObservations, pilotDescriptions } from "./pilot-observations.ts";

type Seed = Pick<
  PilotProduct,
  | "id"
  | "name"
  | "brand"
  | "asin"
  | "category"
  | "subcategory"
  | "priority"
  | "affiliateUrl"
  | "slug"
> &
  Partial<PilotProduct>;
const seeds: Seed[] = [
  {
    name: "Kitstorack Under Sink Organizer",
    brand: "Kitstorack",
    asin: "B0CHNL1JYB",
    category: "Home Organization",
    subcategory: "Under Sink Organization",
    priority: "high",
    affiliateUrl:
      "https://www.amazon.com/clp/B0CHNL1JYB?lv=shuf&utm_source=chatgpt.com&channelId=480&linkCode=ll2&tag=findvora00-20&linkId=fab4b334c82fdb577a6b2c72a05122bf&language=en_US&ref_=as_li_ss_tl",
    id: "b0chnl1jyb",
    slug: "kitstorack-under-sink-organizer",
  },
  {
    name: "REALINN L-Shaped Under Sink Organizer",
    brand: "REALINN",
    asin: "B0CFQFMC4F",
    category: "Home Organization",
    subcategory: "Under Sink Organization",
    priority: "high",
    affiliateUrl:
      "https://www.amazon.com/clp/B0CFQFMC4F?lv=shuf&utm_source=chatgpt.com&channelId=480&linkCode=ll2&tag=findvora00-20&linkId=ceba88db788dd23991564bf17973e688&language=en_US&ref_=as_li_ss_tl",
    id: "b0cfqfmc4f",
    slug: "realinn-l-shaped-under-sink-organizer",
  },
  {
    name: "Vtopmart Stackable Storage Drawers",
    brand: "Vtopmart",
    asin: "B0BZCTXKPZ",
    category: "Home Organization",
    subcategory: "Storage Drawers",
    priority: "high",
    affiliateUrl:
      "https://www.amazon.com/clp/B0BZCTXKPZ?lv=shuf&utm_source=chatgpt.com&channelId=480&linkCode=ll2&tag=findvora00-20&linkId=e97a3f145203d8ab0ad55e2c7280bd78&language=en_US&ref_=as_li_ss_tl",
    id: "b0bzctxkpz",
    slug: "vtopmart-stackable-storage-drawers",
  },
  {
    name: "SUPERJARE Kitchen Bakers Rack",
    brand: "SUPERJARE",
    asin: "B09PFY63JQ",
    category: "Kitchen Solutions",
    subcategory: "Kitchen Storage",
    priority: "high",
    affiliateUrl:
      "https://www.amazon.com/clp/B09PFY63JQ?lv=shuf&utm_source=chatgpt.com&channelId=480&linkCode=ll2&tag=findvora00-20&linkId=722101eb7d3da0bbb080362c6919b142&language=en_US&ref_=as_li_ss_tl",
    id: "b09pfy63jq",
    slug: "superjare-kitchen-bakers-rack",
  },
  {
    name: "Delamu 2-Tier Under Sink Organizer",
    brand: "Delamu",
    asin: "B0BNQ56MH5",
    category: "Home Organization",
    subcategory: "Under Sink Organization",
    priority: "medium",
    affiliateUrl:
      "https://www.amazon.com/clp/B0BNQ56MH5?lv=shuf&utm_source=chatgpt.com&channelId=480&linkCode=ll2&tag=findvora00-20&linkId=08fe6e86613fbf02996f411f329c47f5&language=en_US&ref_=as_li_ss_tl",
    id: "b0bnq56mh5",
    slug: "delamu-2-tier-under-sink-organizer",
  },
  {
    name: "ClearSpace Pantry Storage Bins",
    brand: "ClearSpace",
    asin: "B08BQBNXSQ",
    category: "Kitchen Solutions",
    subcategory: "Pantry Organization",
    priority: "high",
    affiliateUrl:
      "https://www.amazon.com/clp/B08BQBNXSQ?lv=shuf&utm_source=chatgpt.com&channelId=480&linkCode=ll2&tag=findvora00-20&linkId=abb8245bc9001ca0a2f8841d585f8414&language=en_US&ref_=as_li_ss_tl",
    id: "b08bqbnxsq",
    slug: "clearspace-pantry-storage-bins",
  },
  {
    name: "Magheo Expandable Lid Organizers",
    brand: "Magheo",
    asin: "B0FJ2BRTT6",
    category: "Kitchen Solutions",
    subcategory: "Pot and Lid Organization",
    priority: "medium",
    affiliateUrl:
      "https://www.amazon.com/clp/B0FJ2BRTT6?lv=shuf&utm_source=chatgpt.com&channelId=480&linkCode=ll2&tag=findvora00-20&linkId=52f88c1542e2a2b19efbf0036e22a64a&language=en_US&ref_=as_li_ss_tl",
    id: "b0fj2brtt6",
    slug: "magheo-expandable-lid-organizers",
  },
  {
    name: "MUDEELA Expandable Pot Lid Organizer",
    brand: "MUDEELA",
    asin: "B0C3D58X1B",
    category: "Kitchen Solutions",
    subcategory: "Pot and Lid Organization",
    priority: "medium",
    affiliateUrl:
      "https://www.amazon.com/clp/B0C3D58X1B?lv=shuf&utm_source=chatgpt.com&channelId=480&linkCode=ll2&tag=findvora00-20&linkId=f6518d271d3f15ab1321ef0fdeb009aa&language=en_US&ref_=as_li_ss_tl",
    id: "b0c3d58x1b",
    slug: "mudeela-expandable-pot-lid-organizer",
  },
  {
    name: "Housolution Pot and Pan Organizer",
    brand: "Housolution",
    asin: "B094JBXLWM",
    category: "Kitchen Solutions",
    subcategory: "Pot and Lid Organization",
    priority: "medium",
    affiliateUrl:
      "https://www.amazon.com/clp/B094JBXLWM?lv=shuf&utm_source=chatgpt.com&channelId=480&linkCode=ll2&tag=findvora00-20&linkId=31559c3ff2f36b9ea0b60140c2690d7a&language=en_US&ref_=as_li_ss_tl",
    id: "b094jbxlwm",
    slug: "housolution-pot-and-pan-organizer",
  },
  {
    name: "Winisok Waterproof Under Sink Mat",
    brand: "Winisok",
    asin: "B0CSPKSCP2",
    category: "Home Organization",
    subcategory: "Cabinet Protection",
    priority: "medium",
    affiliateUrl:
      "https://www.amazon.com/clp/B0CSPKSCP2?lv=shuf&utm_source=chatgpt.com&channelId=480&linkCode=ll2&tag=findvora00-20&linkId=8ca6d4b8bd79250c9f32eab3f72ce5d6&language=en_US&ref_=as_li_ss_tl",
    id: "b0cspkscp2",
    slug: "winisok-waterproof-under-sink-mat",
  },
];

export const pilotProducts: PilotProduct[] = seeds.map((seed) => ({
  categoryId:
    seed.category === "Home Organization"
      ? "home-organization"
      : "kitchen-solutions",
  description: pilotDescriptions[seed.asin] ?? null,
  specifications: {},
  useCases: [],
  keywords: [],
  affiliateProvider: "amazon-us",
  trackingId: "findvora00-20",
  market: "US",
  currency: "USD",
  featured: false,
  status: ownerObservations[seed.asin]?.destinationVerifiedAt
    ? "active"
    : "pending_verification",
  linkValidationStatus: "verified",
  linkValidationSource: "amazon_link_checker_owner_confirmed",
  destinationVerificationStatus: ownerObservations[seed.asin]
    ?.destinationVerifiedAt
    ? "verified"
    : "pending",
  destinationUrl: ownerObservations[seed.asin]?.destinationUrl ?? null,
  variant: ownerObservations[seed.asin]?.destinationVerifiedAt
    ? ownerObservations[seed.asin].variant
    : null,
  commissionRate: null,
  commissionVerificationStatus: "pending",
  imageUrl: null,
  imageSource: null,
  imageLicense: null,
  editorialStatus: "approved",
  publicationAuthorization: ownerObservations[seed.asin]?.destinationVerifiedAt
    ? "approved"
    : "pending",
  ownerObservation: ownerObservations[seed.asin],
  researchScore: null,
  researchSources: [],
  createdAt: "2026-11-27T00:00:00.000Z",
  updatedAt: "2026-11-27T00:00:00.000Z",
  lastVerifiedAt: ownerObservations[seed.asin]?.destinationVerifiedAt ?? null,
  ...seed,
}));
