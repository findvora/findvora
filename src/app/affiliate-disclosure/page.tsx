import { PageIntro } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";

import { affiliatesEnabled, amazonActive } from "@/config/site";
const title = "Affiliate Disclosure";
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
        <section>
          <h2>Current status</h2>
          <p>
            {affiliatesEnabled
              ? "Some marketplace links may be affiliate links. We disclose them near the link."
              : "Affiliate links are currently disabled. Findvora does not earn affiliate commissions from links on the site."}
          </p>
          {amazonActive && (
            <p>As an Amazon Associate I earn from qualifying purchases.</p>
          )}
        </section>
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
