import { PageIntro } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";

import { Disclosure } from "@/components/disclosure";
const title = "Affiliate disclosure";
const description = "How commercial relationships may fund Findvora.";
const sections = [
  [
    "How affiliate links work",
    "When you follow an affiliate link and make a qualifying purchase, Findvora may receive a commission from the marketplace or affiliate network.",
  ],
  [
    "Where we disclose affiliate links",
    "We disclose the relationship near sponsored marketplace links and name the marketplace you are about to visit.",
  ],
  [
    "Editorial coverage",
    "We base buying guidance on fit, documented features, and trade-offs. We disclose any hands-on testing when it informs a recommendation.",
  ],
];
export const metadata = pageMetadata(
  title,
  description,
  "/affiliate-disclosure/",
);
export default function EditorialPage() {
  return (
    <div className="shell page-content">
      <PageIntro title={title} description={description} />
      <div className="prose-copy">
        <Disclosure />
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
