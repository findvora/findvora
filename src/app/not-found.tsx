import { StaticLink } from "@/components/ui";
import { PageIntro } from "@/components/ui";
export default function NotFound() {
  return (
    <div className="shell page-content">
      <PageIntro
        title="Page not found"
        description="This page may have moved, or the link may be out of date."
      />
      <div>
        <StaticLink className="button" href="/">
          Return home
        </StaticLink>
      </div>
    </div>
  );
}
