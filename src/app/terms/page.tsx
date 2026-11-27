import { PageIntro, StaticLink } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Terms of Use";
const description =
  "Conditions for using Findvora’s shopping guides and catalog.";
const sections = [
  [
    "Editorial information",
    "The information is general shopping guidance. Check fit, compatibility, and the marketplace’s final price and availability before making a purchase.",
  ],
  [
    "Purchases",
    "Findvora publishes shopping information. The seller or marketplace handles orders, payment, shipping, returns, and warranties under its own terms. Contact the seller for help with an order.",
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
        <section>
          <h2>Questions and corrections</h2>
          <p>
            Use the{" "}
            <StaticLink className="text-link" href="/contact/">
              Contact page
            </StaticLink>{" "}
            to ask about these terms or report an error.
          </p>
        </section>
      </div>
    </div>
  );
}
