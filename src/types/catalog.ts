import { z } from "zod";
export const externalUrl = z.url({ protocol: /^https$/ }).refine((value) => {
  const url = new URL(value);
  return !url.username && !url.password;
});
const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const timestamp = z.iso.datetime();
const price = z.number().nonnegative().nullable();
export const merchantOfferSchema = z.object({
  id,
  productId: id,
  merchantId: id,
  destinationUrl: externalUrl,
  affiliateUrl: externalUrl.nullable(),
  currency: z.literal("USD"),
  price,
  originalPrice: price,
  availability: z.enum(["in-stock", "out-of-stock"]).nullable(),
  lastVerifiedAt: timestamp.nullable(),
  isActive: z.boolean(),
});
export const productSchema = z.object({
  id,
  asin: z
    .string()
    .regex(/^[A-Z0-9]{10}$/)
    .optional(),
  subcategory: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  useCases: z.array(z.string()).optional(),
  featured: z.boolean().optional(),
  slug: id.refine((value) => value !== "catalog-unavailable"),
  name: z.string(),
  description: z.string(),
  categoryId: id,
  brand: z.string(),
  images: z.array(
    z.object({
      src: z.string().regex(/^\/media\/[a-zA-Z0-9_-]+\.webp$/),
      alt: z.string(),
    }),
  ),
  specifications: z.record(z.string(), z.string()),
  pros: z.array(z.string()),
  cons: z.array(z.string()),
  merchantOffers: z.array(merchantOfferSchema),
  editorialStatus: z.enum(["demo", "draft", "published"]),
  rating: z.number().min(0).max(5).nullable(),
  createdAt: timestamp,
  updatedAt: timestamp,
});
export const merchantSchema = z.object({
  id,
  name: z.string(),
  website: externalUrl,
  affiliateNetwork: z.string(),
  country: z.literal("US"),
  status: z.enum(["inactive", "active"]),
  commission: z.number().nonnegative().nullable(),
});
export const categorySchema = z.object({
  id,
  slug: id,
  name: z.string(),
  description: z.string(),
  icon: z.string(),
});
export const articleSchema = z.object({
  id,
  slug: id,
  title: z.string(),
  excerpt: z.string(),
  content: z.array(z.object({ heading: z.string(), body: z.string() })),
  categoryId: id,
  author: z.string(),
  publishedAt: timestamp,
  updatedAt: timestamp,
  seoMetadata: z.object({ title: z.string(), description: z.string() }),
  relatedAsins: z.array(z.string()).optional(),
  internalLinks: z
    .array(
      z.object({
        label: z.string(),
        path: z.string().regex(/^\/(?!\/)[a-z0-9/-]*$/),
      }),
    )
    .optional(),
  references: z
    .array(z.object({ label: z.string(), url: externalUrl }))
    .optional(),
});
export const affiliateLinkSchema = z.object({
  id,
  productId: id,
  merchantId: id,
  destinationUrl: externalUrl,
  affiliateUrl: externalUrl.nullable(),
  status: z.enum(["inactive", "active"]),
  createdAt: timestamp,
  updatedAt: timestamp,
});
export type Product = z.infer<typeof productSchema>;
export type MerchantOffer = z.infer<typeof merchantOfferSchema>;
export type Merchant = z.infer<typeof merchantSchema>;
export type Category = z.infer<typeof categorySchema>;
export type Article = z.infer<typeof articleSchema>;
export type AffiliateLink = z.infer<typeof affiliateLinkSchema>;

export type ProductCardData = Pick<
  Product,
  | "id"
  | "slug"
  | "name"
  | "description"
  | "categoryId"
  | "editorialStatus"
  | "brand"
  | "images"
  | "specifications"
  | "pros"
  | "cons"
  | "useCases"
  | "asin"
  | "featured"
> & {
  cta?: { href: string; name: string; merchantId: string; sponsored: boolean };
};
export type CatalogItem = ProductCardData &
  Pick<Product, "updatedAt" | "subcategory" | "keywords"> & {
    merchantOffers: Pick<MerchantOffer, "isActive" | "merchantId">[];
  };
export type ComparisonItem = Pick<
  Product,
  | "id"
  | "slug"
  | "name"
  | "editorialStatus"
  | "brand"
  | "specifications"
  | "pros"
  | "cons"
>;
