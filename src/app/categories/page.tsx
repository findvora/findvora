import { CategoryCard, PageIntro } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";
import { catalogView } from "@/repositories/catalog";
const title = "Categories";
const description =
  "Explore practical organization, kitchen storage, and related buying guides.";
export const metadata = pageMetadata(title, description, "/categories/");
export default function CategoriesPage() {
  return (
    <div className="shell page-content">
      <PageIntro title={title} description={description} />
      <div className="category-grid">
        {catalogView.commercialCategories().map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
