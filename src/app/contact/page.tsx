import { PageIntro } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";
import { contactEmail } from "@/config/site";

const title = "Contact";
const description =
  "Editorial corrections, product information, and questions about Findvora.";
const sections = [
  [
    "What to include",
    "For a correction, include the page URL and identify the detail you’d like us to review. A link to the source helps us verify it.",
  ],
];
export const metadata = pageMetadata(title, description, "/contact/");
export default function EditorialPage() {
  return (
    <div className="shell page-content">
      <PageIntro title={title} description={description} />
      <div className="prose-copy">
        <section>
          <h2>Email</h2>
          {contactEmail ? (
            <p>
              <a className="text-link" href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
            </p>
          ) : (
            <p>An editorial email address has not been published yet.</p>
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
