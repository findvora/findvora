import Link from "next/link";
import { PageIntro } from "@/components/ui";
export default function NotFound() {
  return (
    <div className="shell page-content">
      <PageIntro
        title="Page not found"
        description="This page may have moved, or the link may be out of date."
      />
      <div>
        <Link className="button" href="/">
          Return home
        </Link>
      </div>
    </div>
  );
}
