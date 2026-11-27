import { FitCalculator } from "@/components/fit-calculator";
import { PageIntro, StaticLink } from "@/components/ui";
import { metadata as pageMetadata } from "@/lib/seo";
const path = "/tools/cabinet-organizer-fit-calculator/";
const title = "Cabinet Organizer Fit Calculator";
const description =
  "Check cabinet and organizer dimensions in inches or centimeters, including extra clearance for doors and plumbing.";
export const metadata = pageMetadata(title, description, path);
export default function CalculatorPage() {
  return (
    <div className="shell page-content">
      <PageIntro
        title={title}
        description={description}
        path={path}
        crumbs={[{ name: "Tools", href: "/tools/" }, { name: title }]}
      />
      <div className="fit-layout">
        <aside
          className="fit-diagram stack"
          aria-label="Measurement instructions"
        >
          <h2>Measure the usable space</h2>
          <svg
            viewBox="0 0 310 215"
            role="img"
            aria-label="Cabinet diagram with width across the front, height up the side, and depth from front to back"
          >
            <path
              d="M58 65h149v105H58zm0 0 44-34h150l-45 34m45-34v102l-45 37"
              fill="#e0eee3"
              stroke="#376959"
              strokeWidth="2"
            />
            <path
              d="M74 78h117v76H74z"
              fill="#fafcfb"
              stroke="#376959"
              strokeWidth="2"
            />
            <path
              d="M59 186h149m-149 0 6-4m-6 4 6 4m143-4-6-4m6 4-6 4M38 65v105m0-105-4 6m4-6 4 6m-4 99-4-6m4 6 4-6m174 8 48-39m-48 39 3-8m-3 8 8-1m40-38-8 1m8-1-3 8"
              fill="none"
              stroke="#047857"
              strokeWidth="2"
            />
            <g fill="#084d39" fontSize="13" fontWeight="700">
              <text x="111" y="205">
                Width
              </text>
              <text x="26" y="137" transform="rotate(-90 26 137)">
                Height
              </text>
              <text x="254" y="175">
                Depth
              </text>
            </g>
          </svg>
          <p>
            Use the smallest clear opening and interior measurements. Include
            handles when measuring the organizer, and leave room to lift it in
            and out.
          </p>
          <StaticLink
            className="text-link"
            href="/categories/home-organization/"
          >
            Explore Home Organization
          </StaticLink>
        </aside>
        <FitCalculator />
      </div>
    </div>
  );
}
