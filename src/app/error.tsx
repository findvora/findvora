"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="shell page-content">
      <div className="stack">
        <h1>Something went wrong</h1>
        <p>We couldn’t load this page.</p>
        <div className="flex flex-wrap items-center gap-4">
          <button className="button" type="button" onClick={reset}>
            Try again
          </button>
          <Link className="text-link" href="/">
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}
