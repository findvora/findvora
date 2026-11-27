import "server-only";
import { commercialOffers, verifiedDeal } from "@/features/offers";
import { articles, categories, demoProducts, merchants } from "@/data/catalog";
import { pilotProducts } from "@/data/pilot-products";
import { projectPilot, validatePilotCatalog } from "@/features/pilot-catalog";
import { projectGuide, guidePlans } from "@/data/guide-plans";
import { organizationLandings } from "@/data/organization";
import {
  articleSchema,
  categorySchema,
  merchantSchema,
  productSchema,
  type Article,
  type Category,
  type Merchant,
  type Product,
} from "@/types/catalog";

export interface CatalogRepository {
  products(): readonly Product[];
  categories(): readonly Category[];
  merchants(): readonly Merchant[];
  articles(): readonly Article[];
}

const publishedProducts = validatePilotCatalog(pilotProducts).flatMap(
  (row) => projectPilot(row) ?? [],
);
const showDevelopmentDemos =
  process.env.NODE_ENV === "development" &&
  process.env.FINDVORA_DEMO_CATALOG === "true";
const availableProducts = productSchema
  .array()
  .parse(
    showDevelopmentDemos
      ? [...publishedProducts, ...demoProducts]
      : publishedProducts,
  )
  .filter(
    (product) =>
      product.editorialStatus === "published" ||
      (showDevelopmentDemos && product.editorialStatus === "demo"),
  );
const validCategories = categorySchema.array().parse(categories);
const validMerchants = merchantSchema.array().parse(merchants);
const validArticles = articleSchema
  .array()
  .parse([
    ...articles,
    ...guidePlans.flatMap((guide) => projectGuide(guide) ?? []),
  ]);

export const catalog: CatalogRepository = {
  products: () => availableProducts,
  categories: () => validCategories,
  merchants: () => validMerchants,
  articles: () => validArticles,
};

export const catalogView = {
  editorialGuides: () =>
    catalog
      .articles()
      .filter(({ categoryId }) =>
        Object.hasOwn(organizationLandings, categoryId),
      ),
  commercialCategories: () =>
    catalog
      .categories()
      .filter(({ id }) => Object.hasOwn(organizationLandings, id)),
  hasVerifiedDeals: () =>
    publishedProducts.some((product) =>
      commercialOffers(product, catalog.merchants()).some(({ offer }) =>
        verifiedDeal(offer),
      ),
    ),
  categoryHasContent: (categoryId: string) =>
    Object.hasOwn(organizationLandings, categoryId) ||
    catalog.articles().some((article) => article.categoryId === categoryId) ||
    catalog
      .products()
      .some(
        (product) =>
          product.categoryId === categoryId &&
          product.editorialStatus === "published",
      ),
  products: (forCategory?: string) =>
    catalog
      .products()
      .filter(({ categoryId }) => !forCategory || categoryId === forCategory)
      .map((product) => {
        const {
          id,
          slug,
          name,
          description,
          categoryId,
          editorialStatus,
          updatedAt,
          subcategory,
          keywords,
          brand,
          images,
          specifications,
          pros,
          cons,
          useCases,
          asin,
          featured,
        } = product;
        const offers = commercialOffers(product, catalog.merchants());
        const merchantOffers = offers.map(({ merchant }) => ({
          merchantId: merchant.id,
          isActive: true,
        }));
        return {
          id,
          slug,
          name,
          description,
          categoryId,
          editorialStatus,
          updatedAt,
          subcategory,
          keywords,
          brand,
          images,
          specifications,
          pros,
          cons,
          useCases,
          asin,
          featured,
          merchantOffers,
          cta: offers[0] && {
            href: offers[0].href,
            name: offers[0].merchant.name,
            merchantId: offers[0].merchant.id,
            sponsored: offers[0].sponsored,
          },
        };
      }),
  merchants: () => catalog.merchants().map(({ id, name }) => ({ id, name })),
  comparison: () =>
    catalog
      .products()
      .map(
        ({
          id,
          slug,
          name,
          editorialStatus,
          brand,
          specifications,
          pros,
          cons,
        }) => ({
          id,
          slug,
          name,
          editorialStatus,
          brand,
          specifications,
          pros,
          cons,
        }),
      ),
};
