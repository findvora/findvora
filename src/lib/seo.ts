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
      images: [
        { url: "/brand/logo.png", width: 1774, height: 887, alt: "Findvora" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/brand/logo.png"],
    },
    robots: { index: indexable && allowIndex, follow: indexable && allowIndex },
  };
}
export function safeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
    /</g,
    "\\u003c",
  );
}
