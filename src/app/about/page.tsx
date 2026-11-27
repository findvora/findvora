import { PageIntro, StaticLink } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "About Findvora";
const description =
  "Learn how Findvora researches buying guides and compares product features for US shoppers.";
const sections = [
  [
    "Our editorial process",
    "Our buying guides explain what to look for and which trade-offs matter. We use documented specifications and compatibility information, and identify any hands-on testing explicitly when it informs an article.",
  ],
  [
    "What we verify",
    "Before publishing a price or stock claim, we check its source and when it was verified. We welcome corrections when information is inaccurate or out of date.",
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
        <section>
          <h2>Commercial relationships</h2>
          <p>
            See our{" "}
            <StaticLink className="text-link" href="/affiliate-disclosure/">
              affiliate disclosure
            </StaticLink>{" "}
            for our current status, or{" "}
            <StaticLink className="text-link" href="/contact/">
              contact us
            </StaticLink>{" "}
            with an editorial correction.
          </p>
        </section>
      </div>
    </div>
  );
}
