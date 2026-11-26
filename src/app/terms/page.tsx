import { PageIntro } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Terms of use";
const description =
  "Conditions for using Findvora’s shopping guides and catalog.";
const sections = [
  [
    "Editorial information",
    "The information is general shopping guidance. Check fit, compatibility, and the marketplace’s final price and availability before making a purchase.",
  ],
  [
    "Purchases",
    "Orders, payment, shipping, returns, and warranties are handled by the seller or marketplace.",
  ],
  [
    "Corrections",
    "See the Contact page for correction requests and questions about this site.",
  ],
];
export const metadata = pageMetadata(title, description, "/terms/");
export default function EditorialPage() {
  return (
    <div className="shell page-content">
      <PageIntro title={title} description={description} />
      <div className="prose-copy">
        {sections.map(([heading, body]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
