import { PageIntro } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "About Findvora";
const description =
  "Buying advice for US shoppers who want to understand their options.";
const sections = [
  [
    "Our editorial process",
    "We start with the needs a product is designed to address. We compare documented specifications, compatibility, and trade-offs, and distinguish research from hands-on testing when we have conducted it.",
  ],
  [
    "What we verify",
    "We verify the source and date before publishing marketplace prices or availability. We correct or remove information that we can no longer substantiate.",
  ],
  [
    "How we make money",
    "Findvora may receive a commission from qualifying purchases through affiliate links. Marketplace links identify the store where the purchase takes place.",
  ],
];
export const metadata = pageMetadata(title, description, "/about/");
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
