import type { Metadata } from "next";
import { indexable, siteUrl } from "@/config/site";
export function metadata(
  title: string,
  description: string,
  path: string,
  allowIndex = true,
): Metadata {
  const url = new URL(path, siteUrl);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Findvora",
      locale: "en_US",
      type: "website",
    },
    twitter: { card: "summary", title, description },
    robots: { index: indexable && allowIndex, follow: indexable && allowIndex },
  };
}
export function safeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
    /</g,
    "\\u003c",
  );
}
