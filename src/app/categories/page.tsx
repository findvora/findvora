import { CategoryCard, PageIntro } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";
import { catalog } from "@/repositories/catalog";
const title = "Categories";
const description =
  "Explore product categories for work, home, fitness, and more.";
export const metadata = pageMetadata(title, description, "/categories/");
export default function CategoriesPage() {
  return (
    <div className="shell page-content">
      <PageIntro title={title} description={description} />
      <div className="category-grid">
        {catalog.categories().map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
