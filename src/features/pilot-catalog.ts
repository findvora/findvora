import { z } from "zod";
import type { Product } from "@/types/catalog";

export const trackingId = "findvora00-20";
export const asinSchema = z.string().regex(/^[A-Z0-9]{10}$/);
const status = z.enum(["pending", "verified", "failed"]);
const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .refine((value) => value !== "catalog-unavailable");

export const pilotProductSchema = z.object({
  id: slug,
  asin: asinSchema,
  slug,
  name: z.string().min(1),
  brand: z.string().min(1),
  categoryId: slug,
  category: z.string().min(1),
  subcategory: z.string().min(1),
  description: z.string().trim().min(1).nullable(),
  specifications: z.record(z.string().trim().min(1), z.string().trim().min(1)),
  benefits: z.array(z.string().trim().min(1)).optional(),
  limitations: z.array(z.string().trim().min(1)).optional(),
  useCases: z.array(z.string()),
  keywords: z.array(z.string()),
  affiliateProvider: z.literal("amazon-us"),
  affiliateUrl: z.string(),
  trackingId: z.literal(trackingId),
  market: z.literal("US"),
  currency: z.literal("USD"),
  priority: z.enum(["high", "medium", "low"]),
  featured: z.boolean(),
  status: z.enum(["draft", "pending_verification", "active", "inactive"]),
  linkValidationStatus: status,
  linkValidationSource: z
    .enum(["amazon_link_checker_owner_confirmed"])
    .nullable(),
  destinationVerificationStatus: status,
  destinationUrl: z.string().nullable(),
  variant: z.string().trim().min(1).nullable(),
  commissionRate: z.number().min(0).max(100).nullable(),
  commissionVerificationStatus: status,
  imageUrl: z
    .string()
    .regex(/^\/media\/[a-zA-Z0-9_-]+\.webp$/)
    .nullable(),
  imageSource: z.url({ protocol: /^https$/ }).nullable(),
  imageLicense: z.string().trim().min(1).nullable(),
  editorialStatus: z.enum(["draft", "approved"]),
  publicationAuthorization: z.enum(["pending", "approved"]),
  ownerObservation: z
    .object({
      variant: z.string().min(1),
      brand: z.string().min(1),
      clpAsin: asinSchema,
      destinationUrl: z.string().optional(),
      destinationVerifiedAt: z.iso.datetime().optional(),
      observedOn: z.iso.date(),
      source: z.literal("owner_visual_review"),
    })
    .optional(),
  researchScore: z.number().min(0).max(100).nullable(),
  researchSources: z.array(z.url({ protocol: /^https$/ })),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
  lastVerifiedAt: z.iso.datetime().nullable(),
});
export type PilotProduct = z.infer<typeof pilotProductSchema>;

function amazonUrl(value: string, asin: string) {
  if (value !== value.trim()) return null;
  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      !["www.amazon.com", "amazon.com"].includes(url.hostname) ||
      url.username ||
      url.password ||
      url.port ||
      url.hash ||
      ![`/clp/${asin}`, `/dp/${asin}`, `/gp/product/${asin}`].includes(
        url.pathname,
      )
    )
      return null;
    return url;
  } catch {
    return null;
  }
}

export function validatePilotCatalog(input: unknown): PilotProduct[] {
  const rows = pilotProductSchema.array().parse(input);
  for (const field of ["asin", "id", "slug"] as const) {
    if (new Set(rows.map((row) => row[field])).size !== rows.length)
      throw new Error(`Duplicate pilot ${field}`);
  }
  for (const row of rows) {
    const url = amazonUrl(row.affiliateUrl, row.asin);
    if (!url || url.searchParams.getAll("tag").join(",") !== row.trackingId)
      throw new Error(`Invalid Amazon link for ${row.asin}`);
    if (
      row.ownerObservation &&
      (row.ownerObservation.clpAsin !== row.asin ||
        row.ownerObservation.brand !== row.brand)
    )
      throw new Error(`Owner observation mismatch for ${row.asin}`);
    if (
      row.ownerObservation?.destinationVerifiedAt &&
      (row.ownerObservation.destinationUrl !== row.destinationUrl ||
        row.ownerObservation.variant !== row.variant)
    )
      throw new Error(
        `Verified destination or variant mismatch for ${row.asin}`,
      );
    if (row.linkValidationStatus === "verified" && !row.linkValidationSource)
      throw new Error(`Missing validation source for ${row.asin}`);
    if (
      row.commissionVerificationStatus === "verified" &&
      row.commissionRate === null
    )
      throw new Error(`Missing verified commission for ${row.asin}`);
    if (row.imageUrl && !(row.imageSource && row.imageLicense))
      throw new Error(`Missing image provenance for ${row.asin}`);
  }
  return rows;
}

export function projectPilot(row: PilotProduct): Product | null {
  const destination =
    row.destinationUrl && amazonUrl(row.destinationUrl, row.asin);
  if (
    row.status !== "active" ||
    row.editorialStatus !== "approved" ||
    row.publicationAuthorization !== "approved" ||
    row.linkValidationStatus !== "verified" ||
    !row.linkValidationSource ||
    row.destinationVerificationStatus !== "verified" ||
    !destination ||
    destination.search ||
    !row.variant ||
    !row.lastVerifiedAt ||
    !row.description
  )
    return null;
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    description: row.description,
    categoryId: row.categoryId,
    asin: row.asin,
    subcategory: row.subcategory,
    useCases: row.useCases,
    keywords: row.keywords,
    featured: row.featured,
    images: row.imageUrl ? [{ src: row.imageUrl, alt: row.name }] : [],
    specifications: row.specifications,
    pros: row.benefits ?? [],
    cons: row.limitations ?? [],
    rating: null,
    editorialStatus: "published",
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    merchantOffers: [
      {
        id: row.id,
        productId: row.id,
        merchantId: row.affiliateProvider,
        destinationUrl: row.destinationUrl!,
        affiliateUrl: row.affiliateUrl,
        currency: row.currency,
        price: null,
        originalPrice: null,
        availability: null,
        lastVerifiedAt: row.lastVerifiedAt,
        isActive: true,
      },
    ],
  };
}
