import { PageIntro, StaticLink } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Shopping Tools",
  "Free tools for measuring space and planning purchases.",
  "/tools/",
);
export default function Tools() {
  return (
    <div className="shell page-content">
      <PageIntro
        title="Shopping Tools"
        description="Measure the space you have before you buy."
      />
      <article className="card">
        <h2>Cabinet Organizer Fit Calculator</h2>
        <p>
          Compare cabinet and organizer dimensions, with room for clearance.
        </p>
        <StaticLink
          href="/tools/cabinet-organizer-fit-calculator/"
          className="text-link"
        >
          Open the Calculator
        </StaticLink>
      </article>
    </div>
  );
}
