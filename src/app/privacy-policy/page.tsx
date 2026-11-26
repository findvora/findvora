import { PageIntro } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Privacy policy";
const description = "How this version of Findvora handles information.";
const sections = [
  [
    "Site use",
    "Findvora currently serves static pages and does not offer accounts or collect form submissions. Search and comparison selections are reflected in the page URL and processed in your browser.",
  ],
  [
    "Hosting and external links",
    "The hosting provider may keep standard request logs. A marketplace or other external site you visit handles your information under its own policies.",
  ],
  [
    "Analytics",
    "This version of Findvora runs without advertising pixels or third-party analytics. We will update this notice before enabling services that collect visitor information.",
  ],
];
export const metadata = pageMetadata(title, description, "/privacy-policy/");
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
