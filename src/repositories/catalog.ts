import "server-only";
import { commercialOffers } from "@/features/offers";
import {
  articles,
  categories,
  demoProducts,
  merchants,
  publishedProducts,
} from "@/data/catalog";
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

const availableProducts = productSchema
  .array()
  .parse(
    process.env.NODE_ENV === "development"
      ? [...publishedProducts, ...demoProducts]
      : publishedProducts,
  )
  .filter(
    (product) =>
      product.editorialStatus === "published" ||
      (process.env.NODE_ENV === "development" &&
        product.editorialStatus === "demo"),
  );
const validCategories = categorySchema.array().parse(categories);
const validMerchants = merchantSchema.array().parse(merchants);
const validArticles = articleSchema.array().parse(articles);

export const catalog: CatalogRepository = {
  products: () => availableProducts,
  categories: () => validCategories,
  merchants: () => validMerchants,
  articles: () => validArticles,
};

export const catalogView = {
  categoryHasContent: (categoryId: string) =>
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
        } = product;
        const merchantOffers = commercialOffers(
          product,
          catalog.merchants(),
        ).map(({ merchant }) => ({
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
          merchantOffers,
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
