import { PageIntro } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";
import { contactEmail } from "@/config/site";

const title = "Privacy Policy";
const description =
  "How Findvora handles site requests, email correspondence, and links to other websites.";
const sections = [
  [
    "Site use",
    "Findvora serves static pages without site accounts or contact forms. Search terms and comparison selections are processed in your browser and may appear in the page URL. Keep personal or sensitive information out of search queries.",
  ],
  [
    "Hosting and external links",
    "Cloudflare delivers this site and may process request details such as your IP address, browser information, and requested URL to provide and protect the service. External sites handle your information under their own policies.",
  ],
  [
    "Analytics",
    "Findvora does not use advertising pixels. If Google Analytics is available, it runs only when you opt in using Analytics preferences. This choice is stored in your browser and can be withdrawn from the footer.",
  ],
  [
    "Email correspondence",
    "If you email us, we receive your email address, message, and any information you choose to include. We use it to respond or review your request.",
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
        <section>
          <h2>Privacy questions</h2>
          <p>
            Email{" "}
            <a className="text-link" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>{" "}
            with questions about this policy.
          </p>
        </section>
      </div>
    </div>
  );
}
