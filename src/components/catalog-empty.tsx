import { Ruler } from "lucide-react";
import { StaticLink } from "./ui";
export function CatalogEmpty({
  mode = "products",
}: {
  mode?: "products" | "search" | "compare";
}) {
  const title =
    mode === "compare" ? "Plan what to compare" : "Start with what you need";
  const copy =
    mode === "compare"
      ? "While the first product comparisons are in review, use the calculator to narrow down which organizer dimensions will work for you."
      : "Use our storage guides and cabinet calculator to plan your space while we review the first products for this catalog.";
  return (
    <section className="editorial-empty">
      <span className="category-icon">
        <Ruler aria-hidden="true" />
      </span>
      <div>
        <h2>{title}</h2>
        <p>{copy}</p>
        <div className="editorial-actions">
          <StaticLink
            className="button"
            href="/tools/cabinet-organizer-fit-calculator/"
          >
            Check Cabinet Fit
          </StaticLink>
          <StaticLink
            className="text-link"
            href="/categories/home-organization/"
          >
            Explore Home Organization
          </StaticLink>
        </div>
      </div>
    </section>
  );
}
